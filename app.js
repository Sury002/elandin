(() => {
  "use strict";

  const config = window.ELANDIN_CONFIG;
  if (!config) {
    document.body.innerHTML = "<main class='config-error'>Elandin setup file is missing. Please restore store-config.js.</main>";
    return;
  }

  const { brand } = config;
  const products = config.products || [];
  const currency = new Intl.NumberFormat(brand.locale || "en-IN", {
    style: "currency",
    currency: brand.currency || "INR",
    maximumFractionDigits: 0
  });
  const money = value => currency.format(value);
  const storageKey = `elandin:${brand.shortName || "store"}`;
  const load = (name, fallback) => {
    try { return JSON.parse(localStorage.getItem(`${storageKey}:${name}`)) ?? fallback; }
    catch { return fallback; }
  };

  let activeFilter = "all";
  let searchTerm = "";
  let favorites = new Set(load("favorites", []));
  let cart = load("cart", {});
  let selectedProductId = null;
  let selectedVariantId = null;
  let activePhotoIndex = 0;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const grid = $("#products");
  const toast = $("#toast");
  const dialog = $("#quick-view");
  const dialogContent = $("#quick-view-content");
  const productFor = id => products.find(product => String(product.id) === String(id));
  const photoFor = (product, index = 0) => product.photos?.[index] || product.photos?.[0] || { src: "", alt: product.name };
  const categoryLabel = id => config.categories.find(category => category.id === id)?.label || id;
  const variantFor = (product, id) => product.variants?.find(variant => String(variant.id) === String(id)) || product.variants?.[0] || { id: "default", label: "Default", price: product.price, stock: product.stock };
  const listingPrice = product => product.variants?.length ? Math.min(...product.variants.map(variant => variant.price ?? product.price)) : product.price;

  function setText(selector, value) {
    if (value != null && $(selector)) $(selector).textContent = value;
  }

  function applyBrand() {
    document.title = `${brand.name} — Considered objects for the home`;
    $('meta[name="description"]')?.setAttribute("content", brand.metaDescription || brand.introCopy || "");
    document.documentElement.style.setProperty("--paper", brand.colors.paper);
    document.documentElement.style.setProperty("--cream", brand.colors.canvas);
    document.documentElement.style.setProperty("--ink", brand.colors.ink);
    document.documentElement.style.setProperty("--muted", brand.colors.muted);
    document.documentElement.style.setProperty("--olive", brand.colors.accent);
    document.documentElement.style.setProperty("--line", brand.colors.line);
    document.documentElement.style.setProperty("--dark", brand.colors.dark);
    document.querySelectorAll(".wordmark").forEach(wordmark => {
      const label = wordmark.getAttribute("aria-label") || `${brand.name} home`;
      wordmark.setAttribute("aria-label", label);
      if (brand.logo) {
        wordmark.innerHTML = `<img class="brand-logo" src="${brand.logo}" alt="${brand.name}">`;
      } else {
        wordmark.innerHTML = `<span class="wordmark-name">${brand.shortName}</span><span class="wordmark-mark">®</span><small>${brand.descriptor}</small>`;
      }
    });
    setText(".announcement span", brand.announcement);
    setText(".hero-copy .eyebrow", brand.heroEyebrow);
    $(".hero-copy h1").innerHTML = brand.heroTitle;
    setText(".hero-copy > p:not(.eyebrow)", brand.heroCopy);
    $(".hero-image").src = brand.heroImage;
    $(".hero-image").alt = brand.heroImageAlt || "";
    setText(".hero-caption span:first-child", brand.heroCaptionLeft);
    setText(".hero-caption span:last-child", brand.heroCaptionRight);
    setText(".intro .eyebrow", brand.introEyebrow);
    $(".intro h2").innerHTML = brand.introTitle;
    setText(".intro-copy", brand.introCopy);
    setText(".category-heading .eyebrow", brand.categoryEyebrow);
    setText(".category-heading h2", brand.categoryTitle);
    $(".editorial-image img").src = brand.storyImage;
    $(".editorial-image img").alt = brand.storyImageAlt || "";
    setText(".editorial-copy .eyebrow", brand.storyEyebrow);
    $(".editorial-copy h2").innerHTML = brand.storyTitle;
    setText(".editorial-copy > p:not(.eyebrow)", brand.storyCopy);
    setText(".shop-section .section-heading .eyebrow", brand.collectionEyebrow);
    setText(".shop-section .section-heading h2", brand.collectionTitle);
    setText(".preview-notice", brand.previewNotice);
    setText(".values-heading .eyebrow", brand.valuesEyebrow);
    $(".values-heading h2").innerHTML = brand.valuesTitle;
    setText(".newsletter .eyebrow", brand.newsletterEyebrow);
    $(".newsletter h2").innerHTML = brand.newsletterHeading;
    setText(".newsletter-copy > p", brand.newsletterCopy);
    setText(".footer-description", brand.footerTagline);
    setText(".footer-bottom .copyright-name", brand.name);
    $("#year").textContent = new Date().getFullYear();
    const setup = config.setup || {};
    $("#checkout").disabled = !setup.checkoutConnected;
    $(".checkout-note").textContent = setup.checkoutConnected ? "Secure checkout" : "Checkout is disabled until a store and payment method are connected.";
    $(".newsletter-note").textContent = setup.newsletterConnected ? "You can unsubscribe at any time." : "Email signup is a preview and is not connected to a mailing list.";
    $(".contact-note").textContent = brand.contactText || "Contact information will be added before launch.";
  }

  function getProducts() {
    const query = searchTerm.trim().toLocaleLowerCase();
    const list = products.filter(product => {
      const byCategory = activeFilter === "all" || product.category === activeFilter;
      const searchable = [
        product.name, product.detail, product.description, product.material,
        product.category, ...(product.variants || []).map(variant => variant.label)
      ].join(" ").toLocaleLowerCase();
      return byCategory && (!query || searchable.includes(query));
    });
    const sort = $("#sort").value;
    if (sort === "low") list.sort((a,b) => listingPrice(a) - listingPrice(b));
    if (sort === "high") list.sort((a,b) => listingPrice(b) - listingPrice(a));
    if (sort === "az") list.sort((a,b) => a.name.localeCompare(b.name));
    return list;
  }

  function renderFilters() {
    const categories = [{ id: "all", label: "Everything" }, ...(config.categories || [])];
    $("#filters").innerHTML = categories.map(category => {
      const count = category.id === "all" ? products.length : products.filter(product => product.category === category.id).length;
      return `<button class="filter ${activeFilter === category.id ? "active" : ""}" data-filter="${category.id}" aria-pressed="${activeFilter === category.id}">${category.label}<span>${String(count).padStart(2,"0")}</span></button>`;
    }).join("");
  }

  function renderCategoryCards() {
    $("#category-cards").innerHTML = (config.categories || []).map((category,index) => `
      <button class="category-card category-card-${index + 1}" data-category="${category.id}" aria-label="Shop ${category.label}">
        <span class="category-photo"><img src="${category.image}" alt="${category.imageAlt || category.label}" loading="lazy"></span>
        <span class="category-card-copy"><span class="category-card-title">${category.title || category.label}</span><span class="category-card-description">${category.copy || "A considered edit for your home."}</span><span class="category-card-link">Explore ${category.label} <b>↗</b></span></span>
      </button>`).join("");
  }

  function renderValues() {
    $("#values-grid").innerHTML = (brand.values || []).map(value => `
      <article class="value-card"><span class="value-number">${value.number}</span><h3>${value.title}</h3><p>${value.copy}</p></article>`).join("");
  }

  function renderProducts() {
    const shown = getProducts();
    setText("#result-count", `${String(shown.length).padStart(2,"0")} ${shown.length === 1 ? "object" : "objects"}${searchTerm ? ` · Results for “${searchTerm}”` : ""}`);
    $("#clear-search").hidden = !searchTerm;
    grid.innerHTML = shown.length ? shown.map(product => {
      const photo = photoFor(product);
      const saved = favorites.has(String(product.id));
      const hasVariants = (product.variants || []).length > 1;
      return `<article class="product-card">
        <div class="product-image-wrap">
          ${product.tag ? `<span class="product-badge">${product.tag}</span>` : ""}
          <button class="favorite-button ${saved ? "is-favorite" : ""}" data-favorite="${product.id}" aria-label="${saved ? "Remove" : "Add"} ${product.name} ${saved ? "from" : "to"} favourites" aria-pressed="${saved}"><svg viewBox="0 0 24 24"><path d="M20.8 8.7c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11a4.7 4.7 0 0 1 8.8-2.6 4.7 4.7 0 0 1 8.8 2.6Z"/></svg></button>
          <button class="product-quick" data-quick="${product.id}" aria-label="View ${product.name} details"><img class="product-image" src="${photo.src}" alt="${photo.alt || product.name}" loading="lazy"><span>Discover piece <b>↗</b></span></button>
          <button class="add-button" data-add="${product.id}" aria-label="${hasVariants ? "Choose options for" : "Add"} ${product.name}">${hasVariants ? "↗" : "+"}</button>
        </div>
        <div class="product-info"><button class="product-title" data-quick="${product.id}">${product.name}</button><span class="product-price">${product.variants?.length > 1 ? "From " : ""}${money(listingPrice(product))}</span></div>
        <div class="product-detail">${product.detail}</div>
      </article>`;
    }).join("") : '<p class="no-results">No objects found in this edit. Try another search or category.</p>';
  }

  function itemCount() {
    return Object.values(cart).reduce((sum, line) => sum + Number(line.quantity || 0), 0);
  }

  function saveCart() {
    localStorage.setItem(`${storageKey}:cart`, JSON.stringify(cart));
    renderCart();
  }

  function renderCart() {
    const count = itemCount();
    setText("#cart-count", count);
    setText("#drawer-count", `(${count})`);
    const lines = Object.entries(cart).filter(([,line]) => line.quantity > 0 && productFor(line.productId));
    $("#cart-empty").hidden = lines.length > 0;
    $("#cart-bottom").hidden = lines.length === 0;
    $("#cart-items").innerHTML = lines.map(([key,line]) => {
      const product = productFor(line.productId);
      const variant = variantFor(product, line.variantId);
      const photo = photoFor(product);
      return `<div class="cart-line">
        <img src="${photo.src}" alt="${photo.alt || product.name}">
        <div><div class="cart-line-name">${product.name}</div><div class="cart-line-detail">${variant.label} · ${product.detail}</div>
          <div class="quantity"><button data-qty="${key}" data-delta="-1" aria-label="Remove one ${product.name}">−</button><span>${line.quantity}</span><button data-qty="${key}" data-delta="1" aria-label="Add one ${product.name}">+</button></div>
        </div><span class="cart-line-price">${money((variant.price ?? product.price) * line.quantity)}</span>
      </div>`;
    }).join("");
    const subtotal = lines.reduce((sum,[,line]) => {
      const product = productFor(line.productId), variant = variantFor(product,line.variantId);
      return sum + (variant.price ?? product.price) * line.quantity;
    },0);
    setText("#cart-subtotal", money(subtotal));
    setText("#shipping-progress", lines.length ? "Delivery details will be confirmed at checkout." : "");
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function addToCart(product, variant) {
    const key = `${product.id}::${variant.id}`;
    cart[key] ||= { productId: product.id, variantId: variant.id, quantity: 0 };
    const stock = variant.stock ?? product.stock;
    if (stock != null && cart[key].quantity >= Number(stock)) {
      showToast("That option has no more mock stock available.");
      return;
    }
    cart[key].quantity += 1;
    saveCart();
    showToast(`${product.name} · ${variant.label} added to your bag`);
  }

  function openCart() {
    $("#cart-drawer").classList.add("open");
    $("#cart-backdrop").classList.add("open");
    $("#cart-drawer").setAttribute("aria-hidden","false");
    document.body.classList.add("drawer-open");
    $(".close-cart").focus();
  }
  function closeCart() {
    $("#cart-drawer").classList.remove("open");
    $("#cart-backdrop").classList.remove("open");
    $("#cart-drawer").setAttribute("aria-hidden","true");
    document.body.classList.remove("drawer-open");
  }
  function openSearch() {
    $("#search-panel").classList.add("open");
    $("#search-panel").setAttribute("aria-hidden","false");
    document.body.classList.add("search-open");
    $("#search-input").focus();
  }
  function closeSearch() {
    $("#search-panel").classList.remove("open");
    $("#search-panel").setAttribute("aria-hidden","true");
    document.body.classList.remove("search-open");
  }

  function renderQuickView(product) {
    activePhotoIndex = 0;
    selectedProductId = product.id;
    selectedVariantId = product.variants?.[0]?.id;
    const photos = product.photos || [];
    dialogContent.innerHTML = `<div class="quick-image">
      <img id="quick-main-image" src="${photoFor(product).src}" alt="${photoFor(product).alt || product.name}">
      ${photos.length > 1 ? `<div class="quick-thumbnails">${photos.map((photo,index) => `<button class="quick-thumbnail ${index===0?"active":""}" data-photo="${index}" aria-label="Show product photo ${index+1}"><img src="${photo.src}" alt=""></button>`).join("")}</div>` : ""}
    </div>
    <div class="quick-copy">
      <p class="eyebrow">${categoryLabel(product.category)} · Elandin collection</p><h2>${product.name}</h2><p class="quick-detail">${product.detail}</p>
      <strong class="quick-price" id="quick-price">${money(product.variants?.[0]?.price ?? product.price)}</strong>
      <p class="quick-description">${product.description || ""}</p>
      <dl><div><dt>Material</dt><dd>${product.material || "Details coming soon"}</dd></div><div><dt>Details</dt><dd>${product.dimensions || "Details coming soon"}</dd></div></dl>
      ${product.variants?.length ? `<fieldset class="variant-picker"><legend>Choose an option</legend><div class="variant-options">${product.variants.map((variant,index) => {
        const selected = index === 0;
        const soldOut = Number(variant.stock ?? product.stock ?? 0) < 1;
        return `<button type="button" class="variant-option ${selected?"selected":""}" data-variant="${variant.id}" aria-pressed="${selected}" ${soldOut?"disabled":""}><span>${variant.label}</span><small>${soldOut?"Sold out":money(variant.price ?? product.price)}</small></button>`;
      }).join("")}</div><p class="stock-note" id="stock-note"></p></fieldset>` : ""}
      <button class="button quick-add" id="quick-add" ${product.stock === 0 ? "disabled" : ""}>Add to bag <span>↗</span></button>
      <p class="quick-note">Sample product information · Replace it in store-config.js</p>
    </div>`;
    dialog.showModal();
    updateVariantState();
  }

  function updateVariantState() {
    if (!selectedProductId) return;
    const product = productFor(selectedProductId);
    const variant = variantFor(product,selectedVariantId);
    setText("#quick-price",money(variant.price ?? product.price));
    const note = $("#stock-note");
    if (note) {
      const stockValue = variant.stock ?? product.stock;
      const stock = Number(stockValue ?? 0);
      note.textContent = stockValue == null ? "Availability details coming soon" : stock > 0 ? `Mock stock: ${stock} available` : "Currently unavailable";
    }
    const addButton = $("#quick-add");
    const stockValue = variant.stock ?? product.stock;
    if (addButton) addButton.disabled = stockValue != null && Number(stockValue) < 1;
  }

  $("#filters").addEventListener("click",event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    renderFilters();
    renderProducts();
  });

  $("#category-cards").addEventListener("click",event => {
    const card = event.target.closest("[data-category]");
    if (!card) return;
    activeFilter = card.dataset.category;
    renderFilters();
    renderProducts();
    $("#shop").scrollIntoView({behavior:"smooth"});
  });

  $("#sort").addEventListener("change",renderProducts);
  grid.addEventListener("click",event => {
    const quick = event.target.closest("[data-quick]");
    const add = event.target.closest("[data-add]");
    const favorite = event.target.closest("[data-favorite]");
    if (quick) renderQuickView(productFor(quick.dataset.quick));
    if (add) {
      const product = productFor(add.dataset.add);
      if ((product.variants || []).length > 1) renderQuickView(product);
      else addToCart(product,variantFor(product));
    }
    if (favorite) {
      const id = String(favorite.dataset.favorite);
      favorites.has(id) ? favorites.delete(id) : favorites.add(id);
      localStorage.setItem(`${storageKey}:favorites`,JSON.stringify([...favorites]));
      renderProducts();
      showToast(favorites.has(id) ? "Saved to your favourites" : "Removed from your favourites");
    }
  });

  dialogContent.addEventListener("click",event => {
    const photoButton = event.target.closest("[data-photo]");
    const variantButton = event.target.closest("[data-variant]");
    if (photoButton) {
      activePhotoIndex = Number(photoButton.dataset.photo);
      const product = productFor(selectedProductId), photo = photoFor(product,activePhotoIndex);
      $("#quick-main-image").src = photo.src;
      $("#quick-main-image").alt = photo.alt || product.name;
      $$(".quick-thumbnail").forEach(button => button.classList.toggle("active",button === photoButton));
    }
    if (variantButton) {
      selectedVariantId = variantButton.dataset.variant;
      $$(".variant-option").forEach(button => {
        const selected = button === variantButton;
        button.classList.toggle("selected",selected);
        button.setAttribute("aria-pressed",String(selected));
      });
      updateVariantState();
    }
    if (event.target.closest("#quick-add")) {
      addToCart(productFor(selectedProductId),variantFor(productFor(selectedProductId),selectedVariantId));
      dialog.close();
    }
  });

  $("#cart-items").addEventListener("click",event => {
    const button = event.target.closest("[data-qty]");
    if (!button) return;
    const key = button.dataset.qty;
    cart[key].quantity += Number(button.dataset.delta);
    if (cart[key].quantity <= 0) delete cart[key];
    saveCart();
  });

  $("#open-cart").addEventListener("click",openCart);
  $(".close-cart").addEventListener("click",closeCart);
  $("#cart-backdrop").addEventListener("click",closeCart);
  $(".continue-shopping").addEventListener("click",() => {
    closeCart();
    $("#shop").scrollIntoView({behavior:"smooth"});
  });
  $("#checkout").addEventListener("click",() => {
    if (!config.setup?.checkoutConnected) showToast("Checkout is not connected in this preview.");
  });
  $(".search-toggle").addEventListener("click",openSearch);
  $("#close-search").addEventListener("click",closeSearch);
  $("#search-input").addEventListener("input",event => {
    searchTerm = event.target.value;
    renderProducts();
    if (searchTerm) $("#shop").scrollIntoView({behavior:"smooth",block:"start"});
  });
  $("#clear-search").addEventListener("click",() => {
    searchTerm = "";
    $("#search-input").value = "";
    renderProducts();
  });
  $(".menu-toggle").addEventListener("click",event => {
    const button = event.currentTarget;
    const nav = $(".main-nav");
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open",open);
    button.classList.toggle("is-open",open);
    button.setAttribute("aria-expanded",String(open));
  });
  $$(".main-nav a").forEach(link => link.addEventListener("click",() => {
    $(".main-nav").classList.remove("open");
    $(".menu-toggle").classList.remove("is-open");
    $(".menu-toggle").setAttribute("aria-expanded","false");
  }));
  $("#newsletter-form").addEventListener("submit",event => {
    event.preventDefault();
    showToast(config.setup?.newsletterConnected ? "Thank you for subscribing." : "Email signup is not connected in this preview.");
  });
  $(".quick-close").addEventListener("click",() => dialog.close());
  dialog.addEventListener("click",event => { if (event.target === dialog) dialog.close(); });
  document.addEventListener("keydown",event => {
    if (event.key === "Escape") { closeCart();closeSearch(); }
  });

  applyBrand();
  renderCategoryCards();
  renderValues();
  renderFilters();
  renderProducts();
  renderCart();
})();
