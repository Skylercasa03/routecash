from __future__ import annotations

import hashlib
import hmac
import json
import os
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse


ROOT = Path(__file__).parent
DATA_DIR = ROOT / "data"
WEBHOOK_STORE = DATA_DIR / "webhook-events.json"
HOST = "0.0.0.0"
PORT = int(os.getenv("PORT", "4173"))
MAX_EVENTS = 25
PLATFORMS = [
    {
        "slug": "doordash",
        "name": "DoorDash",
        "mode": "Webhook receiver",
        "capability": "webhook",
        "env": "DOORDASH_WEBHOOK_TOKEN",
        "note": "Ready for DoorDash webhook payloads after platform or partner setup.",
    },
    {
        "slug": "ubereats",
        "name": "Uber Eats",
        "mode": "Webhook receiver",
        "capability": "webhook",
        "env": "UBER_EATS_CLIENT_SECRET",
        "note": "Ready for Uber Eats or Uber Direct webhook payloads when credentials are available.",
    },
    {
        "slug": "grubhub",
        "name": "Grubhub",
        "mode": "Partner integration",
        "capability": "partner",
        "env": "",
        "note": "Track earnings manually today, with room for future partner or export-based connections.",
    },
    {
        "slug": "instacart",
        "name": "Instacart",
        "mode": "Partner integration",
        "capability": "partner",
        "env": "",
        "note": "Useful for app-wide tracking now, with partner-specific integration work later.",
    },
    {
        "slug": "spark",
        "name": "Spark Driver",
        "mode": "Custom ingestion",
        "capability": "custom",
        "env": "",
        "note": "Spark is included in the shared workflow and can receive custom posted events or future import automation.",
    },
    {
        "slug": "roadie",
        "name": "Roadie",
        "mode": "Custom ingestion",
        "capability": "custom",
        "env": "",
        "note": "Roadie is supported in the shared tracker and can accept custom event posts into this backend.",
    },
    {
        "slug": "shipt",
        "name": "Shipt",
        "mode": "Manual or CSV",
        "capability": "manual",
        "env": "",
        "note": "Manual entry works now; CSV or custom import can be added next.",
    },
    {
        "slug": "amazonflex",
        "name": "Amazon Flex",
        "mode": "Manual or CSV",
        "capability": "manual",
        "env": "",
        "note": "Manual tracking is live now, with import hooks ready for future upload workflows.",
    },
    {
        "slug": "favor",
        "name": "Favor",
        "mode": "Manual or CSV",
        "capability": "manual",
        "env": "",
        "note": "Included in the app-wide platform registry for unified earnings and mileage tracking.",
    },
    {
        "slug": "veho",
        "name": "Veho",
        "mode": "Manual or CSV",
        "capability": "manual",
        "env": "",
        "note": "Included in the app-wide platform registry for unified earnings and mileage tracking.",
    },
]
PLATFORM_BY_SLUG = {platform["slug"]: platform for platform in PLATFORMS}


def ensure_store() -> None:
    DATA_DIR.mkdir(exist_ok=True)
    if not WEBHOOK_STORE.exists():
        WEBHOOK_STORE.write_text(json.dumps({"events": []}, indent=2), encoding="utf-8")


def load_events() -> list[dict]:
    ensure_store()
    try:
        payload = json.loads(WEBHOOK_STORE.read_text(encoding="utf-8"))
        events = payload.get("events", [])
        return events if isinstance(events, list) else []
    except json.JSONDecodeError:
        return []


def save_events(events: list[dict]) -> None:
    ensure_store()
    WEBHOOK_STORE.write_text(json.dumps({"events": events[:MAX_EVENTS]}, indent=2), encoding="utf-8")


def append_event(platform: str, event_type: str, payload: dict, headers: dict, verified: bool) -> dict:
    event = {
        "id": hashlib.sha1(f"{platform}-{datetime.now(timezone.utc).timestamp()}".encode("utf-8")).hexdigest(),
        "platform": platform,
        "eventType": event_type,
        "payload": payload,
        "verified": verified,
        "headers": headers,
        "receivedAt": datetime.now(timezone.utc).isoformat(),
    }
    events = load_events()
    events.insert(0, event)
    save_events(events)
    return event


def request_origin(handler: SimpleHTTPRequestHandler) -> str:
    host = handler.headers.get("Host", f"{HOST}:{PORT}")
    return f"http://{host}"


def integration_config(origin: str) -> dict:
    integrations = []
    for platform in PLATFORMS:
        secret_configured = bool(platform["env"] and os.getenv(platform["env"]))
        status_label = "Manual ready"
        status_class = "warning"
        demo_disabled = False
        demo_label = "Send demo event"

        if platform["capability"] == "webhook":
            status_label = "Secret ready" if secret_configured else "Webhook ready"
            status_class = "live" if secret_configured else "warning"
        elif platform["capability"] in {"partner", "custom"}:
            status_label = "Custom ready"
            status_class = "warning"
        elif platform["capability"] == "manual":
            demo_disabled = True
            demo_label = "Manual entry"

        integrations.append(
            {
                "slug": platform["slug"],
                "name": platform["name"],
                "mode": platform["mode"],
                "endpoint": f"{origin}/webhooks/{platform['slug']}",
                "secretConfigured": secret_configured,
                "statusLabel": status_label,
                "statusClass": status_class,
                "demoDisabled": demo_disabled,
                "demoLabel": demo_label,
                "note": platform["note"],
            }
        )

    return {"integrations": integrations}


