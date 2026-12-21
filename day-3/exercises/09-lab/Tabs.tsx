import type { ReactNode } from 'react';
import styles from './Tabs.module.scss';

/**
 * Kontrol noktası 1: compound <Tabs> bileşeni.
 *
 * Kullanımı şöyle olacak; parçalar birbirine props geçmeden, ortak bir Context üzerinden haberleşir:
 *
 *   <Tabs value={department} onValueChange={setDepartment}>
 *     <Tabs.List label="Departman">
 *       <Tabs.Tab value="Tümü">Tümü</Tabs.Tab>
 *       <Tabs.Tab value="Frontend">Frontend</Tabs.Tab>
 *     </Tabs.List>
 *     <Tabs.Panel value={department}>…liste…</Tabs.Panel>
 *   </Tabs>
 *
 * TODO:
 * 1. Bir TabsContext kurun: seçili değer, onValueChange ve id üretmek için useId ile bir taban id.
 *    Tabs bu Context'i sağlar. Tab, List ve Panel onu okur; <Tabs> dışında kullanılırlarsa
 *    "Tabs.Tab, <Tabs> içinde kullanılmalı" biçiminde (parçanın adıyla) hata fırlatırlar.
 * 2. List: role="tablist" ve aria-label.
 * 3. Tab: role="tab", seçiliyse aria-selected="true", tıklanınca onValueChange(value).
 *    aria-controls ile kendi paneline bağlansın.
 * 4. Panel: yalnızca seçili değerinki çizilir. role="tabpanel", aria-labelledby ile kendi sekmesine bağlı.
 *
 * Stiller Tabs.module.scss'te hazır. Testler: `npm run day3 -- cp1`.
 */

type TabsProps = { value: string; onValueChange: (value: string) => void; children: ReactNode };

function TabsRoot({ children }: TabsProps) {
  return <div>{children}</div>;
}

function TabList({ children }: { label: string; children: ReactNode }) {
  return <div className={styles.list}>{children}</div>;
}

function Tab({ children }: { value: string; children: ReactNode }) {
  return (
    <button type="button" className={styles.tab}>
      {children}
    </button>
  );
}

function TabPanel({ children }: { value: string; children: ReactNode }) {
  return <div className={styles.panel}>{children}</div>;
}

// Parçaları ana bileşenin üzerine takıyoruz: <Tabs.List>, <Tabs.Tab>, <Tabs.Panel>.
export const Tabs = Object.assign(TabsRoot, { List: TabList, Tab, Panel: TabPanel });
