# Golden Future Public School - Noida

A full-featured school website and CMS portal built with Next.js 15, React 19, TypeScript, and Tailwind CSS 4. Developed for Golden Future Public School, Sector 41, Noida.

## ✨ Features

- **Multi-page Views:** Home, About School, Chairman/Principal Messages, Academics, Admission, Facilities, Gallery, Events, News, Career, Downloads, Contact, Admin Panel
- **Admission Enquiry Form** with email notification via Nodemailer
- **Admin CMS Dashboard** (powered by localStorage) to manage:
  - Hero Slides
  - News & Notices
  - Events
  - Gallery (photos)
  - Career Jobs
  - Downloads
  - Admission Enquiries
  - Contact Messages
  - School Information
- **WhatsApp & Call Integration** with floating action buttons
- **Responsive Design** with gold (#D4AF37) & navy (#1A2E4C) theme
- **Animated Marquee Ticker** for important announcements

## 🛠 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Frontend:** React 19, TypeScript
- **Styling:** Tailwind CSS 4, Motion (Framer Motion)
- **Icons:** Lucide React
- **Email:** Nodemailer
- **Forms:** React Hook Form + Resolvers
- **Package Manager:** Bun / npm

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Bun or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Hemant-sahu-creator/golden-future-public-school.git

# Navigate to project directory
cd golden-future-public-school

# Install dependencies
npm install
# or
bun install

# Set up environment variables (for email notifications)
cp .env.example .env.local
# Edit .env.local and add your SMTP credentials:
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USER=your-email@gmail.com
# SMTP_PASS=your-app-password
# NOTIFICATION_EMAIL=admin@school.com

# Run development server
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗 Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
├── app/
│   ├── api/enquiry/route.ts   # Nodemailer API endpoint
│   ├── globals.css             # Tailwind global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main page with view router
├── components/
│   ├── views/                  # All page views (Home, About, etc.)
│   ├── Header.tsx              # Navigation header
│   ├── Footer.tsx              # Multi-column footer
│   ├── FloatingControls.tsx    # WhatsApp, Call, Back-to-top
│   └── AdmissionModal.tsx      # Admission enquiry popup
├── context/
│   └── SchoolContext.tsx       # Global state + localStorage CMS
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   ├── initialData.ts          # Default seed data
│   └── utils.ts                # Tailwind merge utility
├── database/schema.sql         # DB schema reference
├── includes/db.php             # PHP DB connection (legacy)
└── public/
```

## 🔑 Admin Panel

- URL: Click "Staff Login" in the header
- Default Password: `admin` or `admin123`
- Manage all site content via the Admin Dashboard

## 📧 Email Notifications

Admission enquiries are sent via email using Nodemailer. Configure your SMTP credentials in `.env.local` to enable email delivery.

## Dashboard Preview ✨

The school website includes 15+ views including:
- Interactive hero slider with CTA buttons
- Facilities showcase with detailed features
- Events calendar with upcoming/past distinction
- Gallery grid with category filtering
- Admin panel for full content management

## 📄 License

This project is for **Golden Future Public School** use.

---

<div align="center">
  Made with ❤️ for Excellence in Education
</div>

