import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Tabs } from './Tabs';

/** A small controlled example: the test owns the selected value, like TeamDirectory will. */
function Example({ onChange }: { onChange?: (value: string) => void }) {
  const [value, setValue] = useState('a');
  const change = (next: string) => {
    setValue(next);
    onChange?.(next);
  };
  return (
    <Tabs value={value} onValueChange={change}>
      <Tabs.List label="Örnek sekmeler">
        <Tabs.Tab value="a">Birinci</Tabs.Tab>
        <Tabs.Tab value="b">İkinci</Tabs.Tab>
        <Tabs.Tab value="c">Üçüncü</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="a">Birinci içerik</Tabs.Panel>
      <Tabs.Panel value="b">İkinci içerik</Tabs.Panel>
      <Tabs.Panel value="c">Üçüncü içerik</Tabs.Panel>
    </Tabs>
  );
}

afterEach(() => vi.restoreAllMocks());

describe('Kontrol noktası 1: Tabs', () => {
  it('sekmeler adlandırılmış bir tablist içinde, her biri role="tab"', () => {
    render(<Example />);
    const list = screen.getByRole('tablist', { name: 'Örnek sekmeler' });
    expect(list).toBeInTheDocument();
    expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual(['Birinci', 'İkinci', 'Üçüncü']);
  });

  it('seçili sekme aria-selected="true", diğerleri "false"', () => {
    render(<Example />);
    expect(screen.getByRole('tab', { name: 'Birinci' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'İkinci' })).toHaveAttribute('aria-selected', 'false');
  });

  it('yalnızca seçili sekmenin paneli çizilir ve panel sekmesinin adını taşır', () => {
    render(<Example />);
    expect(screen.getAllByRole('tabpanel')).toHaveLength(1);
    expect(screen.getByRole('tabpanel', { name: 'Birinci' })).toHaveTextContent('Birinci içerik');
    expect(screen.queryByText('İkinci içerik')).not.toBeInTheDocument();
  });

  it('sekme paneline aria-controls ile bağlıdır', () => {
    render(<Example />);
    const panel = screen.getByRole('tabpanel');
    expect(screen.getByRole('tab', { name: 'Birinci' })).toHaveAttribute('aria-controls', panel.id);
  });

  it('bir sekmeye tıklanınca onValueChange çağrılır ve o sekmenin paneli görünür', async () => {
    const onChange = vi.fn();
    render(<Example onChange={onChange} />);
    await userEvent.click(screen.getByRole('tab', { name: 'Üçüncü' }));
    expect(onChange).toHaveBeenCalledWith('c');
    expect(screen.getByRole('tab', { name: 'Üçüncü' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Üçüncü' })).toHaveTextContent('Üçüncü içerik');
  });

  it('iki ayrı Tabs’in id’leri çakışmaz', () => {
    render(
      <>
        <Example />
        <Example />
      </>,
    );
    const ids = screen.getAllByRole('tab').map((tab) => tab.id);
    expect(ids.every(Boolean)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('Tabs dışında kullanılan bir parça anlaşılır bir hata verir', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Tabs.Tab value="a">Yalnız</Tabs.Tab>)).toThrow('Tabs.Tab, <Tabs> içinde kullanılmalı');
  });
});
