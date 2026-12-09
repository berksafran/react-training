// Bu lab'in yerine geçtiği "eski" modül. Yıllardır canlıda çalışıyor.
// Önce okunup sorunları listelenir; yeni sürüm ../team.ts dosyasına yazılır.
// Bu dosya düzeltilmiyor: linter'ın onun hakkında ne düşündüğü `npm run day1:legacy-lint` ile görülebilir.

var ROLE_NAMES = { engineer: 'Mühendis', designer: 'Tasarımcı', manager: 'Yönetici', product: 'Ürün Yöneticisi' };

export function buildDirectory(list) {
  var result = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    if (!item) continue;
    item.name = item.name.trim();
    if (!item.department) {
      item.department = 'Atanmamış';
    }
    item.roleLabel = ROLE_NAMES[item.role];
    result.push(item);
  }
  result.sort(function (a, b) {
    return a.name > b.name ? 1 : -1;
  });
  return result;
}

export function roleLabel(role) {
  var label = ROLE_NAMES[role];
  return label;
}
