import { createContext, useContext, useId, type KeyboardEvent, type ReactNode } from 'react';
import styles from './Tabs.module.scss';

type TabsContextValue = {
  value: string;
  onValueChange: (value: string) => void;
  /** useId ile üretilen taban: aynı sayfadaki iki Tabs'in id'leri çakışmaz. */
  baseId: string;
};

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs(part: string) {
  const tabs = useContext(TabsContext);
  if (!tabs) throw new Error(`${part}, <Tabs> içinde kullanılmalı`);
  return tabs;
}

const tabId = (baseId: string, value: string) => `${baseId}-tab-${value}`;
const panelId = (baseId: string, value: string) => `${baseId}-panel-${value}`;

type TabsProps = { value: string; onValueChange: (value: string) => void; children: ReactNode };

function TabsRoot({ value, onValueChange, children }: TabsProps) {
  const baseId = useId();
  return <TabsContext value={{ value, onValueChange, baseId }}>{children}</TabsContext>;
}

function TabList({ label, children }: { label: string; children: ReactNode }) {
  useTabs('Tabs.List');

  // Bonus: ok tuşlarıyla sekmeler arasında gezinme. Seçili olmayan sekmeler Tab sırasında yok
  // (tabIndex -1), sekmeler arasında oklarla gezilir: WAI-ARIA'nın önerdiği düzen.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const tabs = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const current = tabs.findIndex((tab) => tab === document.activeElement);
    if (current === -1) return;
    const targets: Record<string, number> = {
      ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: (current - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = tabs[targets[event.key] ?? -1];
    if (!next) return;
    event.preventDefault();
    next.focus();
    next.click();
  };

  return (
    <div role="tablist" aria-label={label} className={styles.list} onKeyDown={onKeyDown}>
      {children}
    </div>
  );
}

function Tab({ value, children }: { value: string; children: ReactNode }) {
  const tabs = useTabs('Tabs.Tab');
  const isSelected = tabs.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={tabId(tabs.baseId, value)}
      aria-selected={isSelected}
      aria-controls={panelId(tabs.baseId, value)}
      tabIndex={isSelected ? 0 : -1}
      className={styles.tab}
      onClick={() => tabs.onValueChange(value)}
    >
      {children}
    </button>
  );
}

function TabPanel({ value, children }: { value: string; children: ReactNode }) {
  const tabs = useTabs('Tabs.Panel');
  if (tabs.value !== value) return null;
  return (
    <div
      role="tabpanel"
      id={panelId(tabs.baseId, value)}
      aria-labelledby={tabId(tabs.baseId, value)}
      tabIndex={0}
      className={styles.panel}
    >
      {children}
    </div>
  );
}

// Parçaları ana bileşenin üzerine takıyoruz: <Tabs.List>, <Tabs.Tab>, <Tabs.Panel>.
export const Tabs = Object.assign(TabsRoot, { List: TabList, Tab, Panel: TabPanel });
