const LEAF = "M0 0 C30 -50 110 -50 140 0 C110 50 30 50 0 0 Z";

type Leaf = [x: number, y: number, rotate: number, scale: number, color: string];

const back: Leaf[] = [
  [178, 300, -105, 0.8, "#8fc97f"],
  [222, 300, -75, 0.8, "#8fc97f"],
  [190, 300, -140, 0.7, "#a6d797"],
  [210, 300, -40, 0.7, "#a6d797"],
];

const front: Leaf[] = [
  [200, 300, -90, 1.15, "#5fa052"],
  [200, 300, -125, 1, "#4f8e46"],
  [200, 300, -55, 1, "#4f8e46"],
  [200, 300, -160, 0.85, "#3f7d3d"],
  [200, 300, -20, 0.85, "#3f7d3d"],
];

function Leaves({ list, animated }: { list: Leaf[]; animated: boolean }) {
  return (
    <>
      {list.map(([x, y, r, s, color], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
          <g
            className={animated ? "sway" : undefined}
            style={animated ? { animationDelay: `${i * -0.7}s` } : undefined}
          >
            <path d={LEAF} fill={color} />
          </g>
        </g>
      ))}
    </>
  );
}

export default function PlantArt({
  className,
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="200" cy="384" rx="110" ry="10" fill="#1d4a2c" opacity="0.08" />
      <g data-speed="0.06">
        <Leaves list={back} animated={animated} />
      </g>
      <rect x="122" y="288" width="156" height="18" rx="9" fill="#b57547" />
      <path d="M130 300 H270 L255 370 Q200 382 145 370 Z" fill="#c98b5b" />
      <g data-speed="-0.1">
        <Leaves list={front} animated={animated} />
      </g>
    </svg>
  );
}
