# Elandin

A responsive home and kitchen storefront. The logo, theme, page copy, collection categories, sample products, photos, prices, and variants are configured in one file: `store-config.js`.

## Change the brand

In `store-config.js`, edit the `brand` object:

- `logo`: set this to a logo image path or URL. Leave it as an empty string to show the text wordmark.
- `colors`: change the site's palette.
- The announcement, hero, introduction, category heading, story, values, collection, newsletter, and footer copy can all be edited there.
- `heroImage` and `storyImage` control the large editorial photos; the color fields set the full site palette.
- `values` controls the three editorial story cards shown below the collection.

For a local logo, add the image to the project (for example, `assets/elandin-logo.svg`) and set `logo: "assets/elandin-logo.svg"`.

## Change products

Each item in `products` in `store-config.js` has:

- `id`: unique stable identifier.
- `name`, `detail`, `description`, `material`, and `dimensions`.
- `category`: must match a category ID in the `categories` list.
- `price`: sample price in the configured currency.
- `photos`: one or more `{ src, alt }` entries. The first photo is used on collection cards; all photos appear in the quick view.
- `variants`: option records with an ID, display label, price, and sample stock count.
- `tag`: optional product badge.

Add or remove product records and the collection filters, category tiles, and cards update automatically. Each category has a `label`, `title`, `copy`, `image`, and `imageAlt`. Product options are selected in the quick view; the cart keeps separate lines for each selected option. Change `brand.currency` and `brand.locale` if you want another currency format.

## Preview behavior and launch connections

The current catalogue is mock content. Product names, photos, descriptions, stock, and prices must be replaced with Elandin's real details before taking orders.

The cart and favourites save only in the visitor's current browser. There is no shared inventory, admin panel, checkout, payment processing, order storage, or connected mailing list in this static preview. The checkout button is disabled until a commerce integration is built. `setup.checkoutConnected` and `setup.newsletterConnected` are status flags for the interface; setting them to `true` does not create those integrations.

A production shop needs a commerce service for catalog management, stock, customer orders, payment methods, tax and delivery rules. Add the final shipping, returns, privacy, and terms pages before opening checkout.

## Run and host

Open `index.html` locally, or serve this folder with any static file server. On Netlify, use the project root as the publish directory; no build command is needed for this plain HTML/CSS/JavaScript preview.

