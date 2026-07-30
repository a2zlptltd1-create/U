// ============================
// DATA
// ============================

const strategies = [
  {
    id:1, cat:"product",
    tag:"Product Page", tagClass:"tag-product",
    title:"Write 1,000-Word Product Descriptions",
    desc:"Most stores have 50-word descriptions. Comprehensive descriptions covering features, benefits, FAQs, size guides, and use cases rank higher on Google and convert 30% better by answering every buyer objection.",
    highlight:"+30% Conversion", meta:"SEO + CRO combined",
    sort_impact:90, sort_diff:2, sort_id:1
  },
  {
    id:2, cat:"trust",
    tag:"Trust & Social Proof", tagClass:"tag-trust",
    title:"Add Star Ratings Below Every Product Title",
    desc:"Displaying star ratings directly below the product title — not hidden in a tab — increases add-to-cart rate by 18%. Show review count too. Products with 50+ reviews convert at 4.6% vs 2.1% with none.",
    highlight:"+18% Add-to-Cart", meta:"Reviews above the fold",
    sort_impact:93, sort_diff:1, sort_id:2
  },
  {
    id:3, cat:"checkout",
    tag:"Checkout", tagClass:"tag-checkout",
    title:"Enable Guest Checkout — Remove Forced Login",
    desc:"Forcing account creation before purchase kills 34% of potential buyers. Enable guest checkout and offer account creation post-purchase. This single change can increase checkout completion by 45%.",
    highlight:"+45% Checkout CVR", meta:"Remove forced login",
    sort_impact:98, sort_diff:1, sort_id:3
  },
  {
    id:4, cat:"cart",
    tag:"Cart", tagClass:"tag-cart",
    title:"Show Free Shipping Progress Bar in Cart",
    desc:"A progress bar showing '£8 more for free shipping!' increases average order value by 30% and reduces cart abandonment by 18%. Implement above the cart subtotal — it's the highest-ROI cart widget available.",
    highlight:"+30% AOV", meta:"Free shipping threshold",
    sort_impact:91, sort_diff:1, sort_id:4
  },
  {
    id:5, cat:"product",
    tag:"Product Page", tagClass:"tag-product",
    title:"Add Urgency with Real-Time Stock Counter",
    desc:"Show 'Only 4 left in stock' when inventory is genuinely low. Real scarcity (not fake) increases purchase urgency and lifts conversion by 22%. Never fake this — customers notice and trust evaporates.",
    highlight:"+22% Purchase Rate", meta:"Real scarcity only",
    sort_impact:85, sort_diff:1, sort_id:5
  },
  {
    id:6, cat:"homepage",
    tag:"Homepage", tagClass:"tag-homepage",
    title:"Replace Vague Hero Copy with a Specific Value Prop",
    desc:"'Quality products for modern lifestyles' converts 0%. 'Handmade leather wallets — ships in 24 hours, 5-year guarantee' converts. Your hero headline should answer: what is it, who is it for, why now?",
    highlight:"+40% Hero CTR", meta:"Clarity over cleverness",
    sort_impact:88, sort_diff:1, sort_id:6
  },
  {
    id:7, cat:"trust",
    tag:"Trust & Social Proof", tagClass:"tag-trust",
    title:"Add Trust Badges Below the Add-to-Cart Button",
    desc:"Place 3–4 trust icons immediately below your ATC button: Secure Checkout, Free Returns, Money-Back Guarantee, and your payment methods. This single placement lifts conversion by 12% with zero development cost.",
    highlight:"+12% ATC Rate", meta:"Below ATC button",
    sort_impact:82, sort_diff:1, sort_id:7
  },
  {
    id:8, cat:"checkout",
    tag:"Checkout", tagClass:"tag-checkout",
    title:"Reduce Checkout to a Single Page",
    desc:"Multi-page checkout loses 20% of customers at each step. A single-page checkout with all fields visible reduces friction and lifts checkout completion by 21%. Shopify's native one-page checkout is already optimised.",
    highlight:"+21% Completion", meta:"Single page wins",
    sort_impact:89, sort_diff:2, sort_id:8
  },
  {
    id:9, cat:"cart",
    tag:"Cart", tagClass:"tag-cart",
    title:"Add Product Recommendations in Cart ('You May Also Like')",
    desc:"Showing 3 relevant upsell products in the cart sidebar increases AOV by 18% without reducing conversion rate. Use purchase history and category affinity to pick truly relevant recommendations — not random bestsellers.",
    highlight:"+18% AOV", meta:"Relevant upsells only",
    sort_impact:80, sort_diff:2, sort_id:9
  },
];

