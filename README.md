# Eden Park Gardens

A responsive concept website for Eden Park Gardens in Gikambura, Kikuyu. It is a frontend-only demonstration; forms do not contact the business or create bookings.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Deploy on Render

In Render, create a new Blueprint and connect `coll-ins/Eden-Park-Gardens`. `render.yaml` configures a static site, builds with `npm run build`, publishes `dist`, and rewrites client-side routes so paths such as `/events` work when opened directly. After the first deployment, pushes to `main` can trigger automatic deploys.

## Demo details to confirm

- `public/images/eden-park/` contains photos from Eden Park Gardens' official Instagram posts, used with permission. The footer links each source post. Photo paths and alt text are centralized in `src/data/site.ts`; accommodation imagery shows the gardens because no room interiors were present in the linked public galleries.
- Confirm the phone/WhatsApp number sourced from Eden Park Gardens' official Facebook profile, email and social links before publishing.
- Confirm menu and kids activity prices, weekend hours, activity availability, cottage details and event services with management.
- The map uses a place-name search, not a fabricated pin or coordinates.
- Forms only validate locally and display a demonstration confirmation. No data is sent or stored.

## Stack

React, TypeScript, Vite, Tailwind CSS, React Router, Motion and Lucide.
