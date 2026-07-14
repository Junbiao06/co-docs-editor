"use client";

import { KeyboardIcon } from "lucide-react";
import { Fragment, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const shortcutGroups = [
  {
    title: "General",
    shortcuts: [
      { label: "Undo", keys: [["Mod", "Z"]] },
      {
        label: "Redo",
        keys: [
          ["Mod", "Shift", "Z"],
          ["Mod", "Y"],
        ],
      },
      { label: "Print", keys: [["Mod", "P"]] },
    ],
  },
  {
    title: "Text formatting",
    shortcuts: [
      { label: "Bold", keys: [["Mod", "B"]] },
      { label: "Italic", keys: [["Mod", "I"]] },
      { label: "Underline", keys: [["Mod", "U"]] },
      { label: "Strikethrough", keys: [["Mod", "Shift", "S"]] },
      { label: "Inline code", keys: [["Mod", "E"]] },
    ],
  },
  {
    title: "Blocks",
    shortcuts: [
      { label: "Normal text", keys: [["Mod", "Alt", "0"]] },
      { label: "Heading 1", keys: [["Mod", "Alt", "1"]] },
      { label: "Heading 2", keys: [["Mod", "Alt", "2"]] },
      { label: "Heading 3", keys: [["Mod", "Alt", "3"]] },
      { label: "Bullet list", keys: [["Mod", "Shift", "8"]] },
      { label: "Numbered list", keys: [["Mod", "Shift", "7"]] },
      { label: "Blockquote", keys: [["Mod", "Shift", "B"]] },
      { label: "Code block", keys: [["Mod", "Alt", "C"]] },
      { label: "Line break", keys: [["Shift", "Enter"]] },
    ],
  },
] as const;

type Platform = "mac" | "windows";

const platformKeyLabels: Record<Platform, Record<string, string>> = {
  mac: {
    Mod: "⌘",
    Alt: "⌥",
    Shift: "⇧",
    Enter: "↵",
  },
  windows: {
    Mod: "Ctrl",
    Alt: "Alt",
    Shift: "Shift",
    Enter: "Enter",
  },
};

export const KeyboardShortcutsButton = () => {
  const [platform, setPlatform] = useState<Platform>("mac");

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="View keyboard shortcuts"
          title="Keyboard shortcuts"
        >
          <KeyboardIcon className="size-[1.2rem]" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        side="bottom"
        align="start"
        sideOffset={16}
        collisionPadding={16}
        aria-label="Keyboard shortcuts"
        className="max-h-[min(32rem,calc(100vh-8rem))] w-[min(24rem,calc(100vw-2rem))] overflow-y-auto p-4 [&_button:not(:disabled)]:cursor-pointer"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-semibold leading-none">Keyboard shortcuts</h2>
            <p className="text-sm text-muted-foreground">
              {platform === "mac" ? "macOS shortcuts" : "Windows shortcuts"}
            </p>
          </div>
          <div
            role="group"
            aria-label="Shortcut platform"
            className="flex shrink-0 rounded-md border bg-muted p-0.5"
          >
            <Button
              type="button"
              size="xs"
              variant={platform === "mac" ? "default" : "ghost"}
              aria-pressed={platform === "mac"}
              onClick={() => setPlatform("mac")}
              className="h-7 min-w-11 px-2 aria-pressed:shadow-sm"
            >
              Mac
            </Button>
            <Button
              type="button"
              size="xs"
              variant={platform === "windows" ? "default" : "ghost"}
              aria-pressed={platform === "windows"}
              onClick={() => setPlatform("windows")}
              className="h-7 min-w-11 px-2 aria-pressed:shadow-sm"
            >
              Win
            </Button>
          </div>
        </div>

        <div className="grid gap-5">
          {shortcutGroups.map((group) => (
            <section key={group.title} className="space-y-2">
              <h3 className="text-sm font-medium">{group.title}</h3>
              <div className="divide-y overflow-hidden rounded-lg border">
                {group.shortcuts.map((shortcut) => (
                  <div
                    key={shortcut.label}
                    className="flex min-h-11 items-center justify-between gap-4 px-3 py-2"
                  >
                    <span className="text-sm text-muted-foreground">
                      {shortcut.label}
                    </span>
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      {shortcut.keys.map((keys, shortcutIndex) => (
                        <Fragment key={keys.join("-")}>
                          {shortcutIndex > 0 && (
                            <span className="text-xs text-muted-foreground">
                              or
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            {keys.map((key) => (
                              <kbd
                                key={key}
                                className="inline-flex min-w-6 items-center justify-center rounded border bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground shadow-xs"
                              >
                                {platformKeyLabels[platform][key] ?? key}
                              </kbd>
                            ))}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};
