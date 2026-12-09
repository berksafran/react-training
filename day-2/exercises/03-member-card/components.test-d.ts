import type { ReactElement, ReactNode } from 'react';
import { describe, expectTypeOf, it } from 'vitest';
import type { MemberCardProps } from './MemberCard';
import type { PanelProps } from './Panel';

describe('props tipleri', () => {
  it('MemberCard: onSelect bir id alır ve bir şey döndürmez', () => {
    expectTypeOf<MemberCardProps['onSelect']>().toEqualTypeOf<(id: string) => void>();
  });

  it('MemberCard: children isteğe bağlıdır ve React’in çizebildiği her şeyi kabul eder', () => {
    expectTypeOf<MemberCardProps>().toHaveProperty('children');
    expectTypeOf<'metin'>().toExtend<MemberCardProps['children']>();
    expectTypeOf<null>().toExtend<MemberCardProps['children']>();
  });

  it('Panel: icon yalnızca bir JSX elementi kabul eder, düz metni reddeder', () => {
    expectTypeOf<PanelProps['icon']>().toEqualTypeOf<ReactElement>();
    expectTypeOf<'★'>().not.toExtend<PanelProps['icon']>();
  });

  it('Panel: children her şeyi kabul eder', () => {
    expectTypeOf<PanelProps['children']>().toEqualTypeOf<ReactNode>();
  });
});
