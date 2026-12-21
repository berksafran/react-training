import type { ComponentProps } from 'react';
import { expectTypeOf, test } from 'vitest';
import type { Member } from '../../shared/team';
import type { FavoriteCount } from './FavoriteCount';
import type { Header } from './Header';
import type { Layout } from './Layout';
import type { MemberCard } from './MemberCard';
import type { MemberList } from './MemberList';

test('aradaki bileşenler artık favori taşımıyor', () => {
  expectTypeOf<ComponentProps<typeof Layout>>().toEqualTypeOf<{ members: Member[] }>();
  expectTypeOf<ComponentProps<typeof MemberList>>().toEqualTypeOf<{ members: Member[] }>();
  expectTypeOf<Parameters<typeof Header>>().toEqualTypeOf<[]>();
});

test('favorileri kullanan bileşenler onları Context’ten okuyor', () => {
  expectTypeOf<ComponentProps<typeof MemberCard>>().toEqualTypeOf<{ member: Member }>();
  expectTypeOf<Parameters<typeof FavoriteCount>>().toEqualTypeOf<[]>();
});
