# BIG FARMER USA

### A farm-to-market concept built around a better buyer journey.

<p align="center">
  <a href="https://bigfarmerusa.netlify.app"><strong>OPEN THE LIVE DEMO →</strong></a>
  &nbsp; · &nbsp;
  <a href="https://bigfarmerusa.netlify.app/farm-inputs.html">Explore the farm-inputs guide</a>
</p>

<p align="center">
  <img src="homepage.png" alt="Big Farmer USA homepage featuring a refined farm-to-market concept" width="100%">
</p>

Big Farmer USA is a responsive portfolio concept for a wholesale farm-sourcing business. The experience takes a visitor from the farm story to crop discovery, sample pricing, a guided cart, and a buyer inquiry—designed to make the next step clear.

## Explore the experience

| Discover the catalog | Try the buyer flow |
|---|---|
| Search and browse 1,060 illustrative listings across 212 crop names and five sample pack sizes. Compare sample regular and sale prices. | Add sample products, adjust quantities, review the cart, and see how a simulated return-buyer coupon is presented. |
| ![Product catalog with sample pack prices](product-catalog.png) | ![Illustrative checkout flow with sample totals](demo-checkout.png) |

## What I built

- **A buyer-focused path:** Clear navigation from farm storytelling to catalog, cart, and inquiry.
- **Product discovery:** Search, category filters, price sorting, nutrition context, and common kitchen uses.
- **Interactive demo cart:** Pack quantities, sample totals, simulated coupon logic, and assistant-led product lookup.
- **A guided site assistant:** Finds sample products and prices, suggests larger pack sizes, manages the demo cart, and links visitors to relevant sections.
- **Farm story and resources:** Responsive field, machinery, harvest, and team galleries; accessible image viewer; and a practical farm-inputs guide.
- **Responsive interface:** Layouts adapt across desktop and mobile screens.

## Build

**HTML · CSS · JavaScript · Supabase Edge Functions · Netlify**

Product concept, requirements, content direction, and iterative review by **Iyanu David Adebowale**, implemented with AI coding assistance.

## Run the site

The static website source is included in this repository. From the project folder, start a local HTTP server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. No build step is required.

The inquiry forms need a separately configured Supabase Edge Function. Copy `public-config.example.js` to `public-config.js` and enter the function URL and **public/publishable** key for your own project. Never put a Supabase service-role key or other server secret in a browser file. Without configuration, the catalog and demo cart still work; lead submission remains unavailable.

## Demo scope

This project is a **portfolio concept, not a live marketplace**. Product names, pack sizes, prices, discounts, and coupons are illustrative; inventory, farm origins, certifications, delivery, and supply are not verified. Farm and worker photos are illustrative and do not establish an affiliation with Big Farmer USA.

The cart and checkout do not place orders or accept payment. Coupons are simulated, stored in the visitor’s browser, and have no cash value. The assistant is scripted—not live AI—and cannot check stock. There are no active affiliate links or paid product placements.
