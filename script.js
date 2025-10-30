const workers = [
  {
    name: "Beggar",
    rarity: "common",
    salary: 180,
    efficiency: 42,
    loyalty: 56,
    stamina: 38,
    flavour: "Knows every shortcut in the bazaar.",
  },
  {
    name: "Thief",
    rarity: "rare",
    salary: 420,
    efficiency: 64,
    loyalty: 51,
    stamina: 72,
    flavour: "Sticky fingers, steady profits.",
  },
  {
    name: "Hitman",
    rarity: "epic",
    salary: 980,
    efficiency: 88,
    loyalty: 69,
    stamina: 86,
    flavour: "Loyal to the highest bidder.",
  },
  {
    name: "Robber",
    rarity: "common",
    salary: 240,
    efficiency: 58,
    loyalty: 47,
    stamina: 60,
    flavour: "Collects protection fees with a smile.",
  },
  {
    name: "Taxi Driver",
    rarity: "rare",
    salary: 360,
    efficiency: 62,
    loyalty: 63,
    stamina: 70,
    flavour: "Owns the late-night routes.",
  },
  {
    name: "Time Keeper",
    rarity: "legendary",
    salary: 1200,
    efficiency: 95,
    loyalty: 82,
    stamina: 92,
    flavour: "Knows when every deal goes down.",
  },
  {
    name: "Smuggler",
    rarity: "epic",
    salary: 840,
    efficiency: 80,
    loyalty: 58,
    stamina: 77,
    flavour: "Keeps the domestic shelves stocked.",
  },
  {
    name: "Courier",
    rarity: "common",
    salary: 200,
    efficiency: 54,
    loyalty: 68,
    stamina: 72,
    flavour: "Runs the rooftops like clockwork.",
  },
];

const auctionLots = [
  {
    name: "Beggar D-13",
    rarity: "common",
    salary: 210,
    efficiency: 46,
    loyalty: 54,
    stamina: 48,
    endsAt: Date.now() + 1000 * 60 * 45,
    bid: 24,
  },
  {
    name: "Thief R-07",
    rarity: "rare",
    salary: 440,
    efficiency: 66,
    loyalty: 60,
    stamina: 74,
    endsAt: Date.now() + 1000 * 60 * 120,
    bid: 67,
  },
  {
    name: "Hitman E-04",
    rarity: "epic",
    salary: 990,
    efficiency: 90,
    loyalty: 71,
    stamina: 88,
    endsAt: Date.now() + 1000 * 60 * 20,
    bid: 142,
  },
];

const rarityLabels = {
  common: "Common",
  rare: "Rare",
  epic: "Epic",
  legendary: "Legendary",
};

const rarityOrder = ["common", "rare", "epic", "legendary"];

const workerGrid = document.querySelector("#worker-grid");
const shopGrid = document.querySelector("#shop-grid");
const auctionList = document.querySelector("#auction-list");
const workerSort = document.querySelector("#worker-sort");
const workerSearch = document.querySelector("#worker-search");
const auctionSort = document.querySelector("#auction-sort");
const rewardCountdown = document.querySelector("#reward-countdown");
const progressBar = document.querySelector("#progress-bar");
const year = document.querySelector("#year");

const getBadgeClass = (rarity) => `badge ${rarity}`;

const formatStat = (label, value) => `
  <div class="stat-row">
    <span>${label}</span>
    <strong>${value}</strong>
  </div>
`;

function renderWorkers(list) {
  workerGrid.innerHTML = list
    .map(
      (worker) => `
      <article class="worker-card" data-rarity="${rarityLabels[worker.rarity]}">
        <div class="worker-avatar" role="presentation"></div>
        <span class="${getBadgeClass(worker.rarity)}">${rarityLabels[worker.rarity]}</span>
        <h4>${worker.name}</h4>
        <p class="flavour">${worker.flavour}</p>
        ${formatStat("Salary", worker.salary + " DOMC")}
        ${formatStat("Efficiency", worker.efficiency + "%")}
        ${formatStat("Loyalty", worker.loyalty + "%")}
        ${formatStat("Stamina", worker.stamina + "%")}
        <button class="primary">Assign</button>
      </article>
    `
    )
    .join("");
}

function sortWorkers(list, sortBy) {
  const sorted = [...list];
  switch (sortBy) {
    case "salary":
      sorted.sort((a, b) => b.salary - a.salary);
      break;
    case "efficiency":
      sorted.sort((a, b) => b.efficiency - a.efficiency);
      break;
    default:
      sorted.sort((a, b) => rarityOrder.indexOf(a.rarity) - rarityOrder.indexOf(b.rarity));
  }
  return sorted;
}

