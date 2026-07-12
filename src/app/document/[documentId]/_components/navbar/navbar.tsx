import Link from "next/link";
import { Suspense } from "react";

import { Logo } from "@/components/logo";
import {
  ClerkAuthControls,
  ClerkAuthControlsFallback,
} from "@/app/(home)/_components/navbar/clerk-auth-controls";

import DocumentInput from "./document-input";
import NavMenubar from "./nav-menubar";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between bg-navbar-background shadow-xl shadow-black/10 dark:shadow-black/35 border-b border-paper-border print:hidden h-16">
      <div className="flex min-w-0 items-center gap-4 px-2">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex min-w-0 flex-col pt-2">
          <DocumentInput />
          <NavMenubar />
        </div>
      </div>
      <div className="flex items-center pr-4">
        <Suspense fallback={<ClerkAuthControlsFallback />}>
          <ClerkAuthControls />
        </Suspense>
      </div>
    </nav>
  );
};

export default Navbar;
