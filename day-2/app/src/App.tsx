import { useState } from 'react';
import { team } from '../../shared/team';
import { DensityToggle } from './components/DensityToggle';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MemberList } from './components/MemberList';
import { MemberPage } from './components/MemberPage';
import { SearchBox } from './components/SearchBox';
import { useRenderFlash } from './render-flash';
import { useRoute } from './router';

export function App() {
  const route = useRoute();
  const flash = useRenderFlash('App');
  const [query, setQuery] = useState('');

  // Derived from state on every render, never stored separately.
  const needle = query.trim().toLocaleLowerCase('tr');
  const visible = team.filter((member) => member.name.toLocaleLowerCase('tr').includes(needle));

  return (
    <div className="app" ref={flash}>
      <Header count={team.length} />
      {route.name === 'member' ? (
        <MemberPage id={route.id} />
      ) : (
        <main>
          <div className="toolbar">
            <SearchBox value={query} onChange={setQuery} />
            <DensityToggle />
          </div>
          <MemberList members={visible} />
        </main>
      )}
      <Footer />
    </div>
  );
}
