import { useId, useState } from 'react';
import type { Member } from '../../../shared/team';

export function MemberDetails({ member }: { member: Member }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <div>
      <button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Detayları gizle' : 'Detayları göster'}
      </button>
      <ul id={panelId} hidden={!isOpen} aria-label={`${member.name} yetenekleri`}>
        {member.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}