const checklistData = [
  {
    title: "🏠 Homepage", items: [
      "Clear value proposition visible above the fold",
      "Primary CTA button in hero section",
      "Featured categories or bestsellers visible",
      "Trust badges or media mentions displayed",
      "Page speed under 3 seconds on mobile"
    ]
  },
  {
    title: "📦 Product Page", items: [
      "Star ratings displayed below product title",
      "High-quality images with zoom and multiple angles",
      "Product description is 300+ words",
      "Add-to-cart button is above the fold",
      "Stock urgency shown when genuinely low"
    ]
  },
  {
    title: "🛒 Cart Page", items: [
      "Free shipping progress bar shown",
      "Product thumbnails visible in cart",
      "Easy quantity adjustment and removal",
      "Relevant upsell recommendations shown",
      "Estimated delivery date displayed"
    ]
  },
  {
    title: "💳 Checkout", items: [
      "Guest checkout enabled (no forced login)",
      "Single-page or minimal step checkout",
      "Multiple payment methods available",
      "Order summary always visible",
      "Security badges visible near payment fields"
    ]
  },
  {
    title: "🛡️ Trust & Social Proof", items: [
      "Customer reviews on every product page",
      "Return policy clearly stated",
      "Contact info / live chat visible",
      "Real customer photos in reviews",
      "Third-party trust seal (Norton, McAfee)"
    ]
  },
  {
    title: "📱 Mobile Experience", items: [
      "Thumb-friendly ATC button (44px+ height)",
      "Text is readable without zooming (16px+)",
      "No horizontal scroll on any page",
      "Mobile checkout autofills address",
      "Images load in WebP format"
    ]
  },
];

const tools = [
  {
    icon:"🔥", name:"Hotjar",
    badge:"Best for Heatmaps", badgeClass:"pb-coral",
    desc:"The industry standard for understanding what users do on your site. Heatmaps, session recordings, and on-site surveys reveal exactly where visitors drop off and why they don't convert.",
    free:"Free Plan", startPrice:"$32/mo", bestFor:"All Store Sizes"
  },
  {
    icon:"🧪", name:"Google Optimize (VWO)",
    badge:"A/B Testing", badgeClass:"pb-green",
    desc:"Run A/B tests on headlines, CTAs, images, and layouts. VWO is the best paid option for e-commerce with built-in revenue attribution. Start with your product page ATC button for fastest wins.",
    free:"Free Trial", startPrice:"$199/mo", bestFor:"Testing & Optimization"
  },
  {
    icon:"📊", name:"Google Analytics 4",
    badge:"Free & Essential", badgeClass:"pb-amber",
    desc:"Track your real CVR by page, traffic source, device, and audience segment. Set up Enhanced E-commerce to see exactly where users drop out of your purchase funnel — this is the data foundation for all CRO.",
    free:"100% Free", startPrice:"Free", bestFor:"All Stores"
  },
  {
    icon:"💬", name:"Gorgias / Tidio",
    badge:"Live Chat CRO", badgeClass:"pb-purple",
    desc:"Live chat increases conversion rate by 12% on average. Place proactively on product pages and checkout. Customers with unanswered questions leave — chat captures them at the exact moment of doubt.",
    free:"Free Trial", startPrice:"$10/mo", bestFor:"$500K+ Revenue"
  },
];

