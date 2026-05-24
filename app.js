const logo = "./assets/pw_wancang.png";

const icons = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 4h14v16H5z"/><path d="M8 2v4M16 2v4M5 9h14"/><path d="m9 14 2 2 4-5"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="9" cy="20" r="1.8"/><circle cx="18" cy="20" r="1.8"/><path d="M3 4h2l2.3 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 8H7"/></svg>',
  mine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a0a0aa" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 3 6 6.5.9-4.7 4.6 1.1 6.5L12 17l-5.9 3 1.1-6.5L2.5 8.9 9 8l3-6Z"/></svg>',
};

const products = [
  {
    id: "berry",
    art: "lelulu-pink",
    image: "./assets/products/pink-bunny.png",
    gallery: [
      "./assets/products/pink-bunny.png",
      "./assets/products/purple-pair.png",
      "./assets/products/baby-shoe.png",
    ],
    name: "LELULU 糖心礼物毛绒公仔",
    price: 89,
    date: "28",
    month: "05月",
    time: "22:00",
    status: "new",
    tag: "毛绒挂件",
  },
  {
    id: "cloud",
    art: "crybaby-green",
    image: "./assets/products/purple-pair.png",
    gallery: [
      "./assets/products/purple-pair.png",
      "./assets/products/pink-bunny.png",
      "./assets/products/baby-shoe.png",
    ],
    name: "CRYBABY CHEER UP 花园挂件盲盒",
    price: 399,
    date: "28",
    month: "05月",
    time: "22:00",
    status: "new",
    tag: "限量盲盒",
  },
  {
    id: "sticker",
    art: "dimoo",
    image: "./assets/products/baby-shoe.png",
    gallery: [
      "./assets/products/baby-shoe.png",
      "./assets/products/bird-stickers.png",
      "./assets/products/bird-charms.png",
    ],
    name: "DIMOO 水族馆系列·雪境朋友",
    price: 199,
    date: "28",
    month: "05月",
    time: "22:00",
    status: "new",
    tag: "会员购",
  },
  {
    id: "royal",
    art: "molly",
    image: "./assets/products/royal-detail.png",
    gallery: [
      "./assets/products/royal-detail.png",
      "./assets/products/dear-bird.png",
      "./assets/products/bird-flock.png",
    ],
    name: "MEGA SPACE MOLLY emoji 童心限定",
    price: 1499,
    date: "21",
    month: "05月",
    time: "22:00",
    status: "sold",
    tag: "支持App极速抽盒",
  },
  {
    id: "dino",
    art: "skullpanda",
    image: "./assets/products/dear-bird.png",
    gallery: [
      "./assets/products/dear-bird.png",
      "./assets/products/bird-stickers.png",
      "./assets/products/bird-charms.png",
    ],
    name: "SKULLPANDA 奇境日常系列手办",
    price: 299,
    date: "21",
    month: "05月",
    time: "22:00",
    status: "sold",
    tag: "限定套装",
  },
  {
    id: "cyber",
    art: "lelulu-brown",
    image: "./assets/products/bird-charms.png",
    gallery: [
      "./assets/products/bird-charms.png",
      "./assets/products/bird-flock.png",
      "./assets/products/dear-bird.png",
    ],
    name: "THE MONSTERS 森林精灵毛绒公仔",
    price: 129,
    date: "21",
    month: "05月",
    time: "22:00",
    status: "sold",
    tag: "潮流人气",
  },
  {
    id: "sticker-pack",
    art: "dimoo",
    image: "./assets/products/bird-stickers.png",
    gallery: [
      "./assets/products/bird-stickers.png",
      "./assets/products/bird-charms.png",
      "./assets/products/dear-bird.png",
    ],
    name: "Dear Birds 春日贴纸盲盒",
    price: 49,
    date: "18",
    month: "05月",
    time: "20:00",
    status: "sold",
    tag: "冰箱贴",
  },
  {
    id: "bird-flock",
    art: "crybaby-green",
    image: "./assets/products/bird-flock.png",
    gallery: [
      "./assets/products/bird-flock.png",
      "./assets/products/dear-bird.png",
      "./assets/products/bird-charms.png",
    ],
    name: "Dear Birds 香氛挂件整盒",
    price: 99,
    date: "18",
    month: "05月",
    time: "20:00",
    status: "sold",
    tag: "挂件盲盒",
  },
  {
    id: "purple-pack",
    art: "cloud",
    image: "./assets/products/purple-pair.png",
    gallery: [
      "./assets/products/purple-pair.png",
      "./assets/products/pink-bunny.png",
      "./assets/products/baby-shoe.png",
    ],
    name: "LELULU 秘境序章可动套装",
    price: 399,
    date: "16",
    month: "05月",
    time: "22:00",
    status: "sold",
    tag: "可动人偶",
  },
  {
    id: "shoe-game",
    art: "molly",
    image: "./assets/products/baby-shoe.png",
    gallery: [
      "./assets/products/baby-shoe.png",
      "./assets/products/bird-stickers.png",
      "./assets/products/purple-pair.png",
    ],
    name: "Baby Molly 怪趣鞋屋手办",
    price: 199,
    date: "15",
    month: "05月",
    time: "21:00",
    status: "sold",
    tag: "会员购",
  },
];

