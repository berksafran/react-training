// 1. günün mini uygulaması her kartı elle kuruyordu. Bu kez aynı kart JSX ile tarif ediliyor.
//
// Karşılaştırmak için 1. günün kodu:
//
//   function renderMember(member) {
//     const item = document.createElement('li');
//     item.className = member.isActive ? 'card' : 'card inactive';
//
//     const avatar = document.createElement('span');
//     avatar.className = 'avatar';
//     avatar.textContent = initials(member.name);
//
//     const body = document.createElement('div');
//     const name = document.createElement('h2');
//     name.textContent = member.name;
//     const title = document.createElement('p');
//     title.textContent = `${member.title} · ${member.address?.city ?? 'Şehir yok'}`;
//     body.append(name, title);
//
//     const tag = document.createElement('span');
//     tag.className = 'tag';
//     tag.textContent = member.department;
//
//     item.append(avatar, body, tag);
//     return item;
//   }
//
//   status.textContent = visible.length === 0 ? 'Aramanızla eşleşen kimse yok.' : `${visible.length} kişi gösteriliyor`;
//
// JSX hatırlatmaları: `class` değil `className`. { } içinde yalnızca ifadeler: if deyimi değil, ternary.
import { initials, type Member } from '../../shared/team';

/** TODO: yukarıdaki renderMember'ın ürettiği <li>'nin aynısı. */
export function MemberCard({ member }: { member: Member }) {
  return <li>{member.name}</li>;
}

/**
 * TODO: 1. gündekiyle aynı metni gösteren bir durum satırı (<p role="status">), ardından
 * her kişi için bir MemberCard içeren bir <ul className="list">.
 */
export function MemberList({ members }: { members: Member[] }) {
  return <ul className="list">{members.length}</ul>;
}
