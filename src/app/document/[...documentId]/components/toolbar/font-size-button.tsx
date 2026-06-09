import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEditorStore } from "@/stores/editor-store";
import { ChevronDownIcon, MinusIcon, Plus } from "lucide-react";
import { FONT_FAMILIES } from "./constants";
import { useState } from "react";
import { Input } from "@/components/ui/input";

export const FontSizeButton = () => {
  const { editor } = useEditorStore();

  const currentFontSize =
    editor?.getAttributes("textStyle")?.fontSize?.replace("px", "") ?? "16";

  const [fontSize, setFontSize] = useState(currentFontSize);
  const [value, setValue] = useState(currentFontSize);

  const updateFontSize = (size: string) => {
    const num = parseInt(size);
    if (!isNaN(num)) {
      editor?.chain().focus().setFontSize(`${num}px`).run();
    }
    setFontSize(size);
    setValue(size);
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
    const newSize = parseInt(value) + 1;
    if (newSize < 100) {
      updateFontSize(newSize.toString());
    }
  };

  const decrement = () => {
    const newSize = parseInt(value) - 1;
    if (newSize > 0) {
      updateFontSize(newSize.toString());
    }
  };

  return (
    <Button variant={"outline"} className={"flex items-center gap-x-2 w-24"}>
      <span className="cursor-pointer" onClick={decrement}>
        <MinusIcon className="size-3" />
      </span>
      <Input
        value={fontSize}
        onChange={handleInputChange}
        onBlur={handleInputBlur}
        onKeyDown={handleKeyDown}
        className={"h-8 px-2 text-center"}
      />
      <span className="cursor-pointer" onClick={increment}>
        <Plus className="size-3" />
      </span>
    </Button>
  );
};
