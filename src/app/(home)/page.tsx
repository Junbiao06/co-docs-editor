"use client";

import { useQuery } from "convex/react";

import { ModeToggle } from "@/components/mode-toggle";

import { api } from "../../../convex/_generated/api";
import Navbar from "./navbar/navbar";
import TemplatesGallery from "./templates-gallery/templates-gallery";

export default function Home() {
  const documents = useQuery(api.documents.get);
  if (documents === undefined) {
    return <div>Loading...</div>;
  }

  return (
    <div className="">
      <Navbar />
      <TemplatesGallery />
      <ModeToggle />
      {/* <Link href={"document/123"}>Link to document</Link> */}
      {documents?.map((doc) => (
        <div key={doc._id}>
          <h2>{doc.title}</h2>
          <p>{doc.roomId}</p>
        </div>
      ))}
    </div>
  );
}
