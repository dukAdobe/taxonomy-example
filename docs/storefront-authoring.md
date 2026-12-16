# FIELDWORK Storefront Authoring

## Scope and Acceptance Criteria

- A static, responsive electronics and accessories catalog, not a transactional store.
- Home, catalog, category, product detail, about, and shipping pages use DA content.
- Header and footer link to the paths below; those links become available after authoring and previewing the documents.
- Images and content are authorable; omitted optional cells do not break blocks.
- Desktop, tablet, and mobile layouts have no horizontal overflow.
- Each public page has one H1, a unique title, and a unique description.
- No automatic tag assignment or filtering: taxonomy can be added later in page metadata.
- Existing authored content is preserved. Only the recognizable AEM starter homepage gets demo content until replaced in DA.
- Validate with lint, browser screenshots, missing-cell checks, and mobile navigation.

## Documents to Create in DA

Use the existing `dukAdobe/taxonomy-example` content source. Paths are lowercase with hyphens. Preview each document after authoring. Publish separately when ready.

| Path | Title metadata | Description metadata |
| --- | --- | --- |
| `/index` | Electronics & Everyday Essentials \| FIELDWORK | Explore thoughtfully selected electronics, accessories, and equipment at FIELDWORK. Find everyday essentials for work and life. |
| `/products` | Shop All Products \| FIELDWORK | Browse FIELDWORK electronics, accessories, and industrial equipment. Explore useful essentials for work and everyday life. |
| `/products/electronics` | Electronics \| FIELDWORK | Discover FIELDWORK electronics, from wireless headphones and speakers to compact digital cameras for everyday creativity. |
| `/products/accessories` | Accessories \| FIELDWORK | Explore FIELDWORK accessories and everyday watches. Find considered details that complement your daily routine. |
| `/products/industrial-equipment` | Industrial Equipment \| FIELDWORK | Browse FIELDWORK industrial equipment and practical tools. Find product details and specifications for your workspace. |
| `/products/studio-wireless-headphones` | Studio Wireless Headphones \| FIELDWORK | Discover Studio Wireless Headphones at FIELDWORK. Explore the product gallery, specifications, and wireless listening features. |
| `/products/compact-digital-camera` | Compact Digital Camera \| FIELDWORK | Discover the Compact Digital Camera at FIELDWORK. View product images, features, and specifications before choosing your camera. |
| `/products/portable-bluetooth-speaker` | Portable Bluetooth Speaker \| FIELDWORK | Explore the Portable Bluetooth Speaker at FIELDWORK. View product images and wireless audio specifications. |
| `/products/everyday-watch` | Everyday Watch \| FIELDWORK | Discover the Everyday Watch at FIELDWORK. Explore its minimal design, product images, and materials. |
| `/about` | About Us \| FIELDWORK | Meet FIELDWORK, a curated destination for electronics, accessories, and equipment chosen for everyday work and life. |
| `/shipping-returns` | Shipping & Returns \| FIELDWORK | Read the FIELDWORK shipping and returns overview and learn how to contact our team with product and availability questions. |

Titles use `Page or Product Name | FIELDWORK`, naturally phrased and generally around 50-60 characters or fewer. Descriptions should be unique, accurate, and generally 140-160 characters, without keyword stuffing. These are guidelines, not hard search-engine limits. The visible H1 does not need the brand suffix. Do not include prices in titles because prices change.

At the bottom of **every page**, insert a two-column table headed **Metadata** (merge its header cells):

| Metadata | |
| --- | --- |
| Title | Copy the title above |
| Description | Copy the description above |

DA/EDS turns these values into the document title and description meta tag. The JavaScript does not replace metadata on your authored pages.

## Navigation: `/nav`

Use default content, not a Header table. Create three sections separated by horizontal rules:

1. A link labeled **FIELDWORK** pointing to `/`.
2. A bulleted list: **All products** (`/products`), **Electronics** (`/products/electronics`), **Accessories** (`/products/accessories`), **Equipment** (`/products/industrial-equipment`).
3. A link labeled **Our story** pointing to `/about`.

The starter navigation is replaced by these defaults until your FIELDWORK navigation is authored. A non-starter custom navigation is preserved. Optional nested lists become dropdowns. Use short labels and normal links, not bold button formatting.

## Footer: `/footer`

Use three sections separated by horizontal rules:

1. H2 **FIELDWORK**, then a paragraph: "Considered essentials for work and everyday life."
2. H3 **Explore**, then a bulleted list linking to all products and the three categories.
3. H3 **Information**, then a bulleted list linking to `/about`, `/shipping-returns`, and your real contact email.

