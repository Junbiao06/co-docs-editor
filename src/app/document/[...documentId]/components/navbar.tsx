import Link from "next/link";

import { Logo } from "@/components/logo";

import DocumentInput from "./navbar/document-input";
import NavMenubar from "./navbar/nav-menubar";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between bg-navbar-background shadow-xl shadow-black/10 dark:shadow-black/35 border-b border-paper-border print:hidden h-16">
      <div className="flex items-center gap-4 px-2">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex flex-col pt-2">
          <DocumentInput />
          <NavMenubar />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

