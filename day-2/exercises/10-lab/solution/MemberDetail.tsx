import type { Member } from '../../../shared/team';
import styles from './MemberDetail.module.scss';

export function MemberDetail({ member }: { member: Member | undefined }) {
  return (
    <section className={styles.panel} aria-label="Seçili üye">
      {member ? (
        <>
          <h2>{member.name}</h2>
          <p>
            {member.title} · {member.department}
          </p>
          <p>
            <a href={`mailto:${member.email}`}>{member.email}</a>
          </p>
          <p>{member.address?.city ?? 'Şehir bilgisi yok'}</p>
          <ul aria-label="Yetenekler">
            {member.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </>
      ) : (
        <p>Ayrıntılarını görmek için bir kişinin adına tıklayın.</p>
      )}
    </section>
  );
}
