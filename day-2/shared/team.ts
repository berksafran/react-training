// The same domain types as day 1, plus the team data typed once for every exercise.
import teamData from '../../data/team.json' with { type: 'json' };
import type { Member } from '../../day-1/shared/team';

export * from '../../day-1/shared/team';

export const team = teamData as Member[];

/** First letters of the first two words, upper-cased the Turkish way: "ilker öztürk" → "İÖ". */
export function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toLocaleUpperCase('tr') ?? '')
    .join('');
}
