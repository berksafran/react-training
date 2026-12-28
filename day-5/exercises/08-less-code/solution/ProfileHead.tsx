import type { Member } from '../../../shared/team';

// React bu etiketleri <head>'e taşır ve bileşen kalkınca kaldırır. <title>'ın içi tek bir metin olmalı.
export function ProfileHead({ member }: { member: Member }) {
  return (
    <>
      <title>{`${member.name} · Ekip Dizini`}</title>
      <meta name="description" content={member.title} />
    </>
  );
}
