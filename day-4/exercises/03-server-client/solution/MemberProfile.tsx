import { getMember } from '../../../shared/members';
import { FavoriteButton } from './FavoriteButton';

type MemberProfileProps = {
  id: string;
};

// Server Component: sunucuda çalışır, tarayıcıya yalnızca ürettiği HTML ve FavoriteButton'ın kodu gider.
export async function MemberProfile({ id }: MemberProfileProps) {
  const member = await getMember(id);
  if (!member) return <p>Üye bulunamadı.</p>;

  return (
    <article>
      <h1>{member.name}</h1>
      <p>
        {member.title} · {member.department}
      </p>
      <ul aria-label="Yetenekler">
        {member.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <FavoriteButton />
    </article>
  );
}
