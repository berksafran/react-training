import { team, type Department } from '../../../../../shared/team';

// GET /api/search?q=ay&department=Frontend
// Route Handler: Next uygulamasının içindeki küçük bir API. Bu dosyanın adı route.ts, sayfası yok.
//
// Adres çubuğuna herkes her şeyi yazabilir: tarayıcıdan gelen hiçbir değere güvenmeyiz.
// Şu an `as Department` TypeScript'e yalan söylüyor: department=Muhasebe da geçiyor ve boş liste dönüyor.
//
// TODO 1: q verilmişse en az 2 harf olmalı. Değilse 400 ve gövdede
//         { error: { field: 'q', message: 'Aramak için en az 2 harf yazın.' } }
// TODO 2: department verilmişse DEPARTMENTS'tan biri olmalı. Değilse 400, field: 'department',
//         message: 'Bilinmeyen departman: Muhasebe'. `as` yerine 1. günden bir type guard.
// TODO 3: Hata gövdesinin tipini SearchErrorBody olarak yazın; iki hata yanıtı da bu tipte olsun.

export type SearchErrorBody = unknown;

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = params.get('q')?.trim().toLocaleLowerCase('tr') ?? '';
  const department = params.get('department') as Department | null;

  const members = team.filter(
    (member) =>
      (!department || member.department === department) && member.name.toLocaleLowerCase('tr').includes(query),
  );
  return Response.json(members);
}
