import { useId, useState, type ReactNode } from "react";

/**
 * Disclosure implementing the W3C APG "Disclosure (Show/Hide)" pattern:
 * https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
 *
 * Behaviors implemented:
 * - A native <button> toggles the content (gets Enter/Space for free)
 * - aria-expanded reflects open/closed state
 * - aria-controls points at the content region's id
 * - Content is removed from the accessibility tree (hidden attribute) when closed
 */

interface DisclosureProps {
  summary: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function Disclosure({ summary, children, defaultOpen = false }: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <div className="disclosure">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="disclosure-trigger"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span aria-hidden="true" className="disclosure-icon">
          {isOpen ? "▾" : "▸"}
        </span>
        {summary}
      </button>
      <div id={contentId} className="disclosure-content" hidden={!isOpen}>
        {children}
      </div>
    </div>
  );
}
