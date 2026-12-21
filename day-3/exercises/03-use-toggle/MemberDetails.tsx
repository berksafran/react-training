import { useState } from 'react';
import type { Member } from '../../shared/team';

export function MemberDetails({ member }: { member: Member }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen((value) => !value);

  return (
    <div>
      <button type="button" aria-expanded={isOpen} onClick={toggle}>
        {isOpen ? 'Detayları gizle' : 'Detayları göster'}
      </button>
      {isOpen && (
        <ul aria-label={`${member.name} yetenekleri`}>
          {member.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
