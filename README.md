# DemandFluence Website

A responsive marketing website for DemandFluence, a B2B lead generation and demand generation company. The site introduces the company's services, approach, client feedback, blog content, and contact options..
## Features


- Responsive homepage with service, company, testimonial, blog, and FAQ sections
- Navigation menus for services, industries, resources, and company information
- Client logo slider and service/strategy cards
- Interactive FAQ accordion
- Contact buttons that open the enquiry modal
- Enquiry form UI with name, phone, business email, website, and target-region fields
- Shared navigation, footer, and enquiry widget across the site
- SEO title and description metadata

> **Enquiry form note:** The form currently displays a confirmation in the browser but does not send submissions to a server. Connect an API or form service before using it to collect real enquiries.

## Tech stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Lucide React icons.

## Requirements

- Node.js compatible with the installed Next.js version.
- npm

## Run locally

Clone the repository, then from the project directory install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |

To check a production build:

```bash
npm run lint
npm run build
npm run start
```

## Project structure

```text
src/
├── app/
│   ├── globals.css      # Global styles and Tailwind CSS import
│   ├── layout.tsx       # Shared page layout, metadata, navbar, footer, enquiry widget
│   └── page.tsx         # Homepage sections
├── components/          # Reusable navigation, content, and interaction components
└── data/
    └── homeData.ts      # Navigation, services, testimonials, blog, and FAQ content
```

Update the homepage content in `src/data/homeData.ts`. Edit the homepage layout in `src/app/page.tsx`, shared components in `src/components/`, and global styling in `src/app/globals.css`.

## Deployment

The project can be deployed to [Vercel](https://vercel.com/): import the GitHub repository, allow Vercel to detect Next.js, and deploy. No environment variables are currently defined in the project.
