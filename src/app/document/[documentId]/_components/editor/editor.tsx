"use client";

import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import { TableKit } from "@tiptap/extension-table";
import TextAlign from "@tiptap/extension-text-align";
import {
  Color,
  FontFamily,
  FontSize,
  LineHeight,
  TextStyle,
} from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  useLiveblocksExtension,
  FloatingToolbar,
} from "@liveblocks/react-tiptap";
import { Threads } from "./threads";

import { useEditorStore } from "@/stores/editor-store";
import {
  DOCUMENT_LAYOUT,
  getDocumentEditorStyle,
} from "@/constants/document-layout";
import { ClientSideSuspense, useStorage } from "@liveblocks/react";

interface EditorProps {
  initialContent?: string;
}

const Editor = ({ initialContent }: EditorProps) => {
  const { setEditor } = useEditorStore();
  const liveblocks = useLiveblocksExtension({
    initialContent,
    offlineSupport_experimental: true,
  });
  const leftMargin = (useStorage((root) => root.leftMargin) ??
    DOCUMENT_LAYOUT.defaultMargin) as number;
  const rightMargin = (useStorage((root) => root.rightMargin) ??
    DOCUMENT_LAYOUT.defaultMargin) as number;

  const editor = useEditor({
    onCreate({ editor }) {
      setEditor(editor);
    },
    onDestroy() {
      setEditor(null);
    },
    onUpdate({ editor }) {
      setEditor(editor);
    },
    onSelectionUpdate({ editor }) {
      setEditor(editor);
    },
    onTransaction({ editor }) {
      setEditor(editor);
    },
    onFocus({ editor }) {
      setEditor(editor);
    },
    onBlur({ editor }) {
      setEditor(editor);
    },
    onContentError({ editor }) {
      setEditor(editor);
    },
    editorProps: {
      attributes: {
        style: getDocumentEditorStyle(leftMargin, rightMargin),
        class:
          "focus:outline-none print:border-0 bg-paper border border-paper-border flex flex-col pt-10 pb-10 cursor-text",
      },
    },
    extensions: [
      liveblocks,
      StarterKit.configure({
        // The Liveblocks extension comes with its own history handling
        undoRedo: false,
      }),
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
      TableKit.configure({
        table: { resizable: true },
      }),
      Image.configure({
        resize: {
          enabled: true,
          minWidth: 100,
          minHeight: 100,
          alwaysPreserveAspectRatio: true,
        },
        allowBase64: true,
      }),
      Underline,
      TextStyle,
      FontFamily,
      Color,
      Highlight.configure({
        multicolor: true,
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        defaultProtocol: "https",
        protocols: ["http", "https"],
        isAllowedUri: (url, ctx) => {
          try {
            // construct URL
            const parsedUrl = url.includes(":")
              ? new URL(url)
              : new URL(`${ctx.defaultProtocol}://${url}`);

            // use default validation
            if (!ctx.defaultValidate(parsedUrl.href)) {
              return false;
            }

            // disallowed protocols
            const disallowedProtocols = ["ftp", "file", "mailto"];
            const protocol = parsedUrl.protocol.replace(":", "");

            if (disallowedProtocols.includes(protocol)) {
              return false;
            }

            // only allow protocols specified in ctx.protocols
            const allowedProtocols = ctx.protocols.map((p) =>
              typeof p === "string" ? p : p.scheme,
            );

            if (!allowedProtocols.includes(protocol)) {
              return false;
            }

            // disallowed domains
            const disallowedDomains = [
              "example-phishing.com",
              "malicious-site.net",
            ];
            const domain = parsedUrl.hostname;

            if (disallowedDomains.includes(domain)) {
              return false;
            }

            // all checks have passed
            return true;
          } catch {
            return false;
          }
        },
        shouldAutoLink: (url) => {
          try {
            // construct URL
            const parsedUrl = url.includes(":")
              ? new URL(url)
              : new URL(`https://${url}`);

            // only auto-link if the domain is not in the disallowed list
            const disallowedDomains = [
              "example-no-autolink.com",
              "another-no-autolink.com",
            ];
            const domain = parsedUrl.hostname;

            return !disallowedDomains.includes(domain);
          } catch {
            return false;
          }
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      FontSize,
      LineHeight,
    ],
    immediatelyRender: false,
  });

  return (
    <div className="h-full w-full overflow-x-auto bg-background px-4 print:p-0 print:bg-white print:overflow-visible">
      <div
        style={{
          width: DOCUMENT_LAYOUT.pageWidth,
          minHeight: DOCUMENT_LAYOUT.pageMinHeight,
        }}
        className="min-w-max flex justify-center py-4 print:py-0 mx-auto print:w-full print:min-w-0"
      >
        <EditorContent editor={editor} />
        <ClientSideSuspense fallback={null}>
          <Threads editor={editor} />
        </ClientSideSuspense>
        <FloatingToolbar editor={editor} />
      </div>
    </div>
  );
};

export default Editor;
