/* ============================================================
   ByteBay shop script (plain JavaScript, no libraries)
   1 Data   2 Pricing   3 Product list and filters
   4 Customize pop-up   5 Cart   6 Home terminal   7 Pages and events
   ============================================================ */

/* ---------- 1. DATA ---------- */

// Quality grades: [name, price multiplier]. The multiplier applies to base price + spec change.
const GRADES = [
  ["Standard", 1],
  ["Pro", 1.15],
  ["Premium", 1.35],
];

// Optional add-on parts per page group: [name, price]. Parts are not affected by the grade.
const PARTS = {
  hardware: [
    ["Thermal paste kit", 9],
    ["Pro installation", 25],
    ["3-year warranty", 35],
  ],
  software: [
    ["Install support", 15],
    ["Extra device license", 20],
  ],
  tools: [
    ["Carry case", 12],
    ["Spare tips and cables", 8],
  ],
  deals: [
    ["Gift wrap", 5],
    ["1-year warranty", 15],
  ],
};

// Products: [name, description, base price, page group, spec label, spec choices, old price, tag]
// A spec choice is [label, price change]. The default choice has a change of 0.
// To add a product, add a row here. Cards and filters pick it up on their own.
const ITEMS = [
  [
    "Ryzen-class CPU",
    "Fast builds and smooth multitasking.",
    289,
    "hardware",
    "Cores",
    [
      ["6-core", -60],
      ["8-core", 0],
      ["12-core", 140],
    ],
  ],
  [
    "DDR5 RAM kit",
    "6000 MT/s, low latency.",
    74,
    "hardware",
    "Capacity",
    [
      ["16 GB", 0],
      ["32 GB", 70],
      ["64 GB", 210],
    ],
  ],
  [
    "NVMe SSD",
    "Gen4 speeds for quick boots and compiles.",
    68,
    "hardware",
    "Capacity",
    [
      ["1 TB", 0],
      ["2 TB", 60],
      ["4 TB", 190],
    ],
  ],
  [
    "RTX-class graphics card",
    "For ML experiments, 3D and gaming.",
    529,
    "hardware",
    "VRAM",
    [
      ["8 GB", -120],
      ["12 GB", 0],
      ["16 GB", 160],
    ],
  ],
  [
    "Modular PSU",
    "Fully modular and quiet.",
    109,
    "hardware",
    "Wattage",
    [
      ["650 W", -20],
      ["750 W", 0],
      ["1000 W", 80],
    ],
  ],
  [
    "4K IPS monitor",
    "Sharp text for long coding sessions.",
    339,
    "hardware",
    "Size",
    [
      ["24 in", -120],
      ["27 in", 0],
      ["32 in", 110],
    ],
  ],
  [
    "Mechanical keyboard",
    "Hot-swappable switches, USB-C.",
    89,
    "hardware",
    "Switch type",
    [
      ["Red", 0],
      ["Brown", 0],
      ["Blue", 5],
    ],
  ],
  [
    "Wi-Fi 7 router",
    "Tri-band, built for busy home labs.",
    199,
    "hardware",
    "Speed class",
    [
      ["Standard", -60],
      ["Fast", 0],
      ["Max", 140],
    ],
  ],
  [
    "Windows 11 license",
    "Digital key by email.",
    129,
    "software",
    "Edition",
    [
      ["Home", -30],
      ["Pro", 0],
    ],
  ],
  [
    "Microsoft 365",
    "Word, Excel, PowerPoint and 1 TB cloud.",
    69,
    "software",
    "Plan",
    [
      ["Personal", 0],
      ["Family (6 users)", 30],
    ],
  ],
  [
    "Antivirus suite",
    "Real-time protection and a VPN.",
    39,
    "software",
    "Devices",
    [
      ["3 devices", 0],
      ["5 devices", 15],
      ["10 devices", 35],
    ],
  ],
  [
    "Creative suite",
    "Photo, video and design apps.",
    239,
    "software",
    "Term",
    [
      ["1 year", 0],
      ["2 years", 200],
    ],
  ],
  [
    "Backup and clone tool",
    "Image your whole drive on a schedule.",
    49,
    "software",
    "Edition",
    [
      ["Home", 0],
      ["Business", 50],
    ],
  ],
  [
    "Virtual machine tool",
    "Run Linux and Windows side by side.",
    99,
    "software",
    "Seats",
    [
      ["1 seat", 0],
      ["3 seats", 90],
    ],
  ],
  [
    "Precision screwdriver kit",
    "Bits for laptops, phones and consoles.",
    24,
    "tools",
    "Bits",
    [
      ["64 bits", 0],
      ["120 bits", 18],
    ],
  ],
  [
    "Soldering station",
    "Digital temperature control.",
    79,
    "tools",
    "Power",
    [
      ["60 W", -20],
      ["80 W", 0],
    ],
  ],
  [
    "Digital multimeter",
    "Auto-range, continuity beeper.",
    42,
    "tools",
    "Type",
    [
      ["Basic", -12],
      ["True-RMS", 0],
      ["Bench", 90],
    ],
  ],
  [
    "Dev board",
    "Prototype IoT and robotics projects.",
    69,
    "tools",
    "RAM",
    [
      ["1 GB", -20],
      ["4 GB", 0],
      ["8 GB", 30],
    ],
  ],
  [
    "Starter electronics kit",
    "Sensors, LEDs and a breadboard.",
    54,
    "tools",
    "Kit size",
    [
      ["Basic", -14],
      ["Full", 0],
      ["Deluxe", 35],
    ],
  ],
  [
    "USB logic analyzer",
    "8 channels, 24 MHz.",
    29,
    "tools",
    "Channels",
    [
      ["8 channels", 0],
      ["16 channels", 25],
    ],
  ],
  [
    "Network cable tester",
    "RJ45 and RJ11, with tone tracer.",
    22,
    "tools",
    "Model",
    [
      ["Basic", 0],
      ["With PoE test", 18],
    ],
  ],
  [
    "Laptop stand and hub",
    "Aluminum stand with USB-C hub.",
    57,
    "tools",
    "Ports",
    [
      ["7-in-1", 0],
      ["11-in-1", 22],
    ],
  ],
  [
    "Gaming mouse",
    "Wireless, 26K DPI.",
    39,
    "deals",
    "Color",
    [
      ["Black", 0],
      ["White", 0],
    ],
    59,
    "-34%",
  ],
  [
    "2 TB external SSD",
    "USB 3.2, pocket sized.",
    119,
    "deals",
    "Capacity",
    [
      ["2 TB", 0],
      ["4 TB", 100],
    ],
    169,
    "-30%",
  ],
  [
    "Webcam",
    "Auto-focus and a privacy shutter.",
    34,
    "deals",
    "Resolution",
    [
      ["1080p", 0],
      ["4K", 40],
    ],
    55,
    "-38%",
  ],
  [
    "Windows 11 license",
    "Limited stock this week.",
    99,
    "deals",
    "Edition",
    [
      ["Home", -30],
      ["Pro", 0],
    ],
    129,
    "-23%",
  ],
];

