import { ModeToggle } from "@/components/mode-toggle";
import Link from "next/link";

export default function Home() {
  return (
    <div className="">
      <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <ModeToggle />
      <Link href={"document/123"}>Link to document</Link>
    </div>
  );
}
