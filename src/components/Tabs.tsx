import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/**
 * Tabs implementing the W3C APG "Tabs" pattern (automatic activation):
 * https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
 *
 * Behaviors implemented:
 * - Container role="tablist", each tab role="tab" with aria-selected + aria-controls
 * - Each panel role="tabpanel" with aria-labelledby pointing back at its tab
 * - Roving tabindex: only the active tab is in the Tab order (tabIndex 0),
 *   the rest are -1 and reachable only via arrow keys
 * - ArrowLeft/ArrowRight move focus and activate the tab (automatic activation)
 * - Home/End jump to the first/last tab
 */

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: TabItem[];
  idPrefix: string;
}

export function Tabs({ tabs, idPrefix }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function activate(index: number) {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const lastIndex = tabs.length - 1;

    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        activate(activeIndex === lastIndex ? 0 : activeIndex + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        activate(activeIndex === 0 ? lastIndex : activeIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        activate(0);
        break;
      case "End":
        event.preventDefault();
        activate(lastIndex);
        break;
      default:
        break;
    }
  }

  return (
    <div className="tabs">
      <div role="tablist" aria-label="Example tabs" className="tablist">
        {tabs.map((tab, index) => {
          const tabId = `${idPrefix}-tab-${tab.id}`;
          const panelId = `${idPrefix}-panel-${tab.id}`;
          const selected = index === activeIndex;

          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              className={selected ? "tab tab-active" : "tab"}
              onClick={() => activate(index)}
              onKeyDown={handleKeyDown}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab, index) => {
        const tabId = `${idPrefix}-tab-${tab.id}`;
        const panelId = `${idPrefix}-panel-${tab.id}`;
        const selected = index === activeIndex;

        return (
          <div
            key={tab.id}
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabId}
            hidden={!selected}
            tabIndex={0}
            className="tabpanel"
          >
            {tab.content}
          </div>
        );
      })}
    </div>
  );
}
