import { Activity, useState } from 'react';
import type { Member } from '../../../shared/team';

type Tab = 'profile' | 'notes';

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
      {/* İki panel de ağaçta kalır; gizli olan ekrandan kalkar ama state'i (yarım not) korunur. */}
      <Activity mode={tab === 'profile' ? 'visible' : 'hidden'}>
        <ProfilePanel member={member} />
      </Activity>
      <Activity mode={tab === 'notes' ? 'visible' : 'hidden'}>
        <NotesPanel />
      </Activity>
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
