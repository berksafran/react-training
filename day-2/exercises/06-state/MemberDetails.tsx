import { useId } from 'react';
import type { Member } from '../../shared/team';

/**
 * TODO: buton yetenek listesini açıp kapatır.
 * - başta kapalı; kapalıyken liste `hidden`
 * - buton metni "Detayları göster" ile "Detayları gizle" arasında değişir
 * - aria-expanded, ekran okuyuculara listenin açık olup olmadığını söyler
 */
export function MemberDetails({ member }: { member: Member }) {
  const panelId = useId();

  return (
    <div>
      <button type="button" aria-controls={panelId}>
        Detayları göster
      </button>
      <ul id={panelId} aria-label={`${member.name} yetenekleri`}>
        {member.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}
