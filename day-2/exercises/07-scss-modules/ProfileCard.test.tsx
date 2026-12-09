import { render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { team, type Member } from '../../shared/team';
import { ProfileCard } from './ProfileCard';
import styles from './ProfileCard.module.scss';

const ayse = team.find((m) => m.id === 'm01') as Member;
// Stil dosyası // yorumları çıkarılmış hâliyle: yalnızca bir yorumda geçen kural sayılmasın.
const source = readFileSync(join(import.meta.dirname, 'ProfileCard.module.scss'), 'utf8').replace(/\/\/.*$/gm, '');

describe('ProfileCard.module.scss', () => {
  it.each(['card', 'inactive', 'avatar', 'name', 'title'])('.%s sınıfını tanımlar', (name) => {
    expect(styles[name]).toEqual(expect.any(String));
  });

  it('ekip kurallarına uyar: @use var, @import ve !important yok', () => {
    expect(source).toMatch(/@use ['"](\.\.\/)?design['"]/);
    expect(source).not.toMatch(/@import/);
    expect(source).not.toMatch(/!important/);
  });

  it('design klasöründeki bir mixin’i kullanır', () => {
    expect(source).toMatch(/@include d\.(focus-ring|truncate)/);
  });
});

describe('ProfileCard', () => {
  it('modülün sınıflarını kullanır', () => {
    render(<ProfileCard member={ayse} />);
    const card = screen.getByRole('article', { name: 'Ayşe Yılmaz' });
    expect(card).toHaveClass(styles.card!);
    expect(card).not.toHaveClass('card');
    expect(screen.getByRole('heading', { name: 'Ayşe Yılmaz' })).toHaveClass(styles.name!);
    expect(screen.getByText('Kıdemli Frontend Geliştirici')).toHaveClass(styles.title!);
  });

  it('pasif kişinin kartına inactive sınıfını da ekler', () => {
    const { rerender } = render(<ProfileCard member={ayse} />);
    expect(screen.getByRole('article')).not.toHaveClass(styles.inactive!);
    rerender(<ProfileCard member={{ ...ayse, isActive: false }} />);
    expect(screen.getByRole('article')).toHaveClass(styles.card!, styles.inactive!);
  });
});
