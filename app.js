const STORAGE_KEY = "routeledger-state-v4";
const SESSION_KEY = "routeledger-session-v1";
const SOFT_LAUNCH_START = "2026-03-21T00:00:00-05:00";
const SOFT_LAUNCH_END = "2026-06-21T23:59:59-05:00";
const PLAN_CONFIG = {
  free: { label: "Soft launch free", priceLabel: "$0", cycle: "launch" },
  monthly: { label: "Monthly", priceLabel: "$9.99", cycle: "month" },
  yearly: { label: "Yearly", priceLabel: "$89.99", cycle: "year" },
};

const PLATFORM_CATALOG = [
  { slug: "doordash", name: "DoorDash" },
  { slug: "ubereats", name: "Uber Eats" },
  { slug: "grubhub", name: "Grubhub" },
  { slug: "instacart", name: "Instacart" },
  { slug: "spark", name: "Spark Driver" },
  { slug: "roadie", name: "Roadie" },
  { slug: "shipt", name: "Shipt" },
  { slug: "amazonflex", name: "Amazon Flex" },
  { slug: "favor", name: "Favor" },
  { slug: "veho", name: "Veho" },
];

const SAMPLE_IMPORTS = {
  doordash: [
    { date: "2026-03-17", platform: "DoorDash", earnings: 26.75, miles: 18.4, tips: 8.5 },
    { date: "2026-03-18", platform: "DoorDash", earnings: 31.2, miles: 22.1, tips: 12.25 },
  ],
  ubereats: [
    { date: "2026-03-19", platform: "Uber Eats", earnings: 22.4, miles: 14.6, tips: 6.2 },
    { date: "2026-03-19", platform: "Uber Eats", earnings: 18.95, miles: 10.4, tips: 4.5 },
  ],
  spark: [
    { date: "2026-03-20", platform: "Spark Driver", earnings: 49.3, miles: 27.8, tips: 7.25 },
  ],
  roadie: [
    { date: "2026-03-20", platform: "Roadie", earnings: 34.0, miles: 31.1, tips: 0 },
  ],
};

const CATEGORY_RULES = [
  { category: "Gas", keywords: ["shell", "chevron", "exxon", "bp", "mobil", "sunoco", "fuel", "gas"] },
  { category: "Maintenance", keywords: ["jiffy lube", "midas", "discount tire", "oil", "tire", "repair", "maintenance"] },
  { category: "Supplies", keywords: ["walmart", "target", "staples", "office depot", "supplies", "bags", "phone mount"] },
  { category: "Food", keywords: ["restaurant", "mcdonald", "subway", "coffee", "starbucks"] },
  { category: "Tolls", keywords: ["toll", "ez pass", "ezpass"] },
  { category: "Parking", keywords: ["parking", "garage", "meter"] },
];

const DEFAULT_STATE = {
  settings: {
    mileageRate: 0.7,
    taxRate: 25,
    gasCostPerMile: 0.18,
  },
  orders: [],
  trackedTrips: [],
  receipts: [],
};