const tips = [
  { num:"01", ico:"⚡", title:"Load Your Store in Under 3 Seconds",
    body:"Every 1-second delay in page load reduces conversions by 7%. Run your store through Google PageSpeed Insights and fix the top 3 issues first. Compress images to WebP, defer non-critical JavaScript, and use a CDN.",
    win:"Every 1s = +7% CVR" },
  { num:"02", ico:"📸", title:"Use Lifestyle Photos, Not Just Product Shots",
    body:"Customers can't touch your product. Lifestyle images showing the product in context — being worn, used, or displayed — increase conversion by 25% vs plain white background images. Show the transformation, not just the item.",
    win:"+25% Conversion Rate" },
  { num:"03", ico:"💚", title:"Make Your Return Policy a Selling Point",
    body:"'Free 30-day returns' placed next to the ATC button reduces purchase anxiety and increases conversion by 17%. Most shoppers read the return policy before buying — make yours obvious and generous.",
    win:"+17% Conversion Rate" },
  { num:"04", ico:"📱", title:"Design Mobile-First, Desktop Second",
    body:"60–70% of e-commerce traffic is mobile but desktop converts at 2x the rate — because most stores are still desktop-optimised. Fixing your mobile experience is the single biggest CVR opportunity for most brands.",
    win:"+40% Mobile CVR" },
  { num:"05", ico:"🎯", title:"Put Your Best Review on the Product Page Hero",
    body:"Don't hide all reviews at the bottom of the page. Pull your single most powerful customer quote and place it directly under the product description. One great quote above the fold is worth more than 50 reviews below it.",
    win:"+14% Page CVR" },
  { num:"06", ico:"🔴", title:"Make Your CTA Button Red or High-Contrast",
    body:"Your add-to-cart button must stand out visually from everything else on the page. High-contrast buttons (red, orange, or green against a light background) outperform muted colours by up to 34% in A/B tests.",
    win:"+34% ATC Click Rate" },
];

// ============================
// STATE
// ============================
let activeCat = "all";
let checkedItems = {};
const TOTAL_ITEMS = checklistData.reduce((acc, g) => acc + g.items.length, 0);

