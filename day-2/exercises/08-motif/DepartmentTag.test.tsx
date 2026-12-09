import { render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEPARTMENTS } from '../../shared/team';
import { DEPARTMENT_VARIANTS, DepartmentTag } from './DepartmentTag';

// Stil dosyası /* yorumları */ çıkarılmış hâliyle: yalnızca bir yorumda geçen kural sayılmasın.
const css = readFileSync(join(import.meta.dirname, 'department-tag.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

describe('DepartmentTag', () => {
  it.each(DEPARTMENTS)('%s için MotifUI Chip’ini kendi rengiyle çizer', (department) => {
    render(<DepartmentTag department={department} />);
    const chip = screen.getByText(department).closest('.mtf-Chip');
    expect(chip).toBeInTheDocument();
    expect(chip).toHaveClass(`mtf-Chip--${DEPARTMENT_VARIANTS[department as keyof typeof DEPARTMENT_VARIANTS]}`);
    expect(chip).toHaveClass('department-tag');
  });
});

describe('department-tag.css', () => {
  it('katman sırasını tanımlar: önce motif-ui, sonra app', () => {
    expect(css).toMatch(/@layer\s+motif-ui\s*,\s*app\s*;/);
  });

  it('kuralı app katmanının içine yazar', () => {
    expect(css).toMatch(/@layer\s+app\s*\{[\s\S]*\.department-tag/);
  });

  it('!important ve MotifUI’nin iç sınıf adlarını kullanmaz', () => {
    expect(css).not.toMatch(/!important/);
    expect(css).not.toMatch(/\.mtf-/);
  });
});
