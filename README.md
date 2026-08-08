# Idea Validation & Mentorship - Next.js scaffold

Features:
- Next.js App Router + TypeScript
- Tailwind CSS with dark premium theme
- Framer Motion animations
- Multi-step registration form (React Hook Form + Zod)
- MongoDB (Mongoose) registrations
- NextAuth (Email provider + Google placeholder) with MongoDB adapter
- Admin dashboard protected by NextAuth + ADMIN_EMAILS

Setup:
1. Copy .env.example -> .env.local and fill values.
2. Add your logo to public/logo.png and favicon to public/favicon.png.
3. Install dependencies:
   npm install
4. Run dev server:
   npm run dev
5. Visit http://localhost:3000

Notes:
- Do not commit .env.local
- For Gmail SMTP use an App Password; do not use your raw Google password.
- Optional: set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and configure redirect URIs in Google Cloud Console.