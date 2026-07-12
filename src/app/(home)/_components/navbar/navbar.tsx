import Link from "next/link";
import { Suspense } from "react";

import { Logo } from "@/components/logo";

import {
  ClerkAuthControls,
  ClerkAuthControlsFallback,
} from "./clerk-auth-controls";
import SearchInput from "./search-input";

const Navbar = () => {
  return (
    <div className="bg-navbar-background shadow-xl shadow-black/10 dark:shadow-black/35 border-b border-paper-border print:hidden h-16">
      <nav className="flex justify-between items-center w-full h-full p-4 gap-12">
        <Link href="/" className="flex items-center">
          <Logo />
          <h3 className="ml-4 text-xl font-bold font-playwrite">Docs</h3>
        </Link>

        <Suspense fallback={<div className="h-12 flex-1" />}>
          <SearchInput />
        </Suspense>
        <Suspense fallback={<ClerkAuthControlsFallback />}>
          <ClerkAuthControls />
        </Suspense>
      </nav>
    </div>
  );
};

export default Navbar;
