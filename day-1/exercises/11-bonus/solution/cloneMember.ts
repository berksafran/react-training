import type { Member } from '../../../shared/team';

/** Derin kopya: kopyanın iç içe adresini değiştirmek orijinale dokunmamalı. */
export function cloneMember(member: Member): Member {
  return structuredClone(member);
}
