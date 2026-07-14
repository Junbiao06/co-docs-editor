"use client";

import { CloudCheck } from "lucide-react";

interface DocumentInputProps {
  title: string;
  onRename: () => void;
}

const DocumentInput = ({ title, onRename }: DocumentInputProps) => {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onRename}
        className="max-w-64 cursor-pointer truncate text-left"
      >
        {title}
      </button>
      <CloudCheck
        aria-label="Document title saved"
        className="size-4 text-muted-foreground"
      />
    </div>
  );
};

export default DocumentInput;
