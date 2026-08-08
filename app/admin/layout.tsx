import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions as any);
  const allowed = (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);

  if (!session?.user?.email || (allowed.length && !allowed.includes(session.user.email.toLowerCase()))) {
    redirect("/api/auth/signin");
  }

  return (
    <div className="min-h-screen p-8 bg-[linear-gradient(180deg,#061026,#071124)]">
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="Logo" className="w-12 h-12 rounded-md" />
          <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}