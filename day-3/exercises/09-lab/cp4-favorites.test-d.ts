import type { ComponentProps } from 'react';
import { expectTypeOf, test } from 'vitest';
import type { Member } from '../../shared/team';
import type { MemberCard } from './MemberCard';

test('Kontrol noktası 4: MemberCard favorileri props’tan değil Context’ten okuyor', () => {
  expectTypeOf<ComponentProps<typeof MemberCard>>().toEqualTypeOf<{
    member: Member;
    isSelected: boolean;
    onSelect: (id: string) => void;
  }>();
});