let state = {
  tab: "home",
  page: "tab",
  selected: products[3],
  globalReminder: false,
  subscribeSheet: false,
  subscriptionProduct: null,
  calendarModal: false,
  calendarMonthIndex: 0,
  subscribeOptions: {
    sale: true,
    new: true,
  },
  remindedProducts: [],
};

function toyArt(cls = "berry") {
  return `
    <div class="art ${cls}">
      <i class="ears"></i>
      <i class="hat"></i>
      <i class="shine"></i>
      <i class="feet"></i>
    </div>
  `;
}

function productVisual(product, options = {}) {
  const src = typeof product === "string" ? product : product.image;
  const alt = typeof product === "string" ? "潮玩产品图" : product.name;
  const tone = typeof product === "string" ? "" : product.art;
  return `
    <div class="photo-wrap ${options.hero ? "hero-photo" : ""} ${tone}">
      <img class="toy-photo" src="${src}" alt="${alt}" loading="lazy" />
    </div>
  `;
}

function monthName(offset) {
  const date = new Date();
  date.setMonth(date.getMonth() + offset, 1);
  return `${date.getFullYear()}年${String(date.getMonth() + 1).padStart(2, "0")}月`;
}

function calendarDays(offset) {
  const base = new Date();
  base.setMonth(base.getMonth() + offset, 1);
  const year = base.getFullYear();
  const month = base.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const saleDays = offset === 0 ? [3, 7, 12, 16, 18, 21, 24, 28] : [2, 6, 10, 15, 19, 23, 27, Math.min(30, daysInMonth)];
  const cells = [];

  for (let i = 0; i < firstDay; i += 1) {
    cells.push(`<span class="calendar-day empty"></span>`);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const hasSale = saleDays.includes(day);
    cells.push(`<span class="calendar-day ${hasSale ? "has-sale" : ""}">${day}</span>`);
  }

  return cells.join("");
}

function monthCalendarModal() {
  if (!state.calendarModal) return "";
  return `
    <div class="overlay" data-close-layer>
      <section class="month-sheet" data-stop-close>
        <header class="month-head">
          <button class="month-nav" data-calendar-prev ${state.calendarMonthIndex === 0 ? "disabled" : ""}>‹</button>
          <div>
            <h3>${monthName(state.calendarMonthIndex)}</h3>
            <p>本月约 8 场发售，橙圈日期可重点关注</p>
          </div>
          <button class="month-nav" data-calendar-next ${state.calendarMonthIndex === 1 ? "disabled" : ""}>›</button>
        </header>
        <div class="month-tabs">
          <button class="${state.calendarMonthIndex === 0 ? "active" : ""}" data-calendar-month="0">本月</button>
          <button class="${state.calendarMonthIndex === 1 ? "active" : ""}" data-calendar-month="1">下月</button>
        </div>
        <div class="week-row">${["日", "一", "二", "三", "四", "五", "六"].map((d) => `<span>${d}</span>`).join("")}</div>
        <div class="calendar-grid">${calendarDays(state.calendarMonthIndex)}</div>
        <button class="month-close" data-close-button>完成</button>
      </section>
    </div>
  `;
}

