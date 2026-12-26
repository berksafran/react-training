import { DEPARTMENTS, team, type Department } from '../../../../../../shared/team';

export type SearchErrorBody = {
  error: { field: 'q' | 'department'; message: string };
};

/** Tarayıcıdan gelen metin gerçekten bir departman mı? Doğruysa TypeScript de artık öyle bilir. */
function isDepartment(value: string): value is Department {
  return DEPARTMENTS.some((department) => department === value);
}

function badRequest(field: SearchErrorBody['error']['field'], message: string) {
  const body: SearchErrorBody = { error: { field, message } };
  return Response.json(body, { status: 400 });
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = params.get('q')?.trim().toLocaleLowerCase('tr') ?? '';
  const department = params.get('department');

  if (params.has('q') && query.length < 2) return badRequest('q', 'Aramak için en az 2 harf yazın.');
  if (department !== null && !isDepartment(department)) {
    return badRequest('department', `Bilinmeyen departman: ${department}`);
  }

  const members = team.filter(
    (member) =>
      (!department || member.department === department) && member.name.toLocaleLowerCase('tr').includes(query),
  );
  return Response.json(members);
}