const els = {
  authOverlay: document.querySelector("#authOverlay"),
  tabButtons: Array.from(document.querySelectorAll("[data-tab-target]")),
  tabPanels: Array.from(document.querySelectorAll("[data-tab-panel]")),
  authForm: document.querySelector("#authForm"),
  authName: document.querySelector("#authName"),
  authEmail: document.querySelector("#authEmail"),
  authPassword: document.querySelector("#authPassword"),
  authStatus: document.querySelector("#authStatus"),
  launchStatusMessage: document.querySelector("#launchStatusMessage"),
  grossEarnings: document.querySelector("#grossEarnings"),
  totalMiles: document.querySelector("#totalMiles"),
  mileageDeduction: document.querySelector("#mileageDeduction"),
  estimatedTaxes: document.querySelector("#estimatedTaxes"),
  estimatedDriveCost: document.querySelector("#estimatedDriveCost"),
  estimatedTakeHome: document.querySelector("#estimatedTakeHome"),
  heroGross: document.querySelector("#heroGross"),
  heroMiles: document.querySelector("#heroMiles"),
  heroTaxable: document.querySelector("#heroTaxable"),
  heroTakeHome: document.querySelector("#heroTakeHome"),
  demandBestWindow: document.querySelector("#demandBestWindow"),
  demandBestWindowNote: document.querySelector("#demandBestWindowNote"),
  demandSignalCount: document.querySelector("#demandSignalCount"),
  demandSignalNote: document.querySelector("#demandSignalNote"),
  demandTopWindows: document.querySelector("#demandTopWindows"),
  demandHeatmap: document.querySelector("#demandHeatmap"),
  settingsForm: document.querySelector("#settingsForm"),
  orderForm: document.querySelector("#orderForm"),
  ordersTableBody: document.querySelector("#ordersTableBody"),
  seedDataButton: document.querySelector("#seedDataButton"),
  resetButton: document.querySelector("#resetButton"),
  mileageRate: document.querySelector("#mileageRate"),
  taxRate: document.querySelector("#taxRate"),
  gasCostPerMile: document.querySelector("#gasCostPerMile"),
  date: document.querySelector("#date"),
  time: document.querySelector("#time"),
  integrationsGrid: document.querySelector("#integrationsGrid"),
  integrationTemplate: document.querySelector("#integrationTemplate"),
  webhookList: document.querySelector("#webhookList"),
  eventTemplate: document.querySelector("#eventTemplate"),
  backendStatus: document.querySelector("#backendStatus"),
  platformSummaryGrid: document.querySelector("#platformSummaryGrid"),
  platformSelect: document.querySelector("#platform"),
  accountPill: document.querySelector("#accountPill"),
  accountName: document.querySelector("#accountName"),
  accountPlanPill: document.querySelector("#accountPlanPill"),
  accountEmail: document.querySelector("#accountEmail"),
  currentPlan: document.querySelector("#currentPlan"),
  selectMonthlyPlan: document.querySelector("#selectMonthlyPlan"),
  selectYearlyPlan: document.querySelector("#selectYearlyPlan"),
  billingStatus: document.querySelector("#billingStatus"),
  deleteConfirm: document.querySelector("#deleteConfirm"),
  deleteAccountButton: document.querySelector("#deleteAccountButton"),
  signOutButton: document.querySelector("#signOutButton"),
  accountStatus: document.querySelector("#accountStatus"),
  offerForm: document.querySelector("#offerForm"),
  offerPlatform: document.querySelector("#offerPlatform"),
  offerVerdictBadge: document.querySelector("#offerVerdictBadge"),
  offerDpm: document.querySelector("#offerDpm"),
  offerDpmNote: document.querySelector("#offerDpmNote"),
  offerHourly: document.querySelector("#offerHourly"),
  offerHourlyNote: document.querySelector("#offerHourlyNote"),
  offerNet: document.querySelector("#offerNet"),
  offerNetNote: document.querySelector("#offerNetNote"),
  offerRoundTripMiles: document.querySelector("#offerRoundTripMiles"),
  offerZoneNote: document.querySelector("#offerZoneNote"),
  offerReasons: document.querySelector("#offerReasons"),
  trackerPlatform: document.querySelector("#trackerPlatform"),
  trackerForm: document.querySelector("#trackerForm"),
  trackerNotes: document.querySelector("#trackerNotes"),
  startTrackingButton: document.querySelector("#startTrackingButton"),
  stopTrackingButton: document.querySelector("#stopTrackingButton"),
  trackingStatus: document.querySelector("#trackingStatus"),
  liveMiles: document.querySelector("#liveMiles"),
  liveDuration: document.querySelector("#liveDuration"),
  trackedTripCount: document.querySelector("#trackedTripCount"),
  lastTripSummary: document.querySelector("#lastTripSummary"),
  receiptForm: document.querySelector("#receiptForm"),
  receiptImage: document.querySelector("#receiptImage"),
  receiptText: document.querySelector("#receiptText"),
  receiptCategory: document.querySelector("#receiptCategory"),
  receiptAmount: document.querySelector("#receiptAmount"),
  receiptPreview: document.querySelector("#receiptPreview"),
  suggestReceiptButton: document.querySelector("#suggestReceiptButton"),
  receiptList: document.querySelector("#receiptList"),
};

let state = loadState();
let integrationState = {
  available: false,
  integrations: [],
  events: [],
};
let trackingSession = {
  watchId: null,
  startedAt: null,
  platform: "",
  notes: "",
  points: [],
  miles: 0,
};
let offerAnalysis = null;
let session = loadSession();
let activeTab = loadInitialTab();
let demandInsights = null;