/* ---------- 2. PRICING ---------- */

// Turns a number into a price string, e.g. 74 -> $74.00
const money = (n) => "$" + n.toFixed(2);

// Escapes text before it goes into innerHTML (used for cart names).
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );

// Unit price and a readable summary for one configuration.
// i = product index, s = spec index, g = grade index, parts = list of part indexes
function build(i, s, g, parts) {
  const it = ITEMS[i],
    spec = it[5][s],
    list = PARTS[it[3]];
  const extra = parts.reduce((a, k) => a + list[k][1], 0);
  const unit = Math.round(((it[2] + spec[1]) * GRADES[g][1] + extra) * 100) / 100;
  const text = [it[4] + ": " + spec[0], GRADES[g][0]]
    .concat(parts.map((k) => list[k][0]))
    .join(" · ");
  return { unit, text };
}

// Index of a product's default spec (the first one with no price change).
const defSpec = (it) =>
  Math.max(
    0,
    it[5].findIndex((x) => x[1] === 0),
  );

/* ---------- 3. PRODUCT LIST AND FILTERS ---------- */

// Price range and sort order chosen on the current shop page.
let F = { min: 0, max: 600, sort: "default" };

// The page on screen.
// Multi-file site: the <main data-page> element. One-file site: the section that is not hidden.
const activePage = () => document.querySelector("[data-page]:not([hidden])");

