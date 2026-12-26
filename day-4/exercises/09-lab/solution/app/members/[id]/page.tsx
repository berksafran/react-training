import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMember, getProjects } from '../../../services/members';
import { FavoriteButton } from '../FavoriteButton';
import styles from './detail.module.scss';

type MemberPageProps = {
  params: Promise<{ id: string }>;
};

export default async function MemberPage({ params }: MemberPageProps) {
  const { id } = await params;
  // İki istek birbirini beklemesin: 1. günün Promise.all'u.
  const [member, projects] = await Promise.all([getMember(id), getProjects(id).catch(() => [])]);
  if (!member) notFound();

  return (
    <article className={styles.panel}>
      <h1>{member.name}</h1>
      <p>
        {member.title} · {member.department}
      </p>
      <p>
        <a href={`mailto:${member.email}`}>{member.email}</a>
      </p>
      <ul className={styles.skills} aria-label="Yetenekler">
        {member.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <h2>Projeler</h2>
      {projects.length === 0 ? (
        <p>Henüz proje yok.</p>
      ) : (
        <ul className={styles.projects} aria-label="Projeler">
          {projects.map((project) => (
            <li key={project.id}>
              {project.name} · {project.role}
            </li>
          ))}
        </ul>
      )}

      <div className={styles.actions}>
        <FavoriteButton memberId={member.id} memberName={member.name} variant="text" />
        <Link href="/members">Ekibe dön</Link>
      </div>
    </article>
  );
}