function todayString() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60_000).toISOString().split("T")[0];
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return structuredClone(DEFAULT_STATE);
    }

    const parsed = JSON.parse(raw);
    return {
      settings: { ...DEFAULT_STATE.settings, ...parsed.settings },
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      trackedTrips: Array.isArray(parsed.trackedTrips) ? parsed.trackedTrips : [],
      receipts: Array.isArray(parsed.receipts) ? parsed.receipts : [],
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveSession() {
  if (!session) {
    localStorage.removeItem(SESSION_KEY);
    return;
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function loadInitialTab() {
  const fromHash = window.location.hash.replace("#tab-", "");
  return fromHash || "dashboard";
}

function inSoftLaunchWindow(dateString = new Date().toISOString()) {
  const date = new Date(dateString).getTime();
  return date >= new Date(SOFT_LAUNCH_START).getTime() && date <= new Date(SOFT_LAUNCH_END).getTime();
}

function getPlanSnapshot() {
  if (!session) {
    return {
      key: "free",
      label: PLAN_CONFIG.free.label,
      pillClass: "warning",
      description: `Soft launch is active through ${new Date(SOFT_LAUNCH_END).toLocaleDateString()}.`,
    };
  }

  const selectedPlan = session.planKey || "free";
  if (inSoftLaunchWindow()) {
    return {
      key: selectedPlan,
      label: `${PLAN_CONFIG.free.label}`,
      pillClass: "warning",
      description: `Billing starts after ${new Date(SOFT_LAUNCH_END).toLocaleDateString()}. Selected post-launch plan: ${PLAN_CONFIG[selectedPlan]?.label || "Monthly"}.`,
    };
  }

  const plan = PLAN_CONFIG[selectedPlan] || PLAN_CONFIG.monthly;
  return {
    key: selectedPlan,
    label: `${plan.label} • ${plan.priceLabel}/${plan.cycle}`,
    pillClass: "live",
    description: `Post-launch billing plan selected: ${plan.label} at ${plan.priceLabel} per ${plan.cycle}.`,
  };
}

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function number(value) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

function computeSummary() {
  const manualMiles = state.orders.reduce((sum, order) => sum + Number(order.miles || 0), 0);
  const trackedMiles = state.trackedTrips.reduce((sum, trip) => sum + Number(trip.miles || 0), 0);
  const gross = state.orders.reduce(
    (sum, order) => sum + Number(order.earnings || 0) + Number(order.tips || 0),
    0,
  );
  const miles = manualMiles + trackedMiles;
  const mileageDeduction = miles * state.settings.mileageRate;
  const taxableEstimate = Math.max(gross - mileageDeduction, 0);
  const estimatedTaxes = taxableEstimate * (state.settings.taxRate / 100);
  const estimatedDriveCost = miles * state.settings.gasCostPerMile;
  const estimatedTakeHome = gross - estimatedTaxes - estimatedDriveCost;

  return {
    gross,
    miles,
    mileageDeduction,
    taxableEstimate,
    estimatedTaxes,
    estimatedDriveCost,
    estimatedTakeHome,
  };
}

function renderSummary() {
  const summary = computeSummary();
  els.grossEarnings.textContent = money(summary.gross);
  els.totalMiles.textContent = number(summary.miles);
  els.mileageDeduction.textContent = money(summary.mileageDeduction);
  els.estimatedTaxes.textContent = money(summary.estimatedTaxes);
  els.estimatedDriveCost.textContent = money(summary.estimatedDriveCost);
  els.estimatedTakeHome.textContent = money(summary.estimatedTakeHome);
  els.heroGross.textContent = money(summary.gross);
  els.heroMiles.textContent = number(summary.miles);
  els.heroTaxable.textContent = money(summary.taxableEstimate);
  els.heroTakeHome.textContent = money(summary.estimatedTakeHome);
}

function renderOrders() {
  els.ordersTableBody.innerHTML = "";

  if (!state.orders.length) {
    const row = document.createElement("tr");
    row.className = "empty-state";
    row.innerHTML = '<td colspan="6">No deliveries logged yet. Add one manually or load the sample week.</td>';
    els.ordersTableBody.append(row);
    return;
  }

  const sortedOrders = [...state.orders].sort((a, b) => b.date.localeCompare(a.date));
  sortedOrders.forEach((order) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${order.date}</td>
      <td>${order.platform}</td>
      <td>${money(order.earnings)}</td>
      <td>${number(order.miles)}</td>
      <td>${money(order.tips)}</td>
      <td><button class="delete-button" data-id="${order.id}" type="button">Delete</button></td>
    `;
    els.ordersTableBody.append(row);
  });
}

function renderSettings() {
  els.mileageRate.value = state.settings.mileageRate.toFixed(2);
  els.taxRate.value = state.settings.taxRate.toFixed(1);
  els.gasCostPerMile.value = state.settings.gasCostPerMile.toFixed(2);
  els.date.value = todayString();
  els.time.value = new Date().toTimeString().slice(0, 5);
}

function renderPlatformOptions() {
  const renderOptions = (select) => {
    select.innerHTML = "";
    PLATFORM_CATALOG.forEach((platform) => {
      const option = document.createElement("option");
      option.value = platform.name;
      option.textContent = platform.name;
      select.append(option);
    });
  };

  renderOptions(els.platformSelect);
  renderOptions(els.offerPlatform);
  renderOptions(els.trackerPlatform);
}

function analyzeOffer(input) {
  const payout = Number(input.offerPayout || 0);
  const baseMiles = Number(input.offerMiles || 0);
  const returnMiles = Number(input.offerReturnMiles || 0);
  const minutes = Number(input.offerMinutes || 0);
  const targetDpm = Number(input.offerTargetDpm || 0);
  const zone = input.offerZone || "neutral";
  const totalMiles = baseMiles + returnMiles;
  const grossPerMile = totalMiles > 0 ? payout / totalMiles : 0;
  const hourlyGross = minutes > 0 ? payout * (60 / minutes) : 0;
  const driveCost = totalMiles * state.settings.gasCostPerMile;
  const taxableIncome = Math.max(payout - totalMiles * state.settings.mileageRate, 0);
  const estimatedTaxes = taxableIncome * (state.settings.taxRate / 100);
  let net = payout - driveCost - estimatedTaxes;
  let score = 0;
  const reasons = [];

  if (grossPerMile >= targetDpm) {
    score += 2;
    reasons.push(`Strong dollars per mile at ${money(grossPerMile)}.`);
  } else if (grossPerMile >= targetDpm * 0.85) {
    score += 0.5;
    reasons.push(`Close to your target, but under at ${money(grossPerMile)}.`);
  } else {
    score -= 2;
    reasons.push(`Below your target dollars per mile at ${money(grossPerMile)}.`);
  }

  if (hourlyGross >= 25) {
    score += 2;
    reasons.push(`Estimated hourly pace looks solid at ${money(hourlyGross)}.`);
  } else if (hourlyGross >= 18) {
    score += 0.5;
    reasons.push(`Estimated hourly pace is workable at ${money(hourlyGross)}.`);
  } else {
    score -= 1.5;
    reasons.push(`Estimated hourly pace is weak at ${money(hourlyGross)}.`);
  }

  if (zone === "busy") {
    score += 1;
    reasons.push("Dropoff lands in a busier zone, which can improve your next offer chances.");
  } else if (zone === "dead") {
    score -= 1.5;
    net -= returnMiles * state.settings.gasCostPerMile;
    reasons.push("Dead-zone dropoff increases the risk of unpaid repositioning.");
  } else {
    reasons.push("Zone looks neutral, so the decision depends more on payout and mileage.");
  }

  if (returnMiles >= 4) {
    score -= 1;
    reasons.push(`Return distance is meaningful at ${number(returnMiles)} miles.`);
  }

  let verdict = "Accept";
  let verdictClass = "live";
  if (score < 1) {
    verdict = "Borderline";
    verdictClass = "warning";
  }
  if (score < -1.5) {
    verdict = "Skip";
    verdictClass = "danger";
  }

  return {
    verdict,
    verdictClass,
    grossPerMile,
    hourlyGross,
    net,
    totalMiles,
    reasons,
  };
}

function renderOfferAnalysis() {
  if (!offerAnalysis) {
    els.offerVerdictBadge.textContent = "Waiting for offer";
    els.offerVerdictBadge.className = "status-badge warning";
    els.offerDpm.textContent = "$0.00";
    els.offerDpmNote.textContent = "Enter an offer to calculate.";
    els.offerHourly.textContent = "$0.00";
    els.offerHourlyNote.textContent = "Uses your total time estimate.";
    els.offerNet.textContent = "$0.00";
    els.offerNetNote.textContent = "After gas and tax set-aside estimate.";
    els.offerRoundTripMiles.textContent = "0.0";
    els.offerZoneNote.textContent = "Includes optional return miles.";
    els.offerReasons.innerHTML =
      "<div class='event-card'><p class='body-copy compact'>Add payout, miles, and time to see whether the offer is worth taking.</p></div>";
    return;
  }

  els.offerVerdictBadge.textContent = offerAnalysis.verdict;
  els.offerVerdictBadge.className = `status-badge ${offerAnalysis.verdictClass}`;
  els.offerDpm.textContent = money(offerAnalysis.grossPerMile);
  els.offerDpmNote.textContent = "Offer payout divided by total miles including return miles.";
  els.offerHourly.textContent = money(offerAnalysis.hourlyGross);
  els.offerHourlyNote.textContent = "Estimated gross hourly pace from your time estimate.";
  els.offerNet.textContent = money(offerAnalysis.net);
  els.offerNetNote.textContent = "Estimated after gas cost and tax set-aside.";
  els.offerRoundTripMiles.textContent = number(offerAnalysis.totalMiles);
  els.offerZoneNote.textContent = "This is the distance the app scored for the trip.";
  els.offerReasons.innerHTML = "";
  offerAnalysis.reasons.forEach((reason) => {
    const card = document.createElement("div");
    card.className = "event-card";
    card.innerHTML = `<p class="body-copy compact">${reason}</p>`;
    els.offerReasons.append(card);
  });
}

function renderIntegrations() {
  els.integrationsGrid.innerHTML = "";

  if (!integrationState.available || !integrationState.integrations.length) {
    els.backendStatus.textContent = "Backend unavailable";
    els.backendStatus.className = "status-badge warning";

    const fallback = document.createElement("div");
    fallback.className = "event-card";
    fallback.innerHTML =
      "<p class='body-copy compact'>Start the Python server to enable webhook URLs and integration events.</p>";
    els.integrationsGrid.append(fallback);
    return;
  }

  els.backendStatus.textContent = "Backend live";
  els.backendStatus.className = "status-badge live";

  integrationState.integrations.forEach((integration) => {
    const node = els.integrationTemplate.content.cloneNode(true);
    node.querySelector(".integration-name").textContent = integration.name;
    node.querySelector(".integration-subtitle").textContent = integration.mode;
    node.querySelector(".integration-endpoint").textContent = integration.endpoint;
    node.querySelector(".integration-note").textContent = integration.note;

    const badge = node.querySelector(".status-badge");
    badge.textContent = integration.statusLabel;
    badge.classList.add(integration.statusClass);

    node.querySelector(".copy-endpoint").addEventListener("click", () => copyText(integration.endpoint));
    const simulateButton = node.querySelector(".simulate-webhook");
    simulateButton.addEventListener("click", () => sendDemoWebhook(integration.slug));
    simulateButton.textContent = integration.demoLabel || "Send demo event";
    simulateButton.disabled = integration.demoDisabled;
    els.integrationsGrid.append(node);
  });
}

function renderWebhookEvents() {
  els.webhookList.innerHTML = "";

  if (!integrationState.events.length) {
    const empty = document.createElement("div");
    empty.className = "event-card";
    empty.innerHTML =
      "<p class='body-copy compact'>No webhook events yet. Use a demo event button or post JSON to one of the endpoint URLs.</p>";
    els.webhookList.append(empty);
    return;
  }

  integrationState.events.forEach((event) => {
    const node = els.eventTemplate.content.cloneNode(true);
    node.querySelector(".event-source").textContent = event.platform;
    node.querySelector(".event-time").textContent = new Date(event.receivedAt).toLocaleString();
    node.querySelector(".event-type").textContent = event.eventType;
    node.querySelector(".event-payload").textContent = JSON.stringify(event.payload, null, 2);
    els.webhookList.append(node);
  });
}

function renderPlatformSummary() {
  els.platformSummaryGrid.innerHTML = "";

  const totals = new Map();
  state.orders.forEach((order) => {
    const current = totals.get(order.platform) || { earnings: 0, miles: 0, trips: 0 };
    current.earnings += Number(order.earnings || 0) + Number(order.tips || 0);
    current.miles += Number(order.miles || 0);
    current.trips += 1;
    totals.set(order.platform, current);
  });

  state.trackedTrips.forEach((trip) => {
    const current = totals.get(trip.platform) || { earnings: 0, miles: 0, trips: 0 };
    current.miles += Number(trip.miles || 0);
    current.trips += 1;
    totals.set(trip.platform, current);
  });

  PLATFORM_CATALOG.forEach((platform) => {
    const data = totals.get(platform.name);
    const card = document.createElement("article");
    card.className = "metric-card panel";
    if (!data) {
      card.innerHTML = `
        <span class="metric-label">${platform.name}</span>
        <strong>$0.00</strong>
        <p>No trips logged yet.</p>
      `;
    } else {
      card.innerHTML = `
        <span class="metric-label">${platform.name}</span>
        <strong>${money(data.earnings)}</strong>
        <p>${data.trips} entries • ${number(data.miles)} miles</p>
      `;
    }
    els.platformSummaryGrid.append(card);
  });
}

function renderTrackingPanel() {
  const tripCount = state.trackedTrips.length;
  els.trackedTripCount.textContent = String(tripCount);

  const lastTrip = state.trackedTrips[0];
  els.lastTripSummary.textContent = lastTrip
    ? `${lastTrip.platform} • ${number(lastTrip.miles)} miles • ${formatDuration(lastTrip.durationMs)}`
    : "No GPS trips saved yet.";

  els.liveMiles.textContent = number(trackingSession.miles);
  els.liveDuration.textContent = trackingSession.startedAt
    ? formatDuration(Date.now() - trackingSession.startedAt)
    : "Not tracking";

  if (trackingSession.watchId !== null) {
    els.trackingStatus.textContent = "Tracking live";
    els.trackingStatus.className = "status-badge live";
    els.startTrackingButton.disabled = true;
    els.stopTrackingButton.disabled = false;
  } else {
    els.trackingStatus.textContent = "Location required";
    els.trackingStatus.className = "status-badge warning";
    els.startTrackingButton.disabled = false;
    els.stopTrackingButton.disabled = true;
  }
}

function renderReceipts() {
  els.receiptList.innerHTML = "";

  if (!state.receipts.length) {
    const empty = document.createElement("div");
    empty.className = "event-card";
    empty.innerHTML =
      "<p class='body-copy compact'>No receipts saved yet. Take a photo on your phone and use Suggest category to file it quickly.</p>";
    els.receiptList.append(empty);
    return;
  }

  state.receipts.forEach((receipt) => {
    const card = document.createElement("article");
    card.className = "event-card";
    card.innerHTML = `
      <div class="event-topline">
        <div>
          <p class="event-source">${receipt.category || "Uncategorized"}</p>
          <span class="event-time">${new Date(receipt.createdAt).toLocaleString()}</span>
        </div>
        <span class="event-type">${money(receipt.amount || 0)}</span>
      </div>
      <p class="body-copy compact">${receipt.text || "No extracted text saved."}</p>
    `;
    if (receipt.imageDataUrl) {
      const image = document.createElement("img");
      image.src = receipt.imageDataUrl;
      image.alt = "Saved receipt";
      image.className = "receipt-preview";
      card.append(image);
    }
    els.receiptList.append(card);
  });
}

function renderApp() {
  renderTabs();
  renderSession();
  renderSummary();
  renderOrders();
  renderSettings();
  renderPlatformOptions();
  renderDemandInsights();
  renderPlatformSummary();
  renderOfferAnalysis();
  renderTrackingPanel();
  renderReceipts();
  renderIntegrations();
  renderWebhookEvents();
}

function getDemandSignals() {
  const signals = [];

  state.orders.forEach((order) => {
    const timestamp = new Date(`${order.date}T${order.time || "12:00"}`);
    if (!Number.isNaN(timestamp.getTime())) {
      signals.push({ timestamp, weight: 3, source: "order", platform: order.platform });
    }
  });

  state.trackedTrips.forEach((trip) => {
    const timestamp = new Date(trip.startedAt);
    if (!Number.isNaN(timestamp.getTime())) {
      signals.push({ timestamp, weight: 2, source: "trackedTrip", platform: trip.platform });
    }
  });

  integrationState.events.forEach((event) => {
    const timestamp = new Date(event.receivedAt);
    if (!Number.isNaN(timestamp.getTime())) {
      signals.push({ timestamp, weight: 1.5, source: "integration", platform: event.platform });
    }
  });

  return signals;
}

function daypartForHour(hour) {
  if (hour >= 6 && hour < 10) return "Breakfast";
  if (hour >= 10 && hour < 14) return "Lunch";
  if (hour >= 14 && hour < 17) return "Afternoon";
  if (hour >= 17 && hour < 21) return "Dinner";
  if (hour >= 21 || hour < 1) return "Late night";
  return "Early morning";
}

function computeDemandInsights() {
  const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dayparts = ["Breakfast", "Lunch", "Afternoon", "Dinner", "Late night", "Early morning"];
  const signals = getDemandSignals();
  const buckets = new Map();

  signals.forEach((signal) => {
    const weekday = weekdays[signal.timestamp.getDay()];
    const hour = signal.timestamp.getHours();
    const daypart = daypartForHour(hour);
    const key = `${weekday}|${daypart}`;
    const current = buckets.get(key) || { weekday, daypart, score: 0, samples: 0 };
    current.score += signal.weight;
    current.samples += 1;
    buckets.set(key, current);
  });

  const windows = Array.from(buckets.values()).sort((a, b) => b.score - a.score);
  const heatmap = weekdays.flatMap((weekday) =>
    dayparts.map((daypart) => {
      const found = buckets.get(`${weekday}|${daypart}`) || { weekday, daypart, score: 0, samples: 0 };
      return found;
    }),
  );

  return {
    signalCount: signals.length,
    bestWindow: windows[0] || null,
    topWindows: windows.slice(0, 6),
    heatmap,
  };
}

function renderDemandInsights() {
  demandInsights = computeDemandInsights();
  els.demandTopWindows.innerHTML = "";
  els.demandHeatmap.innerHTML = "";
  els.demandSignalCount.textContent = String(demandInsights.signalCount);

  if (!demandInsights.signalCount) {
    els.demandBestWindow.textContent = "No data yet";
    els.demandBestWindowNote.textContent = "Add deliveries, run trip tracking, or connect app events to unlock busy-hour forecasting.";
    els.demandSignalNote.textContent = "The model needs time-based signals to estimate demand.";
    els.demandTopWindows.innerHTML =
      "<div class='event-card'><p class='body-copy compact'>No busy-hour recommendations yet. As RouteCash collects orders, trip starts, and app events, this tab will surface the strongest windows for each day.</p></div>";
    return;
  }

  const best = demandInsights.bestWindow;
  els.demandBestWindow.textContent = `${best.weekday} • ${best.daypart}`;
  els.demandBestWindowNote.textContent = `Current strongest block from ${best.samples} timing signals.`;
  els.demandSignalNote.textContent = "Higher sample count means the forecast is based on more observed activity.";

  demandInsights.topWindows.forEach((window) => {
    const card = document.createElement("article");
    card.className = "event-card";
    card.innerHTML = `
      <div class="event-topline">
        <div>
          <p class="event-source">${window.weekday}</p>
          <span class="event-time">${window.daypart}</span>
        </div>
        <span class="event-type">Score ${window.score.toFixed(1)}</span>
      </div>
      <p class="body-copy compact">${window.samples} activity signals landed in this block, making it one of your stronger times to drive.</p>
    `;
    els.demandTopWindows.append(card);
  });

  demandInsights.heatmap.forEach((cell) => {
    const item = document.createElement("article");
    const intensity = Math.min(cell.score / 10, 1);
    item.className = "demand-cell";
    item.style.background = `linear-gradient(135deg, rgba(110, 240, 183, ${0.08 + intensity * 0.28}), rgba(246, 211, 101, ${0.04 + intensity * 0.18}))`;
    item.innerHTML = `
      <span class="metric-label">${cell.weekday}</span>
      <strong>${cell.daypart}</strong>
      <p>${cell.score ? `${cell.score.toFixed(1)} score` : "No signal yet"}</p>
    `;
    els.demandHeatmap.append(item);
  });
}

function renderTabs() {
  els.tabButtons.forEach((button) => {
    const isActive = button.dataset.tabTarget === activeTab;
    button.classList.toggle("is-active", isActive);
  });

  els.tabPanels.forEach((panel) => {
    const isActive = panel.dataset.tabPanel === activeTab;
    panel.classList.toggle("hidden", !isActive);
  });
}

function renderSession() {
  const isSignedIn = Boolean(session?.email);
  els.authOverlay.classList.toggle("hidden", isSignedIn);
  els.accountPill.classList.toggle("hidden", !isSignedIn);
  const planSnapshot = getPlanSnapshot();
  els.launchStatusMessage.textContent = `Soft launch active through ${new Date(SOFT_LAUNCH_END).toLocaleDateString()}: all accounts are free now, then monthly or yearly billing begins.`;
  if (!isSignedIn) {
    els.accountEmail.value = "";
    els.currentPlan.value = "";
    return;
  }

  els.accountName.textContent = session.fullName;
  els.accountEmail.value = session.email;
  els.currentPlan.value = planSnapshot.label;
  els.accountPlanPill.textContent = planSnapshot.label;
  els.accountPlanPill.className = `status-badge ${planSnapshot.pillClass}`;
  els.billingStatus.textContent = planSnapshot.description;
  els.accountStatus.textContent = `Signed in with consent accepted on ${new Date(session.acceptedAt).toLocaleString()}.`;
}

function createOrder(order) {
  return {
    id: crypto.randomUUID(),
    date: order.date,
    time: order.time || "",
    platform: order.platform,
    earnings: Number(order.earnings),
    miles: Number(order.miles),
    tips: Number(order.tips || 0),
  };
}

function mergeOrders(existingOrders, incomingOrders) {
  const seen = new Set(
    existingOrders.map((order) =>
      [order.date, order.time || "", order.platform, order.earnings, order.miles, order.tips].join("|"),
    ),
  );

  const uniqueIncoming = incomingOrders.filter((order) => {
    const key = [order.date, order.time || "", order.platform, order.earnings, order.miles, order.tips].join("|");
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });

  return [...uniqueIncoming, ...existingOrders];
}

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function distanceMiles(a, b) {
  const earthRadiusMiles = 3958.8;
  const latDelta = toRadians(b.latitude - a.latitude);
  const lonDelta = toRadians(b.longitude - a.longitude);
  const lat1 = toRadians(a.latitude);
  const lat2 = toRadians(b.latitude);

  const haversine =
    Math.sin(latDelta / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(lonDelta / 2) ** 2;
  const arc = 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
  return earthRadiusMiles * arc;
}

function formatDuration(durationMs) {
  const totalMinutes = Math.max(0, Math.round(durationMs / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (!hours) {
    return `${minutes} min`;
  }
  return `${hours}h ${minutes}m`;
}

async function loadIntegrationState() {
  try {
    const [integrationResponse, eventsResponse] = await Promise.all([
      fetch("/api/integrations"),
      fetch("/api/webhooks"),
    ]);

    if (!integrationResponse.ok || !eventsResponse.ok) {
      throw new Error("Backend request failed");
    }

    const integrations = await integrationResponse.json();
    const events = await eventsResponse.json();
    integrationState = {
      available: true,
      integrations: integrations.integrations,
      events: events.events,
    };
  } catch {
    integrationState = {
      available: false,
      integrations: [],
      events: [],
    };
  }

  renderIntegrations();
  renderWebhookEvents();
  renderDemandInsights();
}

async function sendDemoWebhook(source) {
  try {
    const response = await fetch("/api/demo-webhook", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ source }),
    });

    if (!response.ok) {
      throw new Error("Demo request failed");
    }

    await loadIntegrationState();
  } catch {
    alert("The backend is not available. Start the Python server and try again.");
  }
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    alert(`Copy failed. Endpoint: ${value}`);
  }
}

function inferReceiptCategory(text) {
  const haystack = text.toLowerCase();
  const matched = CATEGORY_RULES.find((rule) => rule.keywords.some((keyword) => haystack.includes(keyword)));
  return matched ? matched.category : "Supplies";
}

function updateReceiptSuggestion() {
  const inferred = inferReceiptCategory(els.receiptText.value || els.receiptImage.files?.[0]?.name || "");
  els.receiptCategory.value = inferred;
}

function previewReceiptFile(file) {
  if (!file) {
    els.receiptPreview.classList.add("hidden");
    els.receiptPreview.removeAttribute("src");
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    els.receiptPreview.src = String(reader.result);
    els.receiptPreview.classList.remove("hidden");
  });
  reader.readAsDataURL(file);
}

function startTracking() {
  if (!navigator.geolocation) {
    alert("This browser does not support location tracking.");
    return;
  }

  trackingSession = {
    watchId: null,
    startedAt: Date.now(),
    platform: els.trackerPlatform.value,
    notes: els.trackerNotes.value.trim(),
    points: [],
    miles: 0,
  };

  const watchId = navigator.geolocation.watchPosition(
    (position) => {
      const point = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        timestamp: position.timestamp,
      };

      const previous = trackingSession.points.at(-1);
      if (previous) {
        const increment = distanceMiles(previous, point);
        if (increment < 1.5) {
          trackingSession.miles += increment;
        }
      }

      trackingSession.points.push(point);
      renderTrackingPanel();
    },
    (error) => {
      trackingSession.watchId = null;
      renderTrackingPanel();
      alert(`Location tracking failed: ${error.message}`);
    },
    {
      enableHighAccuracy: true,
      maximumAge: 5000,
      timeout: 15000,
    },
  );

  trackingSession.watchId = watchId;
  renderTrackingPanel();
}

function stopTracking() {
  if (trackingSession.watchId === null) {
    return;
  }

  navigator.geolocation.clearWatch(trackingSession.watchId);
  const finishedTrip = {
    id: crypto.randomUUID(),
    platform: trackingSession.platform,
    notes: trackingSession.notes,
    miles: Number(trackingSession.miles.toFixed(2)),
    startedAt: new Date(trackingSession.startedAt).toISOString(),
    endedAt: new Date().toISOString(),
    durationMs: Date.now() - trackingSession.startedAt,
    pointCount: trackingSession.points.length,
  };

  state.trackedTrips.unshift(finishedTrip);
  saveState();
  trackingSession = {
    watchId: null,
    startedAt: null,
    platform: "",
    notes: "",
    points: [],
    miles: 0,
  };
  renderSummary();
  renderPlatformSummary();
  renderTrackingPanel();
  els.trackerForm?.reset?.();
}

els.settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(els.settingsForm);
  state.settings = {
    mileageRate: Number(formData.get("mileageRate")),
    taxRate: Number(formData.get("taxRate")),
    gasCostPerMile: Number(formData.get("gasCostPerMile")),
  };
  saveState();
  renderSummary();
});

els.authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(els.authForm);
  session = {
    fullName: String(formData.get("authName") || "").trim(),
    email: String(formData.get("authEmail") || "").trim(),
    acceptedAt: new Date().toISOString(),
    termsVersion: "2026-03-21",
    privacyVersion: "2026-03-21",
    planKey: "yearly",
  };
  saveSession();
  els.authStatus.textContent = "Account created locally for prototype review.";
  renderSession();
  setActiveTab("dashboard");
});

els.tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveTab(button.dataset.tabTarget);
  });
});

function selectPlan(planKey) {
  if (!session) {
    return;
  }
  session.planKey = planKey;
  saveSession();
  renderSession();
}

function setActiveTab(tabKey) {
  activeTab = tabKey;
  window.history.replaceState(null, "", `#tab-${tabKey}`);
  renderTabs();
}

els.orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(els.orderForm);
  state.orders.unshift(
    createOrder({
      date: formData.get("date"),
      platform: formData.get("platform"),
      earnings: formData.get("earnings"),
      miles: formData.get("miles"),
      time: formData.get("time"),
      tips: formData.get("tips"),
    }),
  );
  saveState();
  renderSummary();
  renderOrders();
  renderPlatformSummary();
  els.orderForm.reset();
  els.date.value = todayString();
  els.time.value = new Date().toTimeString().slice(0, 5);
});

els.offerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(els.offerForm);
  offerAnalysis = analyzeOffer(Object.fromEntries(formData.entries()));
  renderOfferAnalysis();
  setActiveTab("offers");
});

