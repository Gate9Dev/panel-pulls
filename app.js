// Initial Mock Database for Pull Lists
let pullLists = [
  {
    id: "sub_1",
    name: "Peter Parker",
    box: "Box #042",
    email: "peter.parker@gmail.com",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80",
    variantPref: "Cover A / Variants",
    status: "Active",
    lastPickedUp: "10 Jan 2024",
    titles: [
      { id: "t1", name: "The Amazing Spider-Man (2024)", publisher: "Marvel", qty: 2, cover: "Regular A", includeAnnuals: true, includeCrossovers: true },
      { id: "t2", name: "Daredevil (2023)", publisher: "Marvel", qty: 1, cover: "Regular A", includeAnnuals: true, includeCrossovers: true },
      { id: "t3", name: "Nightwing", publisher: "DC", qty: 1, cover: "Variant B", includeAnnuals: true, includeCrossovers: true },
      { id: "t4", name: "Batman", publisher: "DC", qty: 1, cover: "Regular A", includeAnnuals: true, includeCrossovers: true },
      { id: "t5", name: "X-Men", publisher: "Marvel", qty: 1, cover: "Regular A", includeAnnuals: true, includeCrossovers: true },
      { id: "t6", name: "Saga", publisher: "Image", qty: 2, cover: "Regular A", includeAnnuals: true, includeCrossovers: true }
    ]
  },
  {
    id: "sub_2",
    name: "Sarah Connor",
    box: "Box #118",
    email: "sarah.connor@gmail.com",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80",
    variantPref: "Cover A / Variants",
    status: "Active",
    lastPickedUp: "22 Apr 2024",
    titles: [
      { id: "t7", name: "Saga", publisher: "Image", qty: 1, cover: "Regular A", includeAnnuals: true, includeCrossovers: true },
      { id: "t8", name: "Something is Killing the Children", publisher: "BOOM!", qty: 1, cover: "Regular A", includeAnnuals: true, includeCrossovers: true },
      { id: "t9", name: "X-Men", publisher: "Marvel", qty: 2, cover: "Variant B", includeAnnuals: true, includeCrossovers: true }
    ]
  },
  {
    id: "sub_3",
    name: "Bruce Wayne",
    box: "Box #001",
    email: "bruce.wayne@gmail.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80",
    variantPref: "Cover A / Variants",
    status: "On Hold",
    lastPickedUp: "20 May 2024",
    titles: [
      { id: "t10", name: "Batman", publisher: "DC", qty: 2, cover: "Regular A", includeAnnuals: true, includeCrossovers: true },
      { id: "t11", name: "Detective Comics", publisher: "DC", qty: 2, cover: "Regular A", includeAnnuals: true, includeCrossovers: true },
      { id: "t12", name: "Nightwing", publisher: "DC", qty: 1, cover: "Variant B", includeAnnuals: true, includeCrossovers: true }
    ]
  },
  {
    id: "sub_4",
    name: "Miles Morales",
    box: "Box #204",
    email: "miles.morales@gmail.com",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80",
    variantPref: "Cover A / Variants",
    status: "Active",
    lastPickedUp: "24 Apr 2024",
    titles: [
      { id: "t13", name: "The Amazing Spider-Man (2024)", publisher: "Marvel", qty: 1, cover: "Regular A", includeAnnuals: true, includeCrossovers: true },
      { id: "t14", name: "X-Men", publisher: "Marvel", qty: 1, cover: "Variant B", includeAnnuals: true, includeCrossovers: true }
    ]
  }
];

// Active state for currently edited pull list in Drawer
let currentEditSubId = null;
let currentTitlesList = [];

// DOM Element Selectors
const tableBody = document.getElementById("subscriberTableBody");
const globalSearch = document.getElementById("globalSearch");
const tableSearch = document.getElementById("tableSearch");
const publisherFilter = document.getElementById("publisherFilter");
const statusFilter = document.getElementById("statusFilter");
const tabButtons = document.querySelectorAll(".tab-bar .tab-btn");

