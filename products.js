const ORDER_LINK = "https://wa.me/";

async function loadProducts() {
  const container = document.getElementById("products");
  const empty = document.getElementById("empty");

  document.getElementById("year").textContent = new Date().getFullYear();

  try {
    const response = await fetch("products.json", { cache: "no-store" });

    if (!response.ok) throw new Error("Could not load products");

    const products = await response.json();

    if (!Array.isArray(products) || products.length === 0) {
      empty.hidden = false;
      return;
    }

    container.innerHTML = products.map(p => {
      const inStock = p.stock === true;
      const available = inStock;

      const image = p.image
        ? `<img class="product-image" src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name || "Product")}">`
        : "";

      const orderUrl = p.orderLink || ORDER_LINK;

      return `
        <article class="product-card">
          ${image}
          <span class="product-category">${escapeHTML(p.category || "Product")}</span>
          <h2>${escapeHTML(p.name || "Untitled product")}</h2>
          <p class="description">${escapeHTML(p.description || "")}</p>

          <div class="price-row">
            <p class="price">${escapeHTML(p.price || "Contact for price")}</p>
            ${p.category === "Rockstar Games"
              ? '<img class="rockstar-logo" src="images/rockstar-logo.png" alt="Rockstar Games">'
              : ""}
          </div>

          <span class="status ${inStock ? "in" : "out"}">
            ${inStock ? "In Stock" : "Out of Stock"}
          </span>

          <a class="order ${available ? "" : "disabled"}"
             href="${available ? escapeHTML(orderUrl) : "#"}"
             target="_blank"
             rel="noopener">
            ${available ? "ORDER / ENQUIRE" : "CURRENTLY UNAVAILABLE"}
          </a>
        </article>
      `;
    }).join("");

  } catch (error) {
    console.error("Product loading error:", error);
    empty.hidden = false;
    empty.textContent = "Products could not be loaded. Please check products.json.";
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

loadProducts();