els.ordersTableBody.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-button");
  if (!button) {
    return;
  }

  state.orders = state.orders.filter((order) => order.id !== button.dataset.id);
  saveState();
  renderSummary();
  renderOrders();
  renderPlatformSummary();
});

els.seedDataButton.addEventListener("click", () => {
  const importedOrders = Object.values(SAMPLE_IMPORTS)
    .flat()
    .map((order) => createOrder(order));
  state.orders = mergeOrders(state.orders, importedOrders);
  saveState();
  renderSummary();
  renderOrders();
  renderPlatformSummary();
});

els.resetButton.addEventListener("click", async () => {
  if (trackingSession.watchId !== null) {
    navigator.geolocation.clearWatch(trackingSession.watchId);
  }
  trackingSession = {
    watchId: null,
    startedAt: null,
    platform: "",
    notes: "",
    points: [],
    miles: 0,
  };
  state = structuredClone(DEFAULT_STATE);
  saveState();
  renderSummary();
  renderOrders();
  renderPlatformSummary();
  renderTrackingPanel();
  renderReceipts();
  els.receiptPreview.classList.add("hidden");
  els.receiptPreview.removeAttribute("src");
  await loadIntegrationState();
});

els.signOutButton.addEventListener("click", () => {
  session = null;
  saveSession();
  renderSession();
  setActiveTab("account");
});

