import type { Member } from '../../../shared/team';
import { useToggle } from './useToggle';

export function MemberDetails({ member }: { member: Member }) {
  const [isOpen, toggle] = useToggle();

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
