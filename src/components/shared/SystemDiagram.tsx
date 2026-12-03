import { useId } from 'react';

interface SystemDiagramProps {
  nodes: string[];
  caption?: string;
  variant?: 'default' | 'detail';
}

function splitLabel(label: string, maxLen = 14): [string, string?] {
  if (label.length <= maxLen) return [label];
  const words = label.split(' ');
  let line1 = '';
  let i = 0;
  for (; i < words.length; i++) {
    const next = line1 ? `${line1} ${words[i]}` : words[i];
    if (next.length > maxLen && line1) break;
    line1 = next;
  }
  const line2 = words.slice(i).join(' ');
  return line2 ? [line1, line2] : [label];
}

function measureBoxWidth(nodes: string[], variant: 'default' | 'detail'): number {
  let maxChars = 0;
  const maxLen = variant === 'detail' ? 18 : 14;
  for (const node of nodes) {
    const [line1, line2] = splitLabel(node, maxLen);
    maxChars = Math.max(maxChars, line1.length, line2?.length ?? 0);
  }
  if (variant === 'detail') {
    return Math.max(152, Math.min(200, maxChars * 8.5 + 52));
  }
  return Math.max(128, Math.min(160, maxChars * 7.5 + 40));
}

/** Left-to-right flow of labelled boxes with arrows, sized to fit the labels, rendered as SVG. */
export function SystemDiagram({ nodes, caption, variant = 'default' }: SystemDiagramProps) {
  const markerId = useId().replace(/:/g, '');
  const isDetail = variant === 'detail';
  const boxWidth = measureBoxWidth(nodes, variant);
  const boxHeight = isDetail ? 88 : 62;
  const gap = isDetail ? 36 : 30;
  const padding = isDetail ? 28 : 22;
  const fontSizeMain = isDetail ? 15 : 13;
  const fontSizeSub = isDetail ? 14 : 12;
  const labelMaxLen = isDetail ? 18 : 14;
  const totalWidth = padding * 2 + nodes.length * boxWidth + Math.max(0, nodes.length - 1) * gap;
  const svgHeight = boxHeight + padding * 2 + (caption ? 28 : 0);

  return (
    <div className={`w-full overflow-x-auto rounded-[2px] bg-white ${isDetail ? 'p-3' : 'p-2'}`}>
      <svg
        viewBox={`0 0 ${totalWidth} ${svgHeight}`}
        className={`w-full h-auto ${isDetail ? 'min-w-[700px]' : 'min-w-[520px]'}`}
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={caption ?? 'System architecture diagram'}
      >
        <defs>
          <marker id={markerId} markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#6b6b6b" />
          </marker>
        </defs>

        {nodes.map((label, index) => {
          const x = padding + index * (boxWidth + gap);
          const y = padding;
          const cx = x + boxWidth / 2;
          const cy = y + boxHeight / 2;
          const [line1, line2] = splitLabel(label, labelMaxLen);

          return (
            <g key={`${label}-${index}`}>
              <rect
                x={x}
                y={y}
                width={boxWidth}
                height={boxHeight}
                fill="#ffffff"
                stroke="#0696d7"
                strokeWidth="2"
                rx="2"
              />
              <text
                x={cx}
                y={line2 ? cy - 10 : cy}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#3c3c3c"
                fontSize={fontSizeMain}
                fontFamily="Segoe UI, system-ui, sans-serif"
                fontWeight="600"
              >
                {line1}
              </text>
              {line2 && (
                <text
                  x={cx}
                  y={cy + 12}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#3c3c3c"
                  fontSize={fontSizeSub}
                  fontFamily="Segoe UI, system-ui, sans-serif"
                  fontWeight="600"
                >
                  {line2}
                </text>
              )}
              {index < nodes.length - 1 && (
                <line
                  x1={x + boxWidth + 4}
                  y1={cy}
                  x2={x + boxWidth + gap - 4}
                  y2={cy}
                  stroke="#6b6b6b"
                  strokeWidth="2"
                  markerEnd={`url(#${markerId})`}
                />
              )}
            </g>
          );
        })}

        {caption && (
          <text
            x={totalWidth / 2}
            y={svgHeight - 8}
            textAnchor="middle"
            fill="#6b6b6b"
            fontSize={isDetail ? '13' : '12'}
            fontFamily="Segoe UI, system-ui, sans-serif"
            fontWeight="500"
          >
            {caption}
          </text>
        )}
      </svg>
    </div>
  );
}
