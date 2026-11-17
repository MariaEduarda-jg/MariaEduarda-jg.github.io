/**
 * Elemento gráfico decorativo do hero: um pequeno grafo de nós e arestas,
 * referência discreta a dados, redes e modelos. Estático, sem animação contínua.
 */
const nodes = [
  { id: 'a', x: 60, y: 70, r: 4 },
  { id: 'b', x: 170, y: 40, r: 3 },
  { id: 'c', x: 150, y: 140, r: 7, accent: 'green', label: 'nlp' },
  { id: 'd', x: 270, y: 95, r: 5, accent: 'blue', label: 'llm' },
  { id: 'e', x: 300, y: 205, r: 4 },
  { id: 'f', x: 70, y: 215, r: 5, accent: 'blue', label: 'data' },
  { id: 'g', x: 190, y: 255, r: 8, accent: 'green', label: 'software' },
  { id: 'h', x: 345, y: 30, r: 3 },
  { id: 'i', x: 28, y: 140, r: 3 },
  { id: 'j', x: 330, y: 305, r: 3 },
  { id: 'k', x: 105, y: 310, r: 4 },
];

const edges = [
  ['a', 'b'], ['a', 'c'], ['a', 'i'], ['b', 'c'], ['b', 'd'], ['c', 'd'],
  ['c', 'f'], ['c', 'g'], ['d', 'e'], ['d', 'h'], ['e', 'g'], ['e', 'j'],
  ['f', 'i'], ['f', 'g'], ['f', 'k'], ['g', 'k'], ['g', 'j'],
];

const strongEdges = new Set(['c-d', 'c-g', 'f-g', 'd-e', 'e-g']);
const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));

export default function NetworkGraphic() {
  return (
    <svg className="network" viewBox="0 0 400 340" aria-hidden="true" focusable="false">
      <g>
        {edges.map(([from, to]) => {
          const a = byId[from];
          const b = byId[to];
          const key = `${from}-${to}`;
          return (
            <line
              key={key}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className={strongEdges.has(key) ? 'edge edge-strong' : 'edge'}
            />
          );
        })}
      </g>
      <g>
        {nodes.map((node) => (
          <g key={node.id}>
            {node.accent && <circle cx={node.x} cy={node.y} r={node.r + 7} className={`halo halo-${node.accent}`} />}
            <circle cx={node.x} cy={node.y} r={node.r} className={node.accent ? `node node-${node.accent}` : 'node'} />
            {node.label && (
              <text x={node.x + node.r + 10} y={node.y + 4} className="node-label">
                {node.label}
              </text>
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}