const countAllSpan = document.getElementById("count-all");
const countHoldSpan = document.getElementById("count-hold");
const metricActiveCount = document.getElementById("metric-active-count");
const metricPullIssues = document.getElementById("metric-pull-issues");
const metricSubscribedTitles = document.getElementById("metric-subscribed-titles");

// Drawer Selectors
const drawer = document.getElementById("pullListDrawer");
const drawerTitle = document.getElementById("drawerTitle");
const btnCloseDrawer = document.getElementById("btnCloseDrawer");
const btnCancelDrawer = document.getElementById("btnCancelDrawer");
const btnCreateNew = document.getElementById("btnCreateNew");
const btnSavePullList = document.getElementById("btnSavePullList");
const btnDeletePullList = document.getElementById("btnDeletePullList");

const formSubName = document.getElementById("formSubName");
const formSubBox = document.getElementById("formSubBox");
const formSubEmail = document.getElementById("formSubEmail");
const formSubStatus = document.getElementById("formSubStatus");
const formAddTitleSelect = document.getElementById("formAddTitleSelect");
const formAddQty = document.getElementById("formAddQty");
const formCoverPref = document.getElementById("formCoverPref");
const formIncludeAnnuals = document.getElementById("formIncludeAnnuals");
const formIncludeCrossovers = document.getElementById("formIncludeCrossovers");
const btnAddTitleToList = document.getElementById("btnAddTitleToList");
const drawerTitlesList = document.getElementById("drawerTitlesList");
const drawerAvatar = document.getElementById("drawerAvatar");

const btnMenu = document.getElementById("btnMenu");
const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("backdrop");
let drawerOpener = null; // element to return focus to when the drawer closes

// Draw icons if the Lucide CDN script loaded; the app still works without them
function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

// CSS-safe class name for a publisher, e.g. "BOOM!" -> "boom"
function publisherClass(publisher) {
  return publisher.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
  renderTable();
  updateMetrics();
  refreshIcons();

  // Event Listeners
  tableSearch.addEventListener("input", renderTable);
  globalSearch.addEventListener("input", (e) => {
    tableSearch.value = e.target.value;
    renderTable();
  });
  publisherFilter.addEventListener("change", renderTable);
  statusFilter.addEventListener("change", renderTable);

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderTable();
    });
  });

  btnCreateNew.addEventListener("click", openCreateDrawer);
  btnCloseDrawer.addEventListener("click", closeDrawer);
  btnCancelDrawer.addEventListener("click", closeDrawer);
  btnAddTitleToList.addEventListener("click", addTitleToDrawerList);
  btnSavePullList.addEventListener("click", savePullList);
  btnDeletePullList.addEventListener("click", deleteCurrentPullList);

  // Slide-out menu (small screens)
  btnMenu.addEventListener("click", () => setMenuOpen(!document.body.classList.contains("menu-open")));
  sidebar.addEventListener("click", (e) => {
    if (e.target.closest(".nav-item")) setMenuOpen(false);
  });
  backdrop.addEventListener("click", closeOverlays);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeOverlays();
  });
  window.matchMedia("(min-width: 1025px)").addEventListener("change", () => setMenuOpen(false));
});

function setMenuOpen(open) {
  document.body.classList.toggle("menu-open", open);
  btnMenu.setAttribute("aria-expanded", String(open));
}

function closeOverlays() {
  if (document.body.classList.contains("menu-open")) {
    setMenuOpen(false);
    btnMenu.focus();
  } else if (document.body.classList.contains("drawer-open")) {
    closeDrawer();
  }
}

// Toast system
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i data-lucide="${type === 'success' ? 'check-circle' : 'alert-circle'}"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  refreshIcons();
  setTimeout(() => toast.remove(), 3500);
}

