import { useEffect } from 'react';
import type { Member } from '../../shared/team';

/**
 * Sekme başlığını effect ile değiştiriyor. Arama motorları ve bağlantı önizlemeleri için bir açıklama
 * (meta description) da isteniyor.
 *
 * TODO: React 19'da <title> ve <meta> bileşenin içinde yazılabilir: React onları <head>'e taşır, bileşen
 * kalkınca da kaldırır. Effect'i silin; başlık "<ad> · Ekip Dizini", açıklama üyenin unvanı olsun.
 */
export function ProfileHead({ member }: { member: Member }) {
  useEffect(() => {
    document.title = `${member.name} · Ekip Dizini`;
  }, [member.name]);

  return null;
}
