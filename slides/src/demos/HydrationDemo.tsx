import { useState } from 'react';

/**
 * The server's HTML next to the browser's first render, for three classic mismatches.
 * Each case can be switched to its fix; mismatching parts are marked and React's verdict is shown.
 */

type Side = { before: string; value: string; after: string };

type Case = {
  key: string;
  label: string;
  code: string;
  fixCode: string;
  server: Side;
  client: Side;
  fixed: { server: Side; client: Side; note: string };
};

const CASES: Case[] = [
  {
    key: 'clock',
    label: 'Saat',
    code: '<time>{new Date().toLocaleTimeString()}</time>',
    fixCode: '<time suppressHydrationWarning>…</time>',
    server: { before: '<time>', value: '09:00:00', after: '</time>' },
    client: { before: '<time>', value: '09:00:02', after: '</time>' },
    fixed: {
      server: { before: '<time>', value: '09:00:00', after: '</time>' },
      client: { before: '<time>', value: '09:00:02', after: '</time>' },
      note: 'Fark bilerek kabul edildi: React yalnızca bu öğe için uyarmıyor, sunucudaki metin kalıyor.',
    },
  },
  {
    key: 'width',
    label: 'Ekran genişliği',
    code: "typeof window !== 'undefined' && innerWidth < 768",
    fixCode: 'useSyncExternalStore(subscribe, () => innerWidth < 768, () => false)',
    server: { before: '<p>', value: 'Masaüstü görünüm', after: '</p>' },
    client: { before: '<p>', value: 'Mobil görünüm', after: '</p>' },
    fixed: {
      server: { before: '<p>', value: 'Masaüstü görünüm', after: '</p>' },
      client: { before: '<p>', value: 'Masaüstü görünüm', after: '</p>' },
      note: 'Hydration sunucunun değeriyle yapılır, hemen ardından React tarayıcıdaki değere geçer: “Mobil görünüm”.',
    },
  },
  {
    key: 'id',
    label: 'Rastgele id',
    code: '`search-${Math.random()}`',
    fixCode: 'useId()',
    server: { before: '<input id="', value: 'search-k3f9a', after: '">' },
    client: { before: '<input id="', value: 'search-x81qe', after: '">' },
    fixed: {
      server: { before: '<input id="', value: '_R_0_', after: '">' },
      client: { before: '<input id="', value: '_R_0_', after: '">' },
      note: 'useId, bileşenin ağaçtaki yerinden üretilir: iki tarafta da aynı.',
    },
  },
];

function Pane({ title, side, mismatch }: { title: string; side: Side; mismatch: boolean }) {
  return (
    <div className="hy-pane">
      <p className="hy-pane-title">{title}</p>
      <code className="hy-html">
        {side.before}
        <mark className={mismatch ? 'is-bad' : 'is-good'}>{side.value}</mark>
        {side.after}
      </code>
    </div>
  );
}

export function HydrationDemo() {
  const [caseKey, setCaseKey] = useState(CASES[0]!.key);
  const [fixed, setFixed] = useState(false);
  const active = CASES.find((candidate) => candidate.key === caseKey) ?? CASES[0]!;
  const server = fixed ? active.fixed.server : active.server;
  const client = fixed ? active.fixed.client : active.client;
  // The clock fix keeps the values different but tells React not to complain about them.
  const silenced = fixed && active.key === 'clock';
  const mismatch = server.value !== client.value && !silenced;

  return (
    <div className="hy-demo">
      <div className="hy-controls">
        <div className="hy-cases" role="group" aria-label="Sebep">
          {CASES.map((candidate) => (
            <button
              key={candidate.key}
              type="button"
              aria-pressed={candidate.key === caseKey}
              onClick={() => {
                setCaseKey(candidate.key);
                setFixed(false);
              }}
            >
              {candidate.label}
            </button>
          ))}
        </div>
        <button type="button" className="hy-fix" aria-pressed={fixed} onClick={() => setFixed(!fixed)}>
          {fixed ? 'Düzeltildi ✓' : 'Düzelt'}
        </button>
      </div>
      <p className="hy-code">
        <code>{fixed ? active.fixCode : active.code}</code>
      </p>
      <div className="hy-panes">
        <Pane title="1. Sunucunun gönderdiği HTML" side={server} mismatch={mismatch} />
        <Pane title="2. Tarayıcının ilk render’ı" side={client} mismatch={mismatch} />
      </div>
      <p className={`hy-verdict ${mismatch ? 'is-bad' : 'is-good'}`}>
        {mismatch
          ? 'Hydration failed: sunucunun HTML’i tarayıcıdakiyle eşleşmiyor. React o bölümü atıp tarayıcıda baştan çiziyor.'
          : silenced
            ? active.fixed.note
            : fixed
              ? `Eşleşti. ${active.fixed.note}`
              : 'Eşleşti: React yalnızca olayları bağlıyor.'}
      </p>
    </div>
  );
}