def parse_json_body(handler: SimpleHTTPRequestHandler) -> tuple[dict, bytes]:
    content_length = int(handler.headers.get("Content-Length", "0"))
    raw_body = handler.rfile.read(content_length) if content_length else b"{}"
    try:
        payload = json.loads(raw_body.decode("utf-8") or "{}")
        if isinstance(payload, dict):
            return payload, raw_body
        return {"data": payload}, raw_body
    except json.JSONDecodeError:
        return {"raw": raw_body.decode("utf-8", errors="replace")}, raw_body


def doordash_verified(headers: dict) -> bool:
    expected = os.getenv("DOORDASH_WEBHOOK_TOKEN")
    if not expected:
        return False

    auth_header = headers.get("authorization", "")
    token_header = headers.get("x-webhook-token", "")
    bearer = auth_header.removeprefix("Bearer ").strip()
    return bearer == expected or token_header == expected


def uber_verified(headers: dict, raw_body: bytes) -> bool:
    secret = os.getenv("UBER_EATS_CLIENT_SECRET")
    if not secret:
        return False

    received_signature = headers.get("x-uber-signature", "")
    if not received_signature:
        return False

    expected_signature = hmac.new(secret.encode("utf-8"), raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(received_signature, expected_signature)


def verified_for_platform(slug: str, headers: dict, raw_body: bytes) -> bool:
    if slug == "doordash":
        return doordash_verified(headers)
    if slug == "ubereats":
        return uber_verified(headers, raw_body)
    return False


class RouteCashHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Webhook-Token, X-Uber-Signature")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        super().end_headers()

    def do_OPTIONS(self) -> None:
        self.send_response(HTTPStatus.NO_CONTENT)
        self.end_headers()

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/integrations":
            self.respond_json(integration_config(request_origin(self)))
            return

        if parsed.path == "/api/webhooks":
            self.respond_json({"events": load_events()})
            return

        if parsed.path in {"/", "/index.html", "/styles.css", "/app.js"}:
            return super().do_GET()

        return super().do_GET()

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/demo-webhook":
            payload, _ = parse_json_body(self)
            source = payload.get("source", "doordash")
            demo = self.make_demo_event(source)
            self.respond_json({"ok": True, "event": demo}, status=HTTPStatus.CREATED)
            return

        if parsed.path.startswith("/webhooks/"):
            slug = parsed.path.removeprefix("/webhooks/")
            platform = PLATFORM_BY_SLUG.get(slug)
            if not platform:
                self.send_error(HTTPStatus.NOT_FOUND, "Endpoint not found")
                return
            payload, raw_body = parse_json_body(self)
            headers = self.normalized_headers()
            verified = verified_for_platform(slug, headers, raw_body)
            event = append_event(
                platform=platform["name"],
                event_type=str(payload.get("event_type", f"{slug}.event")),
                payload=payload,
                headers=headers,
                verified=verified,
            )
            self.respond_json({"ok": True, "event": event}, status=HTTPStatus.CREATED)
            return

        self.send_error(HTTPStatus.NOT_FOUND, "Endpoint not found")

    def make_demo_event(self, source: str) -> dict:
        if source == "ubereats":
            payload = {
                "event_type": "orders.status_update",
                "external_order_id": "uber-demo-2048",
                "status": "completed",
                "payout": 41.75,
                "miles": 19.3,
            }
            return append_event("Uber Eats", payload["event_type"], payload, {"content-type": "application/json"}, False)
        if source == "spark":
            payload = {
                "event_type": "trip.completed",
                "trip_id": "spark-demo-501",
                "status": "completed",
                "payout": 49.30,
                "miles": 27.8,
            }
            return append_event("Spark Driver", payload["event_type"], payload, {"content-type": "application/json"}, False)
        if source == "roadie":
            payload = {
                "event_type": "gig.completed",
                "gig_id": "roadie-demo-601",
                "status": "completed",
                "payout": 34.00,
                "miles": 31.1,
            }
            return append_event("Roadie", payload["event_type"], payload, {"content-type": "application/json"}, False)

        payload = {
            "event_type": "delivery.created",
            "external_delivery_id": "dd-demo-1024",
            "status": "accepted",
            "payout": 37.1,
            "miles": 17.8,
        }
        return append_event("DoorDash", payload["event_type"], payload, {"content-type": "application/json"}, False)

    def normalized_headers(self) -> dict:
        interesting = {}
        for key, value in self.headers.items():
            lowered = key.lower()
            if lowered.startswith("x-") or lowered in {"content-type", "authorization", "user-agent"}:
                interesting[lowered] = value
        return interesting

    def respond_json(self, payload: dict, status: HTTPStatus = HTTPStatus.OK) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def main() -> None:
    ensure_store()
    server = ThreadingHTTPServer((HOST, PORT), RouteCashHandler)
    print(f"RouteCash server running at http://{HOST}:{PORT}")
    server.serve_forever()


if __name__ == "__main__":
    main()