The footer also shows a copyright line. Replace the demo contact address before publishing. Do not promise shipping, returns, warranties, or stock levels you have not confirmed.

## Block Tables

For each block, insert a table and merge the entire first row; enter the block name there. The tables below describe **body rows**, not a row of column labels. Use real images inserted in DA, not image URLs written as text. Give product images meaningful alt text. Each row has at most two cells.

### Hero

| Hero | |
| --- | --- |
| Full-width workspace/lifestyle image | |
| Eyebrow paragraph; H1 FIELDWORK; short supporting paragraph; bold link to `/products` | |

One image row and one text row (one cell each is fine). The image becomes a full-width background. Keep supporting copy short. Other pages should use an ordinary H1 rather than another home-scale hero.

### Category Cards

| Category Cards | |
| --- | --- |
| Category image | H3 linked to `/products/electronics`; short description |
| Category image | H3 linked to `/products/accessories`; short description |
| Category image | H3 linked to `/products/industrial-equipment`; short description |

One category per row. Do not add an extra column-header row.

### Product Grid

| Product Grid | |
| --- | --- |
| Product image | Category paragraph; H3 with linked product name; bold price paragraph, such as **$249.00 USD** |
| Product image | Category paragraph; H3 with linked product name; bold price paragraph |

Use on home, `/products`, category pages, and related-product sections. It is a manually curated collection, not a fetched catalog. The price is authored text; nothing invents or calculates it. Missing images or prices remain optional. An empty collection shows a neutral empty state. Linking the H3 gives the image the same destination.

### Product Detail

| Product Detail | |
| --- | --- |
| One or more product images, each in its own paragraph | Category paragraph; H1 product name; bold price paragraph; description; color/material information; availability paragraph; optional bold CTA link |

Exactly one main product row. Multiple images create a keyboard-accessible thumbnail gallery. The CTA should navigate somewhere real, such as the accessories category or your contact email. There is deliberately no fake Add to Cart button. Include "Catalog only. Online ordering is unavailable." while this is a static demo.

### Product Specs

| Product Specs | |
| --- | --- |
| Design | Over-ear, padded headband |
| Connectivity | Wireless Bluetooth |
| Finish | Midnight black |

One specification per row. Put an ordinary H2 **Specifications** before the block. Missing labels/values are skipped. Specifications must describe your actual product, not unverified sample claims.

## Page Recipes

- **Home:** Hero; section break; eyebrow + H2 + Category Cards; section break; H2 + Product Grid + bold "View all products" link; section break; H2 + purpose paragraph + link to `/about`.
- **Breadcrumbs:** added automatically on every inner page from its URL path (Home / Products / H1 text). Do not author them. They are skipped on the home page and on pages with a Hero.
- **All products/category:** H1; short intro; Product Grid with the relevant rows; Metadata.
- **PDP:** Product Detail; section break; H2 + description + Product Specs; section break; H2 **You might also like** + Product Grid containing other products; Metadata.
- **About:** H1; story paragraphs; optional Columns image/text block; link to `/products`; Metadata.
- **Shipping & returns:** H1; actual availability and policy paragraphs with H2 headings; real contact link; Metadata.

To tint a section, add a two-column **Section Metadata** table with `style | light`. Existing Cards and Columns blocks remain available.

## Taxonomy Later

Keep your dimensions independent, matching your screenshot: Products (Electronics, Accessories, Industrial Equipment), Industries (Healthcare, Manufacturing, Retail), Content Type (Articles, Case Studies, Product Pages), Region (Asia, Europe, North America).

Once your tagging convention is agreed, add a `Tags` row to Metadata using consistent canonical identifiers, for example `products/electronics, content-type/product-pages, region/europe`. This is a suggested convention, not a connection to an AEM taxonomy service. These blocks do not consume tags yet. Category links are navigation, not automatic tagging. Leave Industries and Region unset unless genuinely applicable to a page. A future index/filter feature should use the same identifiers.

## Local Preview

Visit `/storefront-preview.html` for home, catalog, PDP, about, and policy examples without modifying DA. The starter homepage at `/` also displays the sample home until you author a replacement. Sample images use Unsplash; replace them with owned/licensed product images in DA. Demo products and prices are illustrative, and external image delivery requires network access.

Create and preview `/nav`, `/footer`, and `/index` first, then categories and products. Until those pages exist, navigation to future product paths will return 404. Local preview fixtures are not published content. No DA documents have been uploaded by this implementation.