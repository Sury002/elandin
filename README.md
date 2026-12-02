# Common Table

A small, responsive demo storefront for home and kitchen accessories. Built with plain HTML, CSS, and JavaScript, so it can be hosted as a static site on GitHub Pages.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server.

## Demo behavior

- Product category filters and price sorting
- Search, add-to-bag, quantity changes, and a cart saved in browser storage
- Demo checkout and newsletter feedback only; no orders, payments, or email subscriptions are processed

## Publish with GitHub Pages

The included GitHub Actions workflow deploys the site whenever `main` is updated. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.

The custom domain is set to `elandin.in` in `CNAME`. Add the domain in **Settings → Pages → Custom domain** as well; the file alone does not update that setting. At your DNS provider, point the apex (`@`) to GitHub Pages with these A records:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

DNS changes can take up to 24 hours to propagate. After DNS resolves and Pages issues a certificate, enable **Enforce HTTPS** in Pages settings.

No build step is required. For a real store, connect a commerce platform and payment provider before accepting orders.