function subscribeSheet() {
  if (!state.subscribeSheet) return "";
  const product = products.find((item) => item.id === state.subscriptionProduct);
  return `
    <div class="overlay dark" data-close-layer>
      <section class="subscribe-sheet" data-stop-close>
        <div class="mini-brand">
          <img src="${logo}" alt="PW玩仓" />
          <span>PW玩仓 服务通知</span>
        </div>
        <h3>发送一次以下消息</h3>
        <div class="subscribe-product">${product ? product.name : "预约新品开售通知"}</div>
        <div class="subscribe-row">
          <span>预约商品开售通知</span>
          <button class="switch ${state.subscribeOptions.sale ? "on" : ""}" data-toggle-subscribe="sale"><i></i></button>
        </div>
        <div class="subscribe-row">
          <span>新品开售提醒</span>
          <button class="switch ${state.subscribeOptions.new ? "on" : ""}" data-toggle-subscribe="new"><i></i></button>
        </div>
        <label class="keep-choice"><span>✓</span> 总是保持以上选择</label>
        <div class="subscribe-actions">
          <button class="reject" data-subscribe-reject>拒绝</button>
          <button class="allow" data-subscribe-allow>允许</button>
        </div>
      </section>
    </div>
  `;
}

function statusBar(time = "19:14") {
  return `
    <div class="status">
      <span>${time}</span>
      <div class="dynamic-island"></div>
      <div class="sys"><span>5G</span><i class="battery"></i></div>
    </div>
  `;
}

function miniProgramPill() {
  return `<div class="mini-pill"><b>...</b><span class="target"></span></div>`;
}

function topbar({ outlined = false, placeholder = "搜索潮品 / 盲盒 / 票务" } = {}) {
  return `
    <div class="topbar">
      <img class="logo" src="${logo}" alt="PW玩仓" />
      <div class="search ${outlined ? "outline" : ""}">${icons.search}<span>${placeholder}</span></div>
      ${miniProgramPill()}
    </div>
  `;
}

function homeHeader() {
  return `
    <header class="home-head">
      <div class="home-logo-row">
        <img class="logo" src="${logo}" alt="PW玩仓" />
        ${miniProgramPill()}
      </div>
      <div class="search outline">${icons.search}<span>搜索潮品 / 盲盒 / 票务</span></div>
    </header>
  `;
}

function bottomNav() {
  const tabs = [
    ["home", "首页", icons.home],
    ["shop", "商城", icons.shop],
    ["activity", "活动", icons.activity],
    ["cart", "购物车", icons.cart],
    ["mine", "我的", icons.mine],
  ];
  return `
    <nav class="bottom-nav">
      ${tabs
        .map(
          ([key, label, icon]) => `
          <button class="nav-item ${state.tab === key ? "active" : ""}" data-tab="${key}">
            ${icon}<span>${label}</span>
          </button>
        `
        )
        .join("")}
    </nav>
  `;
}

function homePage() {
  return `
    <section class="page home">
      ${statusBar("17:33")}
      ${homeHeader()}
      <div class="content">
        <section class="hero">
          <div class="hero-copy">
            <span class="hero-kicker">TODAY DROP</span>
            <h1>今日发售</h1>
            <p>22:00 准点开抢 · 限量潮玩上新</p>
            <button data-tab="activity">查看日历</button>
          </div>
          <div class="toy-duo">${productVisual(products[0], { hero: true })}</div>
          <div class="hero-badge">NEW</div>
          <div class="dots"><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot active"></i></div>
        </section>
        <div class="quick-grid">
          ${["我的券包", "积分抽赏", "热门活动", "我的订单", "邀请好友"].map((item) => `<div class="quick"><span class="quick-icon">□</span><span>${item}</span></div>`).join("")}
        </div>
        <div class="benefits">
          <div class="benefit"><h3>会员中心</h3><span class="black-tag">享4大权益</span></div>
          <div class="benefit"><h3>积分专区</h3><span class="black-tag">您有0积分</span></div>
        </div>
        <p class="section-title">热门推荐</p>
        <div class="h-scroll">
          ${products.slice(3).map((p) => `<div class="mini-product"><span class="ribbon">限量</span>${productVisual(p)}</div>`).join("")}
        </div>
        <p class="section-title" style="margin-top:22px;">热门商品</p>
        <div class="h-scroll">
          ${products.slice(0, 4).map((p) => `<div class="mini-product">${productVisual(p)}</div>`).join("")}
        </div>
      </div>
      ${bottomNav()}
    </section>
  `;
}

