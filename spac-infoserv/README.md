# SPAC INFOSERV - Total IT Solution Provider

A professional, modern website for SPAC INFOSERV, showcasing comprehensive IT solutions including network infrastructure, CCTV surveillance, data security, and IT support services.

## Features

- **Modern Design**: Clean, professional interface with gradient backgrounds and smooth animations
- **Responsive Layout**: Fully responsive design that works seamlessly on all devices
- **Comprehensive Pages**:
  - Home: Hero section, features, services preview, and technology partners
  - About Us: Company information, mission, vision, values, and expertise
  - Services: Detailed service offerings with features and benefits
  - Career: Job openings and application form
  - Contact: Contact information, inquiry form, and office details

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd spac-infoserv
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
spac-infoserv/
├── app/
│   ├── about/          # About Us page
│   ├── services/       # Services page
│   ├── career/         # Career page
│   ├── contact/        # Contact page
│   ├── layout.tsx      # Root layout with navbar and footer
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/
│   ├── Navbar.tsx      # Navigation component
│   └── Footer.tsx      # Footer component
└── public/             # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Colors
The website uses a blue color scheme. To customize:
- Primary: `blue-600` (#3b82f6)
- Secondary: `blue-800` (#1e40af)
- Accent: `blue-900` (#1e3a8a)

### Content
All content is embedded in the page components and can be easily modified:
- Home page: `app/page.tsx`
- About page: `app/about/page.tsx`
- Services: `app/services/page.tsx`
- Career: `app/career/page.tsx`
- Contact: `app/contact/page.tsx`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Deploy with one click

### Other Platforms

Build the project:
```bash
npm run build
```

The output will be in the `.next` folder, ready for deployment.

## Contact Information

- **Phone**: +91 8600020066
- **Email**: Info@spacinfoserv.com
- **Address**: Umang Plaza, Sambhaji Stadium Rd, Sinhasta Nagar, Nashik, Maharashtra 422009
- **GST**: 27AXQPK0569H1Z2

## License

© 2025 SPAC INFOSERV. All Rights Reserved.
