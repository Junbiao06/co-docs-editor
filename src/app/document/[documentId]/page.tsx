import { auth } from "@clerk/nextjs/server";

import Editor from "./_components/editor/editor";
import Navbar from "./_components/navbar/navbar";
import Ruler from "./_components/ruler/ruler";
import Toolbar from "./_components/toolbar/toolbar";
import { Room } from "./_components/editor/room";

const DocumentIdPage = async () => {
  await auth.protect();

  return (
    <div className="">
      <div className="flex flex-col fixed top-0 left-0 w-full z-10 gap-y-2">
        <Navbar />
        <Toolbar />
      </div>
      <div className="mt-36 print:mt-0">
        <Room>
          <Ruler />
          <Editor />
        </Room>
      </div>
    </div>
  );
};

export default DocumentIdPage;