// ============================
// RENDER STRATEGIES
// ============================
function renderStrategies() {
  const grid  = document.getElementById("postsGrid");
  const empty = document.getElementById("emptyState");
  let list = activeCat === "all"
    ? [...strategies]
    : strategies.filter(s => s.cat === activeCat);
  list.sort((a, b) => b.sort_impact - a.sort_impact);

  if (!list.length) {
    grid.innerHTML = "";
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";
  grid.innerHTML = list.map(s => `
    <article class="post-card" tabindex="0">
      <span class="post-tag ${s.tagClass}">${s.tag}</span>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <div class="post-meta">
        <span class="post-highlight">${s.highlight}</span>
        <span>${s.meta}</span>
      </div>
    </article>
  `).join("");
  animateIn(".post-card");
}

// ============================
// RENDER CHECKLIST
// ============================
function renderChecklist() {
  const grid = document.getElementById("checklistGrid");
  grid.innerHTML = checklistData.map((group, gi) => `
    <div class="cl-group">
      <div class="cl-group-title">${group.title}</div>
      ${group.items.map((item, ii) => {
        const key = `${gi}-${ii}`;
        return `
          <div class="cl-item${checkedItems[key] ? ' checked' : ''}"
               onclick="toggleCheck('${key}', this)">
            <div class="cl-box"></div>
            <div class="cl-text">${item}</div>
          </div>`;
      }).join("")}
    </div>
  `).join("");
}

function toggleCheck(key, el) {
  checkedItems[key] = !checkedItems[key];
  el.classList.toggle("checked");
  updateProgress();
}

function updateProgress() {
  const done = Object.values(checkedItems).filter(Boolean).length;
  document.getElementById("cpCount").textContent = `${done} / ${TOTAL_ITEMS}`;
  document.getElementById("cpFill").style.width = `${(done / TOTAL_ITEMS) * 100}%`;
}

// ============================
// RENDER TOOLS
// ============================
function renderTools() {
  document.getElementById("platGrid").innerHTML = tools.map(t => `
    <div class="plat-card">
      <div class="plat-icon">${t.icon}</div>
      <div>
        <h3>${t.name}</h3>
        <span class="plat-badge ${t.badgeClass}">${t.badge}</span>
      </div>
      <p>${t.desc}</p>
      <div class="plat-stats">
        <div class="ps"><div class="ps-v">${t.free}</div><div class="ps-l">Free Option</div></div>
        <div class="ps"><div class="ps-v">${t.startPrice}</div><div class="ps-l">Starts At</div></div>
        <div class="ps"><div class="ps-v" style="font-size:.76rem">${t.bestFor}</div><div class="ps-l">Best For</div></div>
      </div>
    </div>
  `).join("");
  animateIn(".plat-card");
}

// ============================
// RENDER TIPS
// ============================
function renderTips() {
  document.getElementById("tipsGrid").innerHTML = tips.map(t => `
    <div class="tip-card">
      <div class="tip-num" aria-hidden="true">${t.num}</div>
      <div class="tip-ico">${t.ico}</div>
      <h3>${t.title}</h3>
      <p>${t.body}</p>
      <span class="tip-win">${t.win}</span>
    </div>
  `).join("");
  animateIn(".tip-card");
}

// ============================
// SCROLL REVEAL
// ============================
function animateIn(selector) {
  const cards = document.querySelectorAll(selector);
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = "1";
        e.target.style.transform = "translateY(0)";
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.07 });
  cards.forEach((c, i) => {
    c.style.opacity = "0";
    c.style.transform = "translateY(16px)";
    c.style.transition =
      `opacity 0.35s ease ${i*50}ms, transform 0.35s ease ${i*50}ms`;
    io.observe(c);
  });
}

// ============================
// GAUGE ANIMATION
// ============================
function animateGauge() {
  const fill = document.querySelector(".gauge-fill");
  const val  = document.getElementById("gaugeVal");
  if (!fill) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        fill.classList.add("animated");
        let count = 1.0;
        const target = 1.8;
        const step = () => {
          count = Math.min(count + 0.05, target);
          val.textContent = count.toFixed(1) + "%";
          if (count < target) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  io.observe(fill);
}

// ============================
// FILTERS
// ============================
function initFilters() {
  document.querySelectorAll(".filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach(c => {
        c.classList.remove("is-active");
        c.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");
      activeCat = chip.dataset.cat;
      renderStrategies();
    });
  });
}

// ============================
// MOBILE NAV
// ============================
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav    = document.getElementById("mainNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

// ============================
// NEWSLETTER FORM
// ============================
function initNewsletter() {
  const form   = document.getElementById("newsletterForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name  = document.getElementById("nameInput").value.trim();
    const email = document.getElementById("emailInput").value.trim();
    if (!name) {
      status.textContent = "Please enter your first name.";
      status.className = "form-status error"; return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = "Please enter a valid email address.";
      status.className = "form-status error"; return;
    }
    const btn = form.querySelector("button[type='submit']");
    btn.disabled = true; btn.textContent = "Sending…"; status.textContent = "";
    setTimeout(() => {
      status.textContent = "✓ CRO Kit sent! Check your inbox now.";
      status.className = "form-status success";
      btn.textContent = "Sent ✓"; form.reset();
    }, 1200);
  });
}

// ============================
// HEADER SHADOW
// ============================
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    header.style.boxShadow = window.scrollY > 8
      ? "0 2px 16px -4px rgba(29,107,72,.12)"
      : "none";
  }, { passive: true });
}

// ============================
// INIT
// ============================
document.addEventListener("DOMContentLoaded", () => {
  renderStrategies();
  renderChecklist();
  renderTools();
  renderTips();
  initFilters();
  initMobileNav();
  initNewsletter();
  initHeaderScroll();
  animateGauge();
});