function placeholderPage(title, copy, icon) {
  return `
    <section class="page">
      ${statusBar()}
      ${topbar()}
      <div class="placeholder-page">
        <div class="placeholder-card">
          <div style="color:var(--brand);width:64px;margin:0 auto;">${icon}</div>
          <h2>${title}</h2>
          <p>${copy}</p>
        </div>
      </div>
      ${bottomNav()}
    </section>
  `;
}

function saleItem(product, mode) {
  const isNew = mode === "new";
  const isReminded = state.remindedProducts.includes(product.id);
  return `
    <article class="sale-item">
      <button class="product-img" data-detail="${product.id}" aria-label="${product.name}">
        ${productVisual(product)}
      </button>
      <div class="sale-info">
        <h3>${product.name}</h3>
        <div class="subline">${isNew ? "" : "📦"} ${isNew ? "" : product.tag}</div>
        <div class="price-row">
          <span class="price">¥ ${product.price}</span>
          <button class="sale-btn ${isNew ? (isReminded ? "reminded" : "") : "buy"}" ${isNew ? `data-subscribe="${product.id}"` : `data-detail="${product.id}"`}>
            ${isNew ? (isReminded ? "已提醒" : "开售提醒") : "立即购买"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function saleBlock(group) {
  const mode = group[0].status === "new" ? "new" : "sold";
  return `
    <section class="sale-block">
      <header class="sale-head">
        <div class="date"><strong>${group[0].date}</strong><small>/${group[0].month}</small><em>${group[0].time}</em></div>
        ${mode === "new" ? `<div class="status-new">待上新 <span>NEW</span></div>` : `<div class="status-live">已发售</div>`}
      </header>
      ${group.map((p) => saleItem(p, mode)).join("")}
    </section>
  `;
}

function saleBlocks(items) {
  const groups = [];
  items.forEach((item) => {
    const key = `${item.date}-${item.month}-${item.time}-${item.status}`;
    const current = groups.find((group) => group.key === key);
    if (current) {
      current.items.push(item);
    } else {
      groups.push({ key, items: [item] });
    }
  });
  return groups.map((group) => saleBlock(group.items)).join("");
}

function calendarPage() {
  const future = products.filter((p) => p.status === "new");
  const sold = products.filter((p) => p.status === "sold");
  return `
    <section class="page calendar">
      ${statusBar()}
      ${topbar({ placeholder: "糖胶" })}
      <div class="content">
        <section class="calendar-banner">
          <button class="remind-all ${state.globalReminder ? "enabled" : ""}" data-global-reminder>${state.globalReminder ? "🔔 已开启" : "🔔 上新提醒"}</button>
          <div class="calendar-card" data-calendar-open>
            <i class="calendar-icon"></i>
            <h1>发售日历</h1>
          </div>
        </section>
        ${saleBlocks(future)}
        ${saleBlocks(sold)}
      </div>
      ${bottomNav()}
      ${subscribeSheet()}
      ${monthCalendarModal()}
    </section>
  `;
}

function detailPage(product = state.selected) {
  const gallery = product.gallery || [product.image];
  const recs = products.filter((p) => p.id !== product.id).slice(0, 6);
  return `
    <section class="page detail">
      ${statusBar("19:13")}
      <header class="detail-top">
        <button class="back" data-back aria-label="返回">‹</button>
        <div style="display:flex;gap:10px;align-items:center;"><span class="chat">☘</span>${miniProgramPill()}</div>
      </header>
      <div class="content">
        <div class="gallery">
          ${gallery.map((src) => `<div class="product-img">${productVisual(src, { hero: true })}</div>`).join("")}
        </div>
        <div class="gallery-dots"><span></span><span></span><span></span><span></span></div>
        <section class="detail-card">
          <div class="price">¥ ${product.price}</div>
          <div class="tags"><span class="tag">包邮</span><span class="tag beige">购买得积分</span></div>
          <h2>${product.name}</h2>
        </section>
        <section class="info-card">
          <div class="info-row"><span>积分</span><p>本商品购买不支持使用优惠券</p><span>›</span></div>
          <div class="info-row"><span>限购</span><p><strong>每款限购1件</strong></p><span>›</span></div>
          <div class="info-row"><span>提示</span><p>全场满89元包邮，不满89元将收取一定运费...</p><span>›</span></div>
        </section>
        <section class="recommend-card">
          <div class="recommend-head"><h3>爆品推荐</h3><span>查看全部</span></div>
          <div class="rec-grid">
            ${recs
              .map(
                (p) => `
                <button class="rec-item" data-detail="${p.id}">
                  ${productVisual(p)}
                  <h4>${p.name}</h4>
                  <div class="price">¥${p.price}</div>
                </button>
              `
              )
              .join("")}
          </div>
        </section>
        <section class="details-card">
          <h3>商品详情</h3>
          <div class="detail-poster">
            <h4>MEGA<br>ROYAL PUPU</h4>
            <p>400% 童心限定 / 潮玩收藏级大娃</p>
            <div class="product-img">${productVisual(product, { hero: true })}</div>
          </div>
        </section>
      </div>
      <div class="detail-actions">
        <button class="action-icon">${icons.cart}<span>购物车</span></button>
        <button class="action-icon">${icons.star}<span>收藏</span></button>
        <button class="action-add">加购</button>
        <button class="action-buy">立即购买</button>
      </div>
    </section>
  `;
}

function render() {
  const app = document.querySelector("#app");
  if (state.page === "detail") {
    app.innerHTML = detailPage();
  } else if (state.tab === "home") {
    app.innerHTML = homePage();
  } else if (state.tab === "activity") {
    app.innerHTML = calendarPage();
  } else if (state.tab === "shop") {
    app.innerHTML = placeholderPage("商城", "保持 PW 玩仓原有底部入口和风格，这里承接商品货架。", icons.shop);
  } else if (state.tab === "cart") {
    app.innerHTML = placeholderPage("购物车", "已加入的潮玩商品会在这里集中结算。", icons.cart);
  } else {
    app.innerHTML = placeholderPage("我的", "会员权益、积分、订单与收藏统一放在这里。", icons.mine);
  }
}

document.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-tab]");
  const detail = event.target.closest("[data-detail]");
  const back = event.target.closest("[data-back]");
  const globalReminder = event.target.closest("[data-global-reminder]");
  const subscribe = event.target.closest("[data-subscribe]");
  const toggleSubscribe = event.target.closest("[data-toggle-subscribe]");
  const subscribeAllow = event.target.closest("[data-subscribe-allow]");
  const subscribeReject = event.target.closest("[data-subscribe-reject]");
  const calendarOpen = event.target.closest("[data-calendar-open]");
  const calendarMonth = event.target.closest("[data-calendar-month]");
  const calendarPrev = event.target.closest("[data-calendar-prev]");
  const calendarNext = event.target.closest("[data-calendar-next]");
  const closeLayer = event.target.closest("[data-close-layer]");
  const closeButton = event.target.closest("[data-close-button]");
  const stopClose = event.target.closest("[data-stop-close]");

  if (stopClose) {
    event.stopPropagation();
  }

  if (tab) {
    state = { ...state, page: "tab", tab: tab.dataset.tab };
    render();
  }

  if (detail) {
    state.selected = products.find((product) => product.id === detail.dataset.detail) || products[3];
    state.page = "detail";
    render();
  }

  if (back) {
    state.page = "tab";
    state.tab = "activity";
    render();
  }

  if (globalReminder) {
    state.globalReminder = true;
    render();
  }

  if (subscribe) {
    state.subscribeSheet = true;
    state.subscriptionProduct = subscribe.dataset.subscribe;
    render();
  }

  if (toggleSubscribe) {
    const key = toggleSubscribe.dataset.toggleSubscribe;
    state.subscribeOptions[key] = !state.subscribeOptions[key];
    render();
  }

  if (subscribeAllow) {
    if (state.subscriptionProduct && !state.remindedProducts.includes(state.subscriptionProduct)) {
      state.remindedProducts.push(state.subscriptionProduct);
    }
    state.subscribeSheet = false;
    render();
  }

  if (subscribeReject) {
    state.subscribeSheet = false;
    render();
  }

  if (calendarOpen) {
    state.calendarModal = true;
    state.calendarMonthIndex = 0;
    render();
  }

  if (calendarMonth) {
    state.calendarMonthIndex = Number(calendarMonth.dataset.calendarMonth);
    render();
  }

  if (calendarPrev && state.calendarMonthIndex > 0) {
    state.calendarMonthIndex -= 1;
    render();
  }

  if (calendarNext && state.calendarMonthIndex < 1) {
    state.calendarMonthIndex += 1;
    render();
  }

  if (closeButton || (closeLayer && !stopClose)) {
    state.subscribeSheet = false;
    state.calendarModal = false;
    render();
  }
});

render();