// Calculate metrics
function updateMetrics() {
  const activeCount = pullLists.filter(p => p.status === "Active").length;
  const holdCount = pullLists.filter(p => p.status === "On Hold").length;
  
  let totalIssues = 0;
  let uniqueSeries = new Set();
  
  pullLists.forEach(p => {
    p.titles.forEach(t => {
      totalIssues += t.qty;
      uniqueSeries.add(t.name);
    });
  });

  metricActiveCount.textContent = pullLists.length;
  metricPullIssues.textContent = `${totalIssues * 4} Issues`; // Monthly estimate factor
  metricSubscribedTitles.textContent = uniqueSeries.size || 0;
  
  if (countAllSpan) countAllSpan.textContent = pullLists.length;
  if (countHoldSpan) countHoldSpan.textContent = holdCount;
}

// CRUD: READ - Render table with filters
function renderTable() {
  const searchQuery = tableSearch.value.toLowerCase().trim();
  const selectedPub = publisherFilter.value;
  const selectedStatus = statusFilter.value;
  const activeTab = document.querySelector(".tab-bar .tab-btn.active").getAttribute("data-tab");

  let filtered = pullLists.filter(item => {
    // Tab filter
    if (activeTab === "hold" && item.status !== "On Hold") return false;
    
    // Search query match
    const matchesSearch = 
      item.name.toLowerCase().includes(searchQuery) ||
      item.box.toLowerCase().includes(searchQuery) ||
      item.email.toLowerCase().includes(searchQuery) ||
      item.titles.some(t => t.name.toLowerCase().includes(searchQuery));
    
    // Publisher filter
    const matchesPublisher = selectedPub === "all" || 
      item.titles.some(t => t.publisher === selectedPub);

    // Status filter
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus;

    return matchesSearch && matchesPublisher && matchesStatus;
  });

  tableBody.innerHTML = "";

  if (filtered.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 30px;">No matching pull lists found.</td></tr>`;
    return;
  }

  filtered.forEach(item => {
    const totalPullCount = item.titles.reduce((sum, t) => sum + t.qty, 0);
    
    // Covers preview markup
    const coversMarkup = item.titles.slice(0, 3).map(t => {
      const pubClass = publisherClass(t.publisher);
      return `
        <div class="comic-wrapper" title="${t.name} (Qty: ${t.qty})">
          <div class="comic-cover-thumb">
            <div style="font-size: 8px; font-weight: bold; text-align: center; padding-top: 10px; color: #aaa;">
              ${t.name.split(' ')[0]}
            </div>
            <div class="publisher-tag ${pubClass}">${t.publisher}</div>
          </div>
        </div>
      `;
    }).join("");

    const remainingCount = item.titles.length - 3;
    const remainingBadge = remainingCount > 0 ? `<span class="more-covers-badge">+${remainingCount}</span>` : "";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td data-label="Subscriber">
        <div class="subscriber-cell">
          <img src="${item.avatar}" alt="" class="sub-avatar">
          <div class="sub-info">
            <div>
              <span class="sub-name">${item.name}</span>
              <span class="sub-box">${item.box}</span>
            </div>
            <span class="sub-email">${item.email}</span>
          </div>
        </div>
      </td>
      <td data-label="Pull Count">
        <span class="pull-count-badge">${totalPullCount}</span>
      </td>
      <td data-label="Subscribed Titles">
        <div class="covers-preview-list">
          ${coversMarkup}
          ${remainingBadge}
        </div>
      </td>
      <td data-label="Variant Pref"><span style="color: var(--text-secondary); font-size: 0.8rem;">${item.variantPref}</span></td>
      <td data-label="Hold Status">
        <span class="status-pill ${item.status.toLowerCase().replace(" ", "-")}">
          ${item.status}
        </span>
      </td>
      <td data-label="Last Picked Up" style="color: var(--text-muted); font-size: 0.8rem;">${item.lastPickedUp}</td>
      <td data-label="Actions">
        <div class="row-actions">
          <button class="action-btn edit" onclick="openEditDrawer('${item.id}')" title="Edit Pull List" aria-label="Edit pull list for ${item.name}">
            <i data-lucide="pencil"></i>
          </button>
          <button class="action-btn delete" onclick="deletePullList('${item.id}')" title="Delete Pull List" aria-label="Delete pull list for ${item.name}">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </td>
    `;
    tableBody.appendChild(tr);
  });

  refreshIcons();
}

// CRUD: CREATE - Open Drawer in "New Pull" mode
function openCreateDrawer() {
  currentEditSubId = null;
  currentTitlesList = [];
  
  drawerTitle.textContent = "Create New Pull List";
  document.getElementById("tabModeEdit").textContent = "New Subscriber";
  document.getElementById("tabModeAddTitle").textContent = "Configure Pulls";
  
  formSubName.value = "";
  formSubBox.value = `Box #${Math.floor(Math.random() * 800 + 100)}`;
  formSubEmail.value = "";
  formSubStatus.value = "Active";
  drawerAvatar.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80";

  btnDeletePullList.style.display = "none";
  btnSavePullList.textContent = "Create Pull List";
  
  renderDrawerTitles();
  showDrawer();
}

// CRUD: UPDATE - Open Drawer for Editing
function openEditDrawer(id) {
  const subscriber = pullLists.find(p => p.id === id);
  if (!subscriber) return;

  currentEditSubId = id;
  currentTitlesList = JSON.parse(JSON.stringify(subscriber.titles)); // deep copy

  drawerTitle.textContent = `Manage Pull List: ${subscriber.name} (${subscriber.box})`;
  document.getElementById("tabModeEdit").textContent = "Edit Pull List";
  document.getElementById("tabModeAddTitle").textContent = "+ Add New Subscription";

  formSubName.value = subscriber.name;
  formSubBox.value = subscriber.box;
  formSubEmail.value = subscriber.email;
  formSubStatus.value = subscriber.status;
  drawerAvatar.src = subscriber.avatar;

  btnDeletePullList.style.display = "inline-flex";
  btnSavePullList.textContent = "Save Changes";

  renderDrawerTitles();
  showDrawer();
}

function showDrawer() {
  setMenuOpen(false);
  drawerOpener = document.activeElement;
  document.body.classList.add("drawer-open");
  drawer.querySelector(".drawer-content").scrollTop = 0;
  btnCloseDrawer.focus({ preventScroll: true });
}

function closeDrawer() {
  document.body.classList.remove("drawer-open");
  if (drawerOpener && drawerOpener.isConnected) drawerOpener.focus({ preventScroll: true });
  drawerOpener = null;
}

// Drawer: Add comic series to the current pull list
function addTitleToDrawerList() {
  const selectedOption = formAddTitleSelect.options[formAddTitleSelect.selectedIndex];
  if (!selectedOption || selectedOption.value === "") {
    showToast("Please select a comic title.", "danger");
    return;
  }

  const titleName = selectedOption.value;
  const publisher = selectedOption.getAttribute("data-publisher") || "Marvel";
  const qty = parseInt(formAddQty.value, 10) || 1;
  const cover = formCoverPref.value;
  const incAnnuals = formIncludeAnnuals.checked;
  const incCrossovers = formIncludeCrossovers.checked;

  // Check duplicate
  if (currentTitlesList.some(t => t.name === titleName && t.cover === cover)) {
    showToast(`${titleName} (${cover}) is already in the list.`, "danger");
    return;
  }

  currentTitlesList.push({
    id: "t_" + Date.now() + Math.floor(Math.random() * 1000),
    name: titleName,
    publisher: publisher,
    qty: qty,
    cover: cover,
    includeAnnuals: incAnnuals,
    includeCrossovers: incCrossovers
  });

  renderDrawerTitles();
  showToast(`Added ${titleName} to subscription list.`, "success");
}

// Render the active subscribed titles inside drawer
function renderDrawerTitles() {
  drawerTitlesList.innerHTML = "";

  if (currentTitlesList.length === 0) {
    drawerTitlesList.innerHTML = `<div style="text-align: center; color: var(--text-muted); font-size: 0.78rem; padding: 20px;">No titles added to this pull list yet.</div>`;
    return;
  }

  currentTitlesList.forEach((t, index) => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "drawer-title-item";
    itemDiv.innerHTML = `
      <div class="drawer-title-left">
        <div class="comic-cover-thumb" style="width: 22px; height: 32px;">
          <div style="font-size: 6px; font-weight: bold; text-align: center; padding-top: 6px; color: #888;">
            ${t.name.split(' ')[0]}
          </div>
          <div class="publisher-tag ${publisherClass(t.publisher)}" style="font-size: 0.45rem;">${t.publisher}</div>
        </div>
        <div class="drawer-title-meta">
          <span class="drawer-title-name">${t.name}</span>
          <span class="drawer-title-pref">${t.cover} • Annuals: ${t.includeAnnuals ? 'Yes' : 'No'}</span>
        </div>
      </div>
      <div class="drawer-title-right">
        <div class="qty-counter">
          <button class="qty-btn" aria-label="Decrease quantity" onclick="updateTitleQty(${index}, -1)">-</button>
          <span class="qty-val">${t.qty}</span>
          <button class="qty-btn" aria-label="Increase quantity" onclick="updateTitleQty(${index}, 1)">+</button>
        </div>
        <button class="btn-remove-title" onclick="removeTitleFromDrawer(${index})" title="Remove Title" aria-label="Remove ${t.name}">
          <i data-lucide="x"></i>
        </button>
      </div>
    `;
    drawerTitlesList.appendChild(itemDiv);
  });

  refreshIcons();
}

window.updateTitleQty = function(index, delta) {
  if (currentTitlesList[index]) {
    currentTitlesList[index].qty = Math.max(1, currentTitlesList[index].qty + delta);
    renderDrawerTitles();
  }
};

window.removeTitleFromDrawer = function(index) {
  currentTitlesList.splice(index, 1);
  renderDrawerTitles();
};

// CRUD: SAVE (CREATE & UPDATE combined)
function savePullList() {
  const name = formSubName.value.trim();
  const box = formSubBox.value.trim();
  const email = formSubEmail.value.trim();
  const status = formSubStatus.value;

  if (!name || !box || !email) {
    showToast("Please complete all subscriber details.", "danger");
    return;
  }

  if (currentEditSubId) {
    // UPDATE
    const index = pullLists.findIndex(p => p.id === currentEditSubId);
    if (index !== -1) {
      pullLists[index].name = name;
      pullLists[index].box = box;
      pullLists[index].email = email;
      pullLists[index].status = status;
      pullLists[index].titles = [...currentTitlesList];
      
      showToast(`Pull list for ${name} updated successfully!`, "success");
    }
  } else {
    // CREATE
    const newPull = {
      id: "sub_" + Date.now(),
      name: name,
      box: box,
      email: email,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80",
      variantPref: "Cover A / Variants",
      status: status,
      lastPickedUp: "Today",
      titles: [...currentTitlesList]
    };
    pullLists.unshift(newPull);
    showToast(`New pull list created for ${name}!`, "success");
  }

  closeDrawer();
  renderTable();
  updateMetrics();
}

// CRUD: DELETE
window.deletePullList = function(id) {
  const subscriber = pullLists.find(p => p.id === id);
  if (!subscriber) return;

  if (confirm(`Are you sure you want to delete the pull list for ${subscriber.name} (${subscriber.box})?`)) {
    pullLists = pullLists.filter(p => p.id !== id);
    showToast(`Deleted pull list for ${subscriber.name}.`, "danger");
    renderTable();
    updateMetrics();
    if (currentEditSubId === id) closeDrawer();
  }
};

function deleteCurrentPullList() {
  if (currentEditSubId) {
    deletePullList(currentEditSubId);
  }
}
