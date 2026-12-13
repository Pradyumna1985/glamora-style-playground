import { useEffect, useRef } from "react";
import { Search } from "lucide-react";

export function SearchField({ className = "", value = "", onChange = () => undefined, onSubmit = () => undefined }: { className?: string; value?: string; onChange?: (value: string) => void; onSubmit?: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target?.matches("input, textarea, select, [contenteditable='true']");
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !typing) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  return (
    <label className={`search-field ${className}`}>
      <Search size={18} aria-hidden="true" />
      <input ref={inputRef} type="search" value={value} onChange={(event) => onChange(event.currentTarget.value)} onKeyDown={(event) => { if (event.key === "Enter") onSubmit(); }} placeholder="Search a vibe, piece, or feeling…" aria-label="Search fashion inspiration" />
      <kbd aria-hidden="true">/</kbd>
    </label>
  );
}
