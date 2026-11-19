# Glory Speciality Dental Care

A modern, responsive, specialist-led dental healthcare web application built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## 🌟 Overview

Glory Speciality Dental Care is a premium dental center located in Pullanivila, Trivandrum, Kerala. This web application provides comprehensive patient-centered digital dental information, appointment scheduling, treatment guides, before-and-after clinical comparisons, and interactive lead magnets.

### Key Features
- **17 Blueprint Pages & 21 Routes**: Complete clinical website adhering to modern healthcare UX standards.
- **Multidisciplinary Specialist Faculty**: Detailed individual doctor profiles for Consultant Endodontist, Consultant Prosthodontist, Consultant Orthodontist, and Consultant Periodontist.
- **Dedicated Technology & Safety Route (`/technology`)**: Showcasing 3D digital intraoral scanning and hospital-grade Class B autoclave sterilization with Schema.org `MedicalWebPage` and `MedicalProcedure` structured data.
- **Clinical Before & After Gallery**: Interactive draggable image comparison sliders showcasing authentic cases.
- **Lead Generation & Patient Tools**:
  - 6-step interactive **Smile Assessment Quiz** (`/smile-assessment`).
  - Treatment package pricing & **Instant Treatment Cost Estimator** (`/pricing`).
  - Universal appointment booking modal with direct WhatsApp and phone consultation triggers.
- **Technical SEO**:
  - Dynamically generated `sitemap.xml` covering static and dynamic routes.
  - Search engine friendly `robots.txt`.
  - OpenGraph & Twitter Card metadata.
  - JSON-LD Structured Data (`Dentist`, `MedicalWebPage`, `MedicalProcedure`).

---

## 🛠 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Font**: Inter & Manrope

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17+ or 20+
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone git@github-kabhiram:Abhiramkris/glorydental.git

# Navigate to the project directory
cd glorydental

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build the production bundle
npm run build

# Start the production server
npm run start
```

---

## 📁 Project Structure

```text
├── public/                 # Static images, clinical photography, logos
│   └── images/
├── src/
│   ├── app/                # Next.js 14 App Router routes
│   │   ├── about/          # About Us
│   │   ├── before-and-after/ # Before & After Case Studies
│   │   ├── blog/           # Clinical Journal
│   │   ├── contact/        # Contact & Directions
│   │   ├── faqs/           # Categorized Clinic FAQs
│   │   ├── pricing/        # Transparent Pricing & Cost Estimator
│   │   ├── services/       # 10 Clinical Disciplines
│   │   ├── smile-assessment/ # Interactive Assessment Quiz
│   │   ├── smile-gallery/  # Aesthetic Smile Design Ideas
│   │   ├── specialists/    # Specialist Faculty Profiles
│   │   └── technology/     # Advanced Technology & Safety Standards
│   ├── components/         # Reusable UI components & modals
│   └── data/               # Structured clinic data, doctors, cases & services
├── tailwind.config.ts      # Design system colors and typography
├── tsconfig.json           # TypeScript configuration
└── package.json
```

---

## 📄 License

Proprietary © Glory Speciality Dental Care. All rights reserved.
