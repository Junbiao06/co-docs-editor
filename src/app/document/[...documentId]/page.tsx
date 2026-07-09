import { auth } from "@clerk/nextjs/server";

import Editor from "./components/editor";
import Navbar from "./components/navbar";
import Ruler from "./components/ruler";
import Toolbar from "./components/toolbar";

const DocumentIdPage = async () => {
  await auth.protect();

  return (
    <div className="">
      <div className="flex flex-col fixed top-0 left-0 w-full z-10 gap-y-2">
        <Navbar />
        <Toolbar />
      </div>
      <div className="mt-36 print:mt-0">
        <Ruler />
        <Editor />
      </div>
    </div>
  );
};

export default DocumentIdPage;
