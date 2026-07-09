import { ModeToggle } from "@/components/mode-toggle";
import Link from "next/link";
import Navbar from "./navbar/navbar";
import TemplatesGallery from "./templates-gallery/templates-gallery";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <TemplatesGallery />
      <ModeToggle />
      <Link href={"document/123"}>Link to document</Link>
    </div>
  );
}
