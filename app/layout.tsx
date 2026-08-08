import "./globals.css";
import { Inter } from "next/font/google";
import NavBar from "@/components/NavBar";
import { AnimatePresence, motion } from "framer-motion";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Idea Validation & Mentorship",
  description: "Every great startup begins with an idea. Register to get mentorship & validation."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-[linear-gradient(180deg,#061026,#071124)] text-slate-100">
          <NavBar />
          <AnimatePresence mode="wait">
            <motion.main
              key="main"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45 }}
              className="container mx-auto px-6 pb-12"
            >
              {children}
            </motion.main>
          </AnimatePresence>
        </div>
      </body>
    </html>
  );
}