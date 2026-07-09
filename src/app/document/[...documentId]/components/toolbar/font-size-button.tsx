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

  const [fontSize, setFontSize] = useState(currentFontSize);
  const [value, setValue] = useState(currentFontSize);

  const updateFontSize = (size: string) => {
    const num = parseInt(size, 10);

    if (Number.isNaN(num)) {
      setFontSize(value);
      return;
    }

    const nextSize = Math.min(Math.max(num, MIN_FONT_SIZE), MAX_FONT_SIZE);
    const nextValue = nextSize.toString();

    editor?.chain().focus().setFontSize(`${nextValue}px`).run();
    setFontSize(nextValue);
    setValue(nextValue);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFontSize(value);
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
    const newSize = parseInt(value, 10) + 1;
    if (newSize <= MAX_FONT_SIZE) {
      updateFontSize(newSize.toString());
    }
  };

  const decrement = () => {
    const newSize = parseInt(value, 10) - 1;
    if (newSize >= MIN_FONT_SIZE) {
      updateFontSize(newSize.toString());
    }
  };

  return (
    <Button variant={"outline"} className={"flex items-center w-24"}>
      <span
        className="cursor-pointer w-2 flex justify-center"
        onClick={decrement}
      >
        <MinusIcon className="size-3" />
      </span>
      <Input
        value={fontSize}
        onChange={handleInputChange}
        onBlur={handleInputBlur}
        onKeyDown={handleKeyDown}
        className={"h-8 flex-1 p-0 m-0 text-center"}
      />
      <span
        className="cursor-pointer w-2 flex justify-center"
        onClick={increment}
      >
        <Plus className="size-3" />
      </span>
    </Button>
  );
};