els.selectMonthlyPlan.addEventListener("click", () => {
  selectPlan("monthly");
  setActiveTab("account");
});

els.selectYearlyPlan.addEventListener("click", () => {
  selectPlan("yearly");
  setActiveTab("account");
});

els.deleteAccountButton.addEventListener("click", () => {
  if (!els.deleteConfirm.checked) {
    els.accountStatus.textContent = "Please confirm deletion before continuing.";
    return;
  }

  session = null;
  state = structuredClone(DEFAULT_STATE);
  saveSession();
  saveState();
  els.deleteConfirm.checked = false;
  els.accountStatus.textContent = "Account deleted locally in this prototype.";
  renderApp();
  setActiveTab("account");
});

els.startTrackingButton.addEventListener("click", startTracking);
els.stopTrackingButton.addEventListener("click", stopTracking);

els.receiptImage.addEventListener("change", () => {
  previewReceiptFile(els.receiptImage.files?.[0]);
  updateReceiptSuggestion();
});

els.receiptText.addEventListener("input", updateReceiptSuggestion);
els.suggestReceiptButton.addEventListener("click", updateReceiptSuggestion);

els.receiptForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const file = els.receiptImage.files?.[0];

  const saveReceipt = (imageDataUrl = "") => {
    state.receipts.unshift({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      text: els.receiptText.value.trim(),
      category: els.receiptCategory.value.trim() || inferReceiptCategory(els.receiptText.value),
      amount: Number(els.receiptAmount.value || 0),
      imageDataUrl,
    });
    saveState();
    renderReceipts();
    els.receiptForm.reset();
    els.receiptPreview.classList.add("hidden");
    els.receiptPreview.removeAttribute("src");
    setActiveTab("capture");
  };

  if (!file) {
    saveReceipt("");
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => saveReceipt(String(reader.result)));
  reader.readAsDataURL(file);
});

renderApp();
loadIntegrationState();
setInterval(loadIntegrationState, 15000);
setInterval(renderTrackingPanel, 30000);
