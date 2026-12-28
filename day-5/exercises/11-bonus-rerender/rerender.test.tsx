import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { team } from '../../shared/team';
import { mountCounts, renderCounts, resetCounts } from './render-log';
import { TeamBoard } from './TeamBoard';

const frontend = team.filter((member) => member.department === 'Frontend');
const ayse = team[0]!;

const renders = (id: string) => renderCounts.get(id) ?? 0;
const mounts = (id: string) => mountCounts.get(id) ?? 0;
const everyone = (count: (id: string) => number) => team.map((member) => count(member.id));
const times = (value: number, length = team.length) => Array.from({ length }, () => value);

const typeNote = (text: string) => fireEvent.change(screen.getByLabelText('Ekip notu'), { target: { value: text } });
const pickDepartment = (value: string) => fireEvent.change(screen.getByLabelText('Departman'), { target: { value } });
const toggleCompact = () => fireEvent.click(screen.getByRole('checkbox', { name: 'Kompakt görünüm' }));
const rowCheckbox = (name: string) => screen.getByRole('checkbox', { name });

beforeEach(() => resetCounts());

describe('1. adım: satırlar sıfırdan kurulmasın (key)', () => {
  it('görünüm değişince satırlar sıfırdan kurulmaz', () => {
    render(<TeamBoard members={team} />);
    toggleCompact();
    expect(everyone(mounts)).toEqual(times(1));
  });

  it('işaretlenen kişi, görünüm değişince işaretli kalır', () => {
    render(<TeamBoard members={team} />);
    fireEvent.click(rowCheckbox(ayse.name));
    toggleCompact();
    expect(rowCheckbox(ayse.name)).toBeChecked();
  });
});

describe('2. adım: liste tek seferde çizilsin (türetilmiş veri)', () => {
  it('ilk açılışta liste bir kez render olur ve herkes görünür', () => {
    render(<TeamBoard members={team} />);
    expect(renders('list')).toBe(1);
    expect(screen.getByText(`${team.length} kişi`)).toBeInTheDocument();
  });

  it('departman değişince liste bir kez render olur', () => {
    render(<TeamBoard members={team} />);
    resetCounts();
    pickDepartment('Frontend');
    expect(renders('list')).toBe(1);
  });

  it('departman seçince yalnızca o departmandakiler listelenir', () => {
    render(<TeamBoard members={team} />);
    pickDepartment('Frontend');
    expect(screen.getByText(`${frontend.length} kişi`)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(frontend.length);
  });
});

describe('3. adım: not yazmak panoyu render etmesin (state’in yeri)', () => {
  it('nota yazmak panoyu ve listeyi render etmez', () => {
    render(<TeamBoard members={team} />);
    resetCounts();
    typeNote('Cuma toplantısı');
    expect(screen.getByLabelText('Ekip notu')).toHaveValue('Cuma toplantısı');
    expect(renders('board')).toBe(0);
    expect(renders('list')).toBe(0);
  });
});

describe('4. adım: memo işini yapsın (nesne prop)', () => {
  it('departman değişince listede kalan satırlar yeniden render olmaz', () => {
    render(<TeamBoard members={team} />);
    resetCounts();
    pickDepartment('Frontend');
    expect(frontend.map((member) => renders(member.id))).toEqual(times(0, frontend.length));
  });

  it('kompakt görünüm değişince her satır bir kez render olur ve unvanlar gizlenir', () => {
    render(<TeamBoard members={team} />);
    resetCounts();
    toggleCompact();
    expect(everyone(renders)).toEqual(times(1));
    expect(screen.queryByText(ayse.title)).not.toBeInTheDocument();
  });
});
