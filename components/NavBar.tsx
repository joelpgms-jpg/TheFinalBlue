"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";

export default function NavBar() {
  const { data: session } = useSession();

  return (
    <nav className="w-full py-4 px-6 flex items-center justify-between z-40">
      <div className="flex items-center gap-4">
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer">
            <Image src="/logo.png" alt="The Blue Ocean Entrepreneurship Cell logo" width={48} height={48} className="rounded-md" />
            <span className="text-lg font-semibold">The Blue Ocean E‑Cell</span>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <a href="#how" className="text-sm text-slate-300 hover:text-white">How it works</a>
        <a href="#register" className="text-sm text-slate-300 hover:text-white">Register</a>

        {session ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-200 hidden md:inline">Signed in</span>
            <button onClick={() => signOut()} className="ml-2 btn-ghost">Sign out</button>
          </div>
        ) : (
          <button onClick={() => signIn()} className="ml-4 btn-primary">Admin Sign in</button>
        )}
      </div>
    </nav>
  );
}