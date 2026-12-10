// Mini uygulama bilerek "eski" yöntemle yazıldı: DOM elle güncelleniyor (imperative).
// Yalnızca getVisibleMembers sizin. Bu dosyanın ne kadarının DOM'u güncel tutmakla uğraştığı dikkat çekici;
// yarın tam olarak bu kısmı React devralacak.
import { getVisibleMembers } from './visible-members.js';

const form = document.querySelector('#controls');
const list = document.querySelector('#list');
const status = document.querySelector('#status');

let members = [];

function readState() {
  const data = new FormData(form);
  return {
    query: String(data.get('query') ?? ''),
    department: String(data.get('department') ?? 'Tümü'),
    sort: data.get('sort') === 'desc' ? 'desc' : 'asc',
    onlyActive: data.get('onlyActive') === 'on',
  };
}

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
}

function renderMember(member) {
  const item = document.createElement('li');
  item.className = member.isActive ? 'card' : 'card inactive';

  const avatar = document.createElement('span');
  avatar.className = 'avatar';
  avatar.textContent = initials(member.name);

  const body = document.createElement('div');
  const name = document.createElement('h2');
  name.textContent = member.name;
  const title = document.createElement('p');
  title.textContent = `${member.title} · ${member.address?.city ?? 'Şehir yok'}`;
  body.append(name, title);

  const tag = document.createElement('span');
  tag.className = 'tag';
  tag.textContent = member.department;

  item.append(avatar, body, tag);
  return item;
}

function render() {
  let visible;
  try {
    visible = getVisibleMembers(members, readState());
  } catch (error) {
    status.className = 'status error';
    status.textContent = `getVisibleMembers çalışmadı: ${error.message}`;
    list.replaceChildren();
    return;
  }
  status.className = 'status';
  status.textContent = visible.length === 0 ? 'Aramanızla eşleşen kimse yok.' : `${visible.length} kişi gösteriliyor`;
  list.replaceChildren(...visible.map(renderMember));
}

function showError(message) {
  status.className = 'status error';
  status.textContent = message;
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.textContent = 'Tekrar dene';
  retry.addEventListener('click', load);
  status.append(retry);
  list.replaceChildren();
}

// Bilerek kendi içinde yazıldı (05'i kullanmıyor): 05 bitmemiş olsa da uygulama çalışır.
async function loadMembers(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function load() {
  status.className = 'status';
  status.textContent = 'Ekip yükleniyor…';
  list.replaceChildren();
  const fail = new FormData(form).get('simulateError') === 'on' ? '&fail=500' : '';
  try {
    members = await loadMembers(`/api/members?delay=600${fail}`);
    render();
  } catch (error) {
    showError(`Ekip yüklenemedi (${error.message}).`);
  }
}

form.addEventListener('input', (event) => {
  if (event.target.name === 'simulateError') return;
  render();
});
form.addEventListener('change', (event) => {
  if (event.target.name === 'simulateError') load();
});
form.addEventListener('submit', (event) => event.preventDefault());

load();