// One product card. "Customize" opens the pop-up, "Add to cart" adds the default setup.
function card(item, index) {
  const [name, description, price, , , , oldPrice, tag] = item;
  const old = oldPrice ? `<span class="old">${money(oldPrice)}</span>` : "";
  const sale = tag ? `<span class="tag">${tag}</span>` : "";
  return `
    <div class="card">
      <h3>${name}</h3>
      <p>${description}</p>
      ${sale}
      <div class="card-price"><span class="price">${money(price)}</span>${old}</div>
      <button class="btn" data-cust="${index}">Customize</button>
      <button class="btn g" data-add="${index}">Add to cart</button>
    </div>`;
}

// Puts the price filters back to their defaults. Used when a shop page opens.
function resetFilters(page) {
  F = { min: 0, max: 600, sort: "default" };
  page.querySelectorAll("[data-f]").forEach((el) => {
    el.value = F[el.dataset.f];
  });
}

// Redraws the product grid of the current shop page using the filters in F.
function drawGrid() {
  const page = activePage();
  const grid = page && page.querySelector("[data-grid]");
  if (!grid) return; // not a shop page

  const list = ITEMS.map((item, index) => [item, index]).filter(
    ([item]) => item[3] === page.dataset.cat && item[2] >= F.min && item[2] <= F.max,
  );
  if (F.sort === "lo") list.sort((a, b) => a[0][2] - b[0][2]);
  if (F.sort === "hi") list.sort((a, b) => b[0][2] - a[0][2]);

  grid.innerHTML = list.length
    ? list.map(([item, index]) => card(item, index)).join("")
    : "<p>No products in this price range.</p>";
  page.querySelector("[data-range]").textContent =
    money(F.min) + " to " + money(F.max) + " · " + list.length + " items";
}

/* ---------- 4. CUSTOMIZE POP-UP ---------- */

let CUR = -1; // index of the product being customized

// Builds the pop-up: spec dropdown, quality choices, parts checkboxes and quantity.
function openCust(i) {
  CUR = i;
  const it = ITEMS[i],
    list = PARTS[it[3]],
    d = defSpec(it);
  const delta = (v) => (v ? " (" + (v > 0 ? "+" : "−") + money(Math.abs(v)) + ")" : "");
  document.getElementById("cbox").innerHTML =
    `<div class="ch"><h2>${it[0]}</h2><button data-cclose aria-label="Close">✕</button></div>
    <label for="cs">${it[4]}</label>
    <select id="cs">${it[5].map((s, k) => `<option value="${k}"${k === d ? " selected" : ""}>${s[0]}${delta(s[1])}</option>`).join("")}</select>
    <label>Quality</label>
    <div class="opts">${GRADES.map((g, k) => `<label class="chip"><input type="radio" name="cg" value="${k}"${k ? "" : " checked"}> ${g[0]}${k ? " (+" + Math.round((g[1] - 1) * 100) + "%)" : ""}</label>`).join("")}</div>
    <label>Parts</label>
    <div class="opts">${list.map((p, k) => `<label class="chip"><input type="checkbox" class="cp" value="${k}"> ${p[0]} (+${money(p[1])})</label>`).join("")}</div>
    <label for="cq">Quantity</label>
    <input id="cq" type="number" min="1" max="20" value="1">
    <div class="ct"><span id="csum"></span><span class="price" id="ctotal"></span></div>
    <button class="btn" data-cadd style="width:100%">Add to cart</button>`;
  custCalc();
  layer("cust", true);
}

// Reads what the shopper picked in the pop-up. Quantity is kept between 1 and 20.
function custCfg() {
  const q = parseInt(document.getElementById("cq").value) || 1;
  return {
    s: +document.getElementById("cs").value,
    g: +document.querySelector("input[name=cg]:checked").value,
    parts: [...document.querySelectorAll(".cp:checked")].map((x) => +x.value),
    q: Math.min(20, Math.max(1, q)),
  };
}

// Updates the live price line at the bottom of the pop-up.
function custCalc() {
  const c = custCfg(),
    b = build(CUR, c.s, c.g, c.parts);
  document.getElementById("csum").textContent = money(b.unit) + " each × " + c.q;
  document.getElementById("ctotal").textContent = money(b.unit * c.q);
}

