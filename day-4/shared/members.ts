// In-memory stand-in for a data source, for the exercises that are not about fetching.
// Async on purpose: Server Components read data by awaiting it.
import { team, type Member } from './team';

export async function getMembers(): Promise<Member[]> {
  return team;
}

export async function getMember(id: string): Promise<Member | undefined> {
  return team.find((member) => member.id === id);
}
