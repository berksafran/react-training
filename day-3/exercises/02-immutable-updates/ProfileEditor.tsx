import { useState, type FormEvent } from 'react';
import type { Member } from '../../shared/team';
import { addSkill, moveToCity, removeSkill } from './updates';

/**
 * Bu bileşende değişiklik gerekmiyor: updates.ts'teki fonksiyonlar doğru olunca kendiliğinden çalışır.
 * Okurken şuna bakın: her güncelleme önceki üyeyi alıp yenisini döndüren bir fonksiyon.
 */
export function ProfileEditor({ initialMember }: { initialMember: Member }) {
  const [member, setMember] = useState(initialMember);
  const [skill, setSkill] = useState('');
  const [city, setCity] = useState('');

  const submitSkill = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = skill.trim();
    if (!trimmed) return;
    setMember((current) => addSkill(current, trimmed));
    setSkill('');
  };

  const submitCity = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = city.trim();
    if (!trimmed) return;
    setMember((current) => moveToCity(current, trimmed));
    setCity('');
  };

  return (
    <section aria-label={member.name}>
      <h2>{member.name}</h2>
      <p>Şehir: {member.address?.city ?? 'yok'}</p>

      <ul aria-label="Yetenekler">
        {member.skills.map((name) => (
          <li key={name}>
            {name}{' '}
            <button
              type="button"
              aria-label={`${name} yeteneğini sil`}
              onClick={() => setMember((current) => removeSkill(current, name))}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={submitSkill}>
        <label>
          Yeni yetenek <input value={skill} onChange={(event) => setSkill(event.target.value)} />
        </label>
        <button type="submit">Ekle</button>
      </form>

      <form onSubmit={submitCity}>
        <label>
          Yeni şehir <input value={city} onChange={(event) => setCity(event.target.value)} />
        </label>
        <button type="submit">Taşı</button>
      </form>
    </section>
  );
}