// Shows one layer (the cart panel or the pop-up) over the dark backdrop. Pass '' to close all.
function layer(id, o) {
  ["cpanel", "cust"].forEach((x) =>
    document.getElementById(x).classList.toggle("open", o && x === id),
  );
  document.getElementById("cshade").classList.toggle("open", o);
}

/* ---------- 5. CART ---------- */

// Cart lines look like {n: name, o: option summary, p: unit price, q: quantity}.
// It is saved in localStorage so it survives page changes. The try/catch covers browsers that block storage.
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("bbcart2") || "[]");
} catch (e) {}
const saveCart = () => {
  try {
    localStorage.setItem("bbcart2", JSON.stringify(cart));
  } catch (e) {}
};

// Adds a configured product. Same product, options and price just raises the quantity.
function addToCart(i, s, g, parts, q) {
  const b = build(i, s, g, parts),
    n = ITEMS[i][0];
  const x = cart.find((y) => y.n === n && y.o === b.text && y.p === b.unit);
  x ? (x.q += q) : cart.push({ n, o: b.text, p: b.unit, q });
  saveCart();
  cartUI();
}

// Redraws the cart button count, the item list and the total.
function cartUI() {
  const count = cart.reduce((sum, x) => sum + x.q, 0);
  const total = cart.reduce((sum, x) => sum + x.q * x.p, 0);
  document.getElementById("cart").textContent = "Cart: " + count;
  document.getElementById("cbody").innerHTML = cart.length
    ? cart.map(cartLine).join("")
    : "<p>Your cart is empty.</p>";
  document.getElementById("ctot").textContent = money(total);
  document.getElementById("cfoot").style.display = cart.length ? "block" : "none";
}

// HTML for one cart line: name, option summary, price and the quantity buttons.
function cartLine(x, i) {
  return `
    <div class="ci">
      <div>
        <b>${esc(x.n)}</b>
        <small>${esc(x.o || "")}</small>
        <div class="price">${money(x.p)}</div>
      </div>
      <div class="qty">
        <button data-dec="${i}" aria-label="Decrease quantity">−</button>
        <span>${x.q}</span>
        <button data-inc="${i}" aria-label="Increase quantity">+</button>
        <button data-del="${i}" aria-label="Remove item">✕</button>
      </div>
    </div>`;
}

// Short "Added" confirmation on a button.
function flash(t) {
  const o = t.textContent;
  t.textContent = "Added ✓";
  setTimeout(() => (t.textContent = o), 900);
}

/* ---------- 6. HOME TERMINAL ---------- */

// Types the diagnostic lines into the home page terminal, one line at a time.
// Skips the typing if the visitor asked their device to reduce motion.
function term() {
  const el = document.getElementById("term");
  if (!el || el.closest("[hidden]")) return;
  clearInterval(window.termTimer);
  el.innerHTML = "";
  const L = [
    "<b>$</b> bytebay diagnose --device laptop",
    "Checking battery ........ <b>OK</b>",
    "Checking SSD health ..... <b>OK</b>",
    "Checking fan speed ...... <em>LOW</em>",
    "Checking thermal paste .. <em>DRIED</em>",
    "<b>Quote:</b> clean + repaste = $45",
    "<b>Ready in 48 h</b>",
  ];
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
    el.innerHTML = L.join("<br>");
    return;
  }
  let i = 0;
  const t = (window.termTimer = setInterval(() => {
    if (!document.body.contains(el) || i >= L.length) {
      clearInterval(t);
      return;
    }
    el.innerHTML += L[i++] + "<br>";
  }, 650));
}

/* ---------- 7. PAGES AND EVENTS ---------- */

// Prepares whatever page is on screen.
// One-file version: also shows the section that matches the #hash and highlights its menu link.
function showPage() {
  const sections = document.querySelectorAll("main > section[data-page]");
  if (sections.length) {
    let name = location.hash.slice(1);
    if (!document.querySelector(`main > section[data-page="${name}"]`)) name = "home";
    sections.forEach((section) => {
      section.hidden = section.dataset.page !== name;
    });
    document.querySelectorAll("nav a").forEach((link) => {
      link.classList.toggle("on", link.getAttribute("href") === "#" + name);
    });
    document.title = "ByteBay – " + activePage().dataset.title;
    scrollTo(0, 0);
  }
  const page = activePage();
  if (page.dataset.cat) resetFilters(page);
  drawGrid();
  term();
}

