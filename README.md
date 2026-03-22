# RouteCash

RouteCash is a modern web MVP for delivery drivers who want to track:

- Order earnings and tips
- Miles driven
- Live GPS-tracked mileage from the phone with required location permission
- Mileage deduction estimates
- Tax set-aside estimates
- Fuel and wear cost per mile
- Offer analyzer for accept / borderline / skip decisions
- Earnings across DoorDash, Uber Eats, Grubhub, Instacart, Spark Driver, Roadie, Shipt, Amazon Flex, Favor, and Veho
- Receipt photos with preview and smart expense category suggestions
- Login gate with required Terms and Privacy consent
- Account settings with a prototype delete-account flow
- Soft-launch subscription model with 3 months free, then monthly or yearly plans
- Incoming webhook or custom events where a platform supports them

## Run it

From `/Users/skylercasados/Documents/App`, start the local app server:

```bash
python3 server.py
```

Then open `http://127.0.0.1:4173`.

## Make it live

This project is now prepared for a simple Python web-service deployment.

Included files:

- `render.yaml` for a Render-style deploy
- `requirements.txt`
- `server.py` now reads the `PORT` environment variable in production

### Fastest deployment path

1. Push this project to GitHub
2. Create a new web service on a host like Render
3. Point the service at the repo
4. Use:
   - build command: `pip install -r requirements.txt`
   - start command: `python server.py`
5. Once deployed, you’ll get a public HTTPS URL

### Important production note

The current app is deployment-ready as a prototype, but not fully production-ready yet. Before a real public launch, we should add:

- real authentication backend
- database persistence
- real subscription billing
- secure receipt storage
- real OCR service
- production privacy/support links

## Phone-first features

- `Offer analyzer`: enter payout, miles, time, zone quality, and optional return miles to get a quick accept, borderline, or skip recommendation.
- `Mileage tracker`: start a live trip from your phone, allow location access, and RouteCash will calculate miles from GPS updates until you stop and save the trip.
- `Receipt scan`: take a photo of a receipt using the phone camera, preview it in the app, and let RouteCash suggest a category from merchant keywords or pasted receipt text.

## Auth and legal prototype

- `index.html` now includes a mock sign-up gate before the dashboard is shown.
- Users must accept the Terms and Privacy links before continuing.
- `terms.html` and `privacy.html` provide product-placeholder legal pages.
- The account section includes sign-out and a prototype local delete-account flow.
- The account section now includes launch pricing with `Monthly` and `Yearly` plan selection.
- `BACKEND_SCHEMA.md` describes the first real backend schema for users, consent records, trips, receipts, and deletion requests.

## Subscription model

- Soft launch starts `March 21, 2026` and runs through `June 21, 2026`.
- During the soft launch, all users are free regardless of the plan they select.
- After the launch window, the intended plans are:
  - `Monthly`: `$9.99`
  - `Yearly`: `$89.99`
- The current prototype stores the selected plan locally in the session model. Real billing would be handled with App Store / Google Play subscriptions and synced to the backend.

## Receipt categorizing note

This workspace does not currently have a local OCR engine installed, so receipt categorization is keyword-based rather than true text extraction directly from the image. The phone capture flow is in place now, and a real OCR layer can be added next.

## Webhook endpoints

- DoorDash: `http://127.0.0.1:4173/webhooks/doordash`
- Uber Eats: `http://127.0.0.1:4173/webhooks/ubereats`
- Spark Driver: `http://127.0.0.1:4173/webhooks/spark`
- Roadie: `http://127.0.0.1:4173/webhooks/roadie`
- Grubhub: `http://127.0.0.1:4173/webhooks/grubhub`
- Instacart: `http://127.0.0.1:4173/webhooks/instacart`
- Shipt: `http://127.0.0.1:4173/webhooks/shipt`
- Amazon Flex: `http://127.0.0.1:4173/webhooks/amazonflex`
- Favor: `http://127.0.0.1:4173/webhooks/favor`
- Veho: `http://127.0.0.1:4173/webhooks/veho`

You can also trigger demo events from the app UI, or post JSON manually:

```bash
curl -X POST http://127.0.0.1:4173/webhooks/doordash \
  -H "Content-Type: application/json" \
  -d '{"event_type":"delivery.created","external_delivery_id":"dd-demo","status":"accepted"}'
```

```bash
curl -X POST http://127.0.0.1:4173/webhooks/ubereats \
  -H "Content-Type: application/json" \
  -d '{"event_type":"orders.status_update","external_order_id":"uber-demo","status":"completed"}'
```

## Optional local secrets

- `DOORDASH_WEBHOOK_TOKEN`
- `UBER_EATS_CLIENT_SECRET`

If those environment variables are set before launching `server.py`, the integration panel will show that the secret is configured, and the backend can verify incoming auth or signature headers for supported flows.

## Important product note

This app is designed to be usable across many delivery platforms today by combining manual entry, custom event ingestion, and webhook-ready endpoints. Public developer support still varies by platform, so some integrations are fully webhook-ready, while others are currently best treated as manual, CSV, or partner-integration workflows.