function filterWorkers() {
  const keyword = workerSearch.value.trim().toLowerCase();
  const sort = workerSort.value;
  const filtered = workers.filter((worker) => worker.name.toLowerCase().includes(keyword));
  renderWorkers(sortWorkers(filtered, sort));
}

workerSort?.addEventListener("change", filterWorkers);
workerSearch?.addEventListener("input", filterWorkers);

function renderShop() {
  shopGrid.innerHTML = workers
    .map(
      (worker) => `
      <article class="shop-card">
        <div class="worker-avatar" role="presentation"></div>
        <div class="shop-header">
          <h4>${worker.name}</h4>
          <span class="${getBadgeClass(worker.rarity)}">${rarityLabels[worker.rarity]}</span>
        </div>
        <p class="flavour">${worker.flavour}</p>
        ${formatStat("Salary", worker.salary + " DOMC")}
        ${formatStat("Efficiency", worker.efficiency + "%")}
        <button class="primary">Mint for ${(worker.salary / 10).toFixed(1)} BUSD</button>
      </article>
    `
    )
    .join("");
}

function renderAuctions(list) {
  auctionList.innerHTML = list
    .map((lot) => {
      const remaining = lot.endsAt - Date.now();
      const minutes = Math.max(0, Math.floor(remaining / 60000));
      const seconds = Math.max(0, Math.floor((remaining % 60000) / 1000));
      const time = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
      return `
        <article class="auction-card">
          <div class="worker-avatar" role="presentation"></div>
          <div class="auction-meta">
            <span>${rarityLabels[lot.rarity]}</span>
            <span>Bid: ${lot.bid} DOMC</span>
          </div>
          <h4>${lot.name}</h4>
          ${formatStat("Salary", lot.salary + " DOMC")}
          ${formatStat("Efficiency", lot.efficiency + "%")}
          <div class="auction-meta">
            <span>Time left</span>
            <strong>${time}</strong>
          </div>
          <div class="auction-actions">
            <button class="secondary">Quick bid</button>
            <button class="primary">Place bid</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function sortAuctions(sortBy) {
  const sorted = [...auctionLots];
  if (sortBy === "salary") {
    sorted.sort((a, b) => b.salary - a.salary);
  } else if (sortBy === "rarity") {
    sorted.sort((a, b) => rarityOrder.indexOf(a.rarity) - rarityOrder.indexOf(b.rarity));
  } else {
    sorted.sort((a, b) => a.endsAt - b.endsAt);
  }
  return sorted;
}

auctionSort?.addEventListener("change", () => {
  renderAuctions(sortAuctions(auctionSort.value));
});

function tickAuctions() {
  renderAuctions(sortAuctions(auctionSort.value));
}

function startCountdown() {
  const target = Date.now() + 1000 * 60 * 60 * 24 * 3.5;
  const initialWidth = 78;
  const interval = setInterval(() => {
    const delta = target - Date.now();
    if (delta <= 0) {
      rewardCountdown.textContent = "Pool resetting";
      progressBar.style.width = "100%";
      clearInterval(interval);
      return;
    }
    const days = Math.floor(delta / (1000 * 60 * 60 * 24));
    const hours = Math.floor((delta / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((delta / (1000 * 60)) % 60);
    const seconds = Math.floor((delta / 1000) % 60);
    rewardCountdown.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    const progress = Math.min(100, 100 - (delta / (1000 * 60 * 60 * 24 * 7)) * 100);
    progressBar.style.width = `${Math.max(progress, initialWidth)}%`;
  }, 1000);
}

function initBalance() {
  const balanceEl = document.querySelector("#domc-balance");
  const buyBtn = document.querySelector("#buy-domc");
  const connectBtn = document.querySelector("#connect-wallet");
  let balance = 0;

  connectBtn?.addEventListener("click", () => {
    balance = 532.44;
    balanceEl.textContent = `$${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`;
    connectBtn.textContent = "Wallet Connected";
    connectBtn.disabled = true;
  });

  buyBtn?.addEventListener("click", () => {
    balance += 120.5;
    balanceEl.textContent = `$${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`;
  });
}

function updateYear() {
  year.textContent = new Date().getFullYear();
}

filterWorkers();
renderShop();
renderAuctions(sortAuctions(auctionSort.value));
startCountdown();
initBalance();
updateYear();

setInterval(tickAuctions, 1000);