// The dark backdrop, the cart panel and the customize pop-up are added once and stay on every page.
document.body.insertAdjacentHTML(
  "beforeend",
  `
  <div id="cshade"></div>

  <aside id="cpanel" role="dialog" aria-label="Shopping cart">
    <div class="ch">
      <h2>Your cart</h2>
      <button data-close aria-label="Close cart">✕</button>
    </div>
    <div id="cbody" aria-live="polite"></div>
    <div id="cfoot">
      <div class="ct"><span>Total</span><span id="ctot" class="price"></span></div>
      <button class="btn" data-checkout style="width:100%">Checkout</button>
      <button class="btn g" data-clear style="width:100%">Clear cart</button>
    </div>
  </aside>

  <div id="cust" role="dialog" aria-label="Customize product"><div id="cbox"></div></div>`,
);

// Make the cart count in the top bar work like a button, including for keyboard users.
const cartButton = document.getElementById("cart");
cartButton.setAttribute("role", "button");
cartButton.tabIndex = 0;
cartButton.style.cursor = "pointer";
cartButton.onkeydown = (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    layer("cpanel", true);
  }
};

// Esc closes whatever is open.
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") layer("", false);
});

// All clicks go through here. The data-* attribute on each button says what it does.
document.addEventListener("click", (e) => {
  const button = e.target.closest("button, #cart, #cshade");
  if (!button) return;
  const d = button.dataset;

  if (d.add !== undefined) {
    // Quick add: default spec, Standard quality, no parts, quantity 1
    addToCart(+d.add, defSpec(ITEMS[+d.add]), 0, [], 1);
    flash(button);
  } else if (d.cust !== undefined) {
    openCust(+d.cust); // open the customize pop-up
  } else if (d.cadd !== undefined) {
    // Add the customized product from the pop-up, then show the cart
    const c = custCfg();
    addToCart(CUR, c.s, c.g, c.parts, c.q);
    layer("cpanel", true);
  } else if (d.cclose !== undefined || d.close !== undefined || button.id === "cshade") {
    layer("", false); // close buttons and the dark backdrop
  } else if (button.id === "cart") {
    layer("cpanel", true); // open the cart
  } else if (d.inc !== undefined) {
    cart[+d.inc].q++; // quantity +
    saveCart();
    cartUI();
  } else if (d.dec !== undefined) {
    if (--cart[+d.dec].q < 1) cart.splice(+d.dec, 1); // quantity − (removes the line at 0)
    saveCart();
    cartUI();
  } else if (d.del !== undefined) {
    cart.splice(+d.del, 1); // remove one line
    saveCart();
    cartUI();
  } else if (d.clear !== undefined) {
    cart = []; // empty the cart
    saveCart();
    cartUI();
  } else if (d.checkout !== undefined) {
    // Demo checkout: nothing is sent anywhere
    const total = money(cart.reduce((sum, x) => sum + x.q * x.p, 0));
    cart = [];
    saveCart();
    cartUI();
    document.getElementById("cbody").innerHTML =
      `<div class="ok">Order placed (demo). Total ${total}. Thank you!</div>`;
  } else if (d.send !== undefined) {
    // Booking and contact forms: demo only, nothing is stored
    const page = activePage();
    const name = page.querySelector("[data-name]").value.trim();
    page.querySelector("[data-result]").innerHTML =
      `<div class="ok">${name ? "Thanks, " + esc(name) + ". " : ""}` +
      `Your request was received. We will reply within one business day.</div>`;
  }
});

// Live updates: the price in the pop-up, the price range sliders and the sort menu.
document.addEventListener("input", (e) => {
  const el = e.target;
  if (el.closest("#cust")) {
    custCalc();
    return;
  }
  const filter = el.dataset.f;
  if (!filter) return;

  F[filter] = filter === "sort" ? el.value : +el.value;
  if (F.min > F.max) {
    // Keep the minimum below the maximum by moving the other slider along
    const page = activePage();
    if (filter === "min") {
      F.max = F.min;
      page.querySelector("[data-f=max]").value = F.max;
    } else {
      F.min = F.max;
      page.querySelector("[data-f=min]").value = F.min;
    }
  }
  drawGrid();
});

// Startup
cartUI(); // show any saved cart
addEventListener("hashchange", showPage); // one-file version: change page when the #hash changes
showPage();
