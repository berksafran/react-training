import { useState } from 'react';

/**
 * The members page as a component tree. Clicking a node puts 'use client' on it: that node and everything it
 * imports become Client Components. The panel shows what ships to the browser and what breaks.
 */

type NodeId = 'page' | 'header' | 'count' | 'filters' | 'list' | 'card' | 'button';

type TreeNode = {
  id: NodeId;
  name: string;
  role: string;
  /** Size of its code in KB, made up but in proportion. */
  kb: number;
  /** Needs the browser: state, events or Context. */
  needsClient?: string;
  /** Reads data on the server: cannot be a Client Component without moving the fetch to the browser. */
  readsData?: boolean;
  children?: NodeId[];
};

const NODES: Record<NodeId, TreeNode> = {
  page: {
    id: 'page',
    name: 'MembersPage',
    role: 'API’den ekibi çeker',
    kb: 6,
    readsData: true,
    children: ['header', 'filters', 'list'],
  },
  header: { id: 'header', name: 'Header', role: 'başlık', kb: 2, children: ['count'] },
  count: { id: 'count', name: 'FavoriteCount', role: 'favori sayısı', kb: 1, needsClient: 'Context okuyor' },
  filters: { id: 'filters', name: 'Filters', role: 'adresi günceller', kb: 3, needsClient: 'onChange, router' },
  list: { id: 'list', name: 'MemberList', role: 'kartları dizer', kb: 2, children: ['card'] },
  card: { id: 'card', name: 'MemberCard × 20', role: 'ad, unvan, departman', kb: 4, children: ['button'] },
  button: { id: 'button', name: 'FavoriteButton', role: 'tıklanır', kb: 1, needsClient: 'onClick, state' },
};

const RIGHT: NodeId[] = ['count', 'filters', 'button'];

/** Every node that becomes a Client Component when `marked` nodes carry 'use client'. */
function clientNodes(marked: Set<NodeId>) {
  const result = new Set<NodeId>();
  const visit = (id: NodeId, inherited: boolean) => {
    const client = inherited || marked.has(id);
    if (client) result.add(id);
    for (const child of NODES[id].children ?? []) visit(child, client);
  };
  visit('page', false);
  return result;
}

export function BoundaryDemo() {
  const [marked, setMarked] = useState<Set<NodeId>>(new Set());
  const client = clientNodes(marked);

  const toggle = (id: NodeId) =>
    setMarked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const shippedKb = [...client].reduce((sum, id) => sum + NODES[id].kb, 0);
  const broken = (Object.values(NODES) as TreeNode[]).filter((node) => node.needsClient && !client.has(node.id));
  const dataInBrowser = client.has('page') || client.has('list');

  const renderNode = (id: NodeId, depth: number): React.ReactNode => {
    const node = NODES[id];
    const isClient = client.has(id);
    const classes = [
      'bd-node',
      isClient ? 'is-client' : 'is-server',
      marked.has(id) && 'is-marked',
      node.needsClient && !isClient && 'is-broken',
    ]
      .filter(Boolean)
      .join(' ');
    return (
      <li key={id}>
        <button
          type="button"
          className={classes}
          style={{ marginLeft: depth * 44, width: 700 - depth * 44 }}
          onClick={() => toggle(id)}
        >
          {marked.has(id) && <code className="bd-directive">'use client'</code>}
          <b>{node.name}</b>
          <span className="bd-role">{node.role}</span>
          <i>{isClient ? 'tarayıcı' : 'sunucu'}</i>
        </button>
        {node.children && <ul>{node.children.map((child) => renderNode(child, depth + 1))}</ul>}
      </li>
    );
  };

  return (
    <div className="bd-demo">
      <div className="bd-tree">
        <ul>{renderNode('page', 0)}</ul>
        <div className="bd-presets">
          <button type="button" onClick={() => setMarked(new Set(['page']))}>
            Hepsi client
          </button>
          <button type="button" onClick={() => setMarked(new Set(RIGHT))}>
            Sınır yaprakta
          </button>
          <button type="button" onClick={() => setMarked(new Set())}>
            Sıfırla
          </button>
        </div>
      </div>
      <div className="bd-report">
        <div className="bd-meter">
          <p>Tarayıcıya giden bileşen kodu</p>
          <b>{shippedKb} KB</b>
          <span style={{ width: `${(shippedKb / 19) * 100}%` }} />
        </div>
        <ul className="bd-findings">
          {broken.map((node) => (
            <li key={node.id} className="is-bad">
              <b>{node.name}</b> sunucuda kaldı ama tarayıcıya ihtiyacı var: {node.needsClient}.
            </li>
          ))}
          {client.has('page') && (
            <li className="is-bad">
              <b>MembersPage</b> tarayıcıda: veri artık sunucuda çekilemiyor, sayfa boş geliyor ve{' '}
              <code>useEffect</code> ile doluyor.
            </li>
          )}
          {dataInBrowser && (
            <li className="is-bad">
              20 kişinin bütün alanları props olarak tarayıcıya gidiyor, ekranda görünmeyen adresler bile.
            </li>
          )}
          {broken.length === 0 && !dataInBrowser && (
            <li className="is-good">Sınır doğru: tarayıcıya yalnızca etkileşimli üç küçük parça gidiyor.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
