import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { team, type Member } from '../../shared/team';
import { MemberCard, MemberList } from './MemberList';

const ayse = team.find((m) => m.id === 'm01') as Member;
const cagla = team.find((m) => m.id === 'm04') as Member;

describe('MemberCard', () => {
  it('ismi h2 başlığı olarak gösterir', () => {
    render(<MemberCard member={ayse} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Ayşe Yılmaz' })).toBeInTheDocument();
  });

  it('baş harfleri Türkçe büyük harfle avatar olarak gösterir', () => {
    const { container } = render(<MemberCard member={cagla} />);
    expect(container.querySelector('.avatar')).toHaveTextContent('ÇŞ');
  });

  it('unvanı ve şehri aynı satırda gösterir', () => {
    render(<MemberCard member={ayse} />);
    expect(screen.getByText('Kıdemli Frontend Geliştirici · İstanbul')).toBeInTheDocument();
  });

  it('şehri olmayan kişide "Şehir yok" yazar', () => {
    const { address: _address, ...withoutAddress } = ayse;
    render(<MemberCard member={withoutAddress} />);
    expect(screen.getByText('Kıdemli Frontend Geliştirici · Şehir yok')).toBeInTheDocument();
  });

  it('departmanı etiket olarak gösterir', () => {
    const { container } = render(<MemberCard member={ayse} />);
    expect(container.querySelector('.tag')).toHaveTextContent('Frontend');
  });

  it('aktif olmayan kişinin kartına inactive sınıfını ekler', () => {
    const { container, rerender } = render(<MemberCard member={ayse} />);
    expect(container.querySelector('li')).toHaveClass('card');
    expect(container.querySelector('li')).not.toHaveClass('inactive');
    rerender(<MemberCard member={{ ...ayse, isActive: false }} />);
    expect(container.querySelector('li')).toHaveClass('card', 'inactive');
  });
});

describe('MemberList', () => {
  it('her kişi için bir kart çizer', () => {
    render(<MemberList members={team} />);
    const list = screen.getByRole('list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(team.length);
  });

  it('kaç kişi gösterildiğini yazar', () => {
    render(<MemberList members={team.slice(0, 3)} />);
    expect(screen.getByRole('status')).toHaveTextContent('3 kişi gösteriliyor');
  });

  it('liste boşsa boş sonuç mesajını yazar', () => {
    render(<MemberList members={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent('Aramanızla eşleşen kimse yok.');
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });
});
