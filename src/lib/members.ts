import "server-only";

/**
 * Members directory data.
 *
 * Replace getMembers() with a call to the members API. Only list people who have
 * consented to appear in the public directory. Never add sample profiles.
 */

export type Member = {
  id: string;
  name: string;
  batch: number; // graduating year
  department: string;
  role: string; // current profession
  organisation?: string;
  location: string; // city, country
  photo?: string;
};

export async function getMembers(): Promise<Member[]> {
  return [];
}
