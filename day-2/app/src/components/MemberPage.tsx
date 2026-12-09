import { team } from '../../../shared/team';
import { useRenderFlash } from '../render-flash';
import { listHref } from '../router';

export function MemberPage({ id }: { id: string }) {
  const flash = useRenderFlash('MemberPage');
  const member = team.find((candidate) => candidate.id === id);

  return (
    <main className="detail" ref={flash}>
      <a href={listHref}>← Listeye dön</a>
      {member ? (
        <>
          <h2>{member.name}</h2>
          <p>
            {member.title} · {member.department}
          </p>
          <p>{member.address?.city ?? 'Şehir bilgisi yok'}</p>
          <ul className="skills">
            {member.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </>
      ) : (
        <p>Bu adreste bir ekip üyesi yok.</p>
      )}
    </main>
  );
}
