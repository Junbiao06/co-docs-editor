"use client";

import { Authenticated, useQuery } from "convex/react";

import { FullScreenLoader } from "@/components/full-screen-loader";
import { ModeToggle } from "@/components/mode-toggle";

import { api } from "../../../convex/_generated/api";
import Navbar from "./navbar/navbar";
import TemplatesGallery from "./templates-gallery/templates-gallery";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <TemplatesGallery />
      <ModeToggle />
      {/* <Link href={"document/123"}>Link to document</Link> */}
      <Authenticated>
        <DocumentsList />
      </Authenticated>
    </div>
  );
}

function DocumentsList() {
  const documents = useQuery(api.documents.get);

  return (
    <>
      {documents === undefined ? (
        <FullScreenLoader label="Documents loading..." />
      ) : (
        documents.map((doc) => (
          <div key={doc._id}>
            <h2>{doc.title}</h2>
            <p>{doc.roomId}</p>
          </div>
        ))
      )}
    </>
  );
}
