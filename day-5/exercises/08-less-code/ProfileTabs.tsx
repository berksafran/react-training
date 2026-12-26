import { useState } from 'react';
import type { Member } from '../../shared/team';

type Tab = 'profile' | 'notes';

/**
 * Hata bildirimi: "Notlar sekmesine yarım bir not yazdım, Profil'e bakıp döndüm: not silinmiş."
 *
 * Sekme değişince diğer panel ağaçtan kaldırılıyor, state'i de onunla gidiyor.
 *
 * TODO: İki paneli de <Activity> içinde render edin: seçili olan mode="visible", diğeri mode="hidden".
 * Gizli panel ekrandan kalkar ama state'i korunur.
 */
export function ProfileTabs({ member }: { member: Member }) {
  const [tab, setTab] = useState<Tab>('profile');

  return (
    <div>
      <div role="tablist" aria-label="Profil">
        <button type="button" role="tab" aria-selected={tab === 'profile'} onClick={() => setTab('profile')}>
          Profil
        </button>
        <button type="button" role="tab" aria-selected={tab === 'notes'} onClick={() => setTab('notes')}>
          Notlar
        </button>
      </div>
      {tab === 'profile' ? <ProfilePanel member={member} /> : <NotesPanel />}
    </div>
  );
}

function ProfilePanel({ member }: { member: Member }) {
  return (
    <section role="tabpanel" aria-label="Profil">
      <h2>{member.name}</h2>
      <p>{member.title}</p>
    </section>
  );
}

function NotesPanel() {
  const [draft, setDraft] = useState('');
  return (
    <section role="tabpanel" aria-label="Notlar">
      <label>
        Not
        <textarea value={draft} onChange={(event) => setDraft(event.target.value)} />
      </label>
    </section>
  );
}
