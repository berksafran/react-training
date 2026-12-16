type Node = { depth: number; tag: string; text?: string };

const BEFORE: Node[] = [
  { depth: 0, tag: 'li.card' },
  { depth: 1, tag: 'h2', text: 'Ayşe Yılmaz' },
  { depth: 1, tag: 'span.tag', text: 'Frontend' },
  { depth: 1, tag: 'button', text: '☆' },
];

const AFTER: Node[] = BEFORE.map((node) => (node.tag === 'button' ? { ...node, text: '★' } : node));

const CHANGED = 3;

const CAPTIONS = [
  'Ekranda kart var. React, aynı kartın bir ağaç hâlini bellekte de tutuyor: Virtual DOM.',
  'Yıldıza tıklandı, state değişti. React bileşeni yeniden çalıştırıp yeni bir ağaç üretiyor. Henüz tarayıcıya dokunulmadı.',
  'İki ağaç düğüm düğüm karşılaştırılıyor. Tek fark: butonun metni.',
  'Tarayıcıya yalnızca bu fark yazılıyor. Kartın geri kalanı olduğu gibi duruyor.',
];

function Tree({ nodes, marks }: { nodes: Node[]; marks?: boolean }) {
  return (
    <ul className="vd-tree">
      {nodes.map((node, index) => {
        const changed = index === CHANGED;
        const state = marks ? (changed ? 'is-diff' : 'is-same') : '';
        return (
          <li key={node.tag} className={`vd-node ${state}`} style={{ paddingLeft: node.depth * 22 }}>
            <code>{node.tag}</code>
            {node.text && <span className="vd-text">{node.text}</span>}
            {marks && <span className="vd-mark">{changed ? 'farklı' : 'aynı'}</span>}
          </li>
        );
      })}
    </ul>
  );
}

function Pane({ title, hidden, children }: { title: string; hidden?: boolean; children: React.ReactNode }) {
  return (
    <section className={`vd-pane${hidden ? ' is-hidden' : ''}`}>
      <p className="vd-title">{title}</p>
      {children}
    </section>
  );
}

/** Step 0: the current tree. 1: a new tree after a state change. 2: the two trees compared. 3: only the diff reaches the DOM. */
export function VirtualDomDemo({ step }: { step: number }) {
  const patched = step >= 3;
  return (
    <div className="vd-demo">
      <div className="vd-panes">
        <Pane title="Önceki ağaç (Virtual DOM)">
          <Tree nodes={BEFORE} />
        </Pane>
        <Pane title="Yeni ağaç" hidden={step < 1}>
          <Tree nodes={AFTER} marks={step >= 2} />
        </Pane>
        <Pane title="Tarayıcıdaki DOM">
          <div className="vd-dom">
            <p className="vd-dom-name">Ayşe Yılmaz</p>
            <p className="vd-dom-tag">Frontend</p>
            <button
              key={patched ? 'after' : 'before'}
              type="button"
              tabIndex={-1}
              className={`vd-dom-star${patched ? ' is-patched' : ''}`}
            >
              {patched ? '★' : '☆'}
            </button>
          </div>
        </Pane>
      </div>
      <p className="vd-caption" key={step}>
        {CAPTIONS[step]}
      </p>
    </div>
  );
}
