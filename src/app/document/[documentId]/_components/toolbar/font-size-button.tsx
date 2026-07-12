import { MinusIcon, Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEditorStore } from "@/stores/editor-store";

const MIN_FONT_SIZE = 1;
const MAX_FONT_SIZE = 99;

export const FontSizeButton = () => {
  const { editor } = useEditorStore();

  const currentFontSize =
    editor?.getAttributes("textStyle")?.fontSize?.replace("px", "") ?? "16";

  const [draftFontSize, setDraftFontSize] = useState<string | null>(null);
  const fontSize = draftFontSize ?? currentFontSize;

  const updateFontSize = (size: string) => {
    const num = parseInt(size, 10);

    if (Number.isNaN(num)) {
      setDraftFontSize(null);
      return;
    }

    const nextSize = Math.min(Math.max(num, MIN_FONT_SIZE), MAX_FONT_SIZE);
    const nextValue = nextSize.toString();

    editor?.chain().focus().setFontSize(`${nextValue}px`).run();
    setDraftFontSize(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDraftFontSize(value);
  };

  const handleInputBlur = () => {
    updateFontSize(fontSize);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      updateFontSize(fontSize);
      editor?.commands.focus();
    }
  };

  const increment = () => {
    const newSize = parseInt(fontSize, 10) + 1;
    if (newSize <= MAX_FONT_SIZE) {
      updateFontSize(newSize.toString());
    }
  };

  const decrement = () => {
    const newSize = parseInt(fontSize, 10) - 1;
    if (newSize >= MIN_FONT_SIZE) {
      updateFontSize(newSize.toString());
    }
  };

  return (
    <Button
      asChild
      variant="outline"
      className="h-8 w-24 gap-0 overflow-hidden rounded-lg p-0"
    >
      <div>
        <button
          type="button"
          aria-label="Decrease font size"
          className="flex h-full w-7 cursor-pointer items-center justify-center text-inherit"
          onClick={decrement}
        >
          <MinusIcon className="size-3" />
        </button>
        <Input
          aria-label="Font size"
          inputMode="numeric"
          value={fontSize}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          onKeyDown={handleKeyDown}
          className="h-full w-10 flex-none rounded-none border-0 bg-transparent p-0 text-center shadow-none focus-visible:border-transparent focus-visible:ring-0"
        />
        <button
          type="button"
          aria-label="Increase font size"
          className="flex h-full w-7 cursor-pointer items-center justify-center text-inherit"
          onClick={increment}
        >
          <Plus className="size-3" />
        </button>
      </div>
    </Button>
  );
};
