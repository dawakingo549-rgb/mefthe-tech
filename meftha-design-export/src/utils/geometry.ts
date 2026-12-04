import { CanvasNode, ShadowPreset, SnapGuide } from '../types/studio';

export function generateId(prefix = 'node'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Computes absolute canvas coordinates for a node (accounting for parent frame offset).
 */
export function getAbsolutePosition(
  node: CanvasNode,
  nodeMap: Map<string, CanvasNode>
): { x: number; y: number } {
  let x = node.x;
  let y = node.y;
  let currentParentId = node.parentId;
  const visited = new Set<string>([node.id]);

  while (currentParentId) {
    if (visited.has(currentParentId)) break;
    visited.add(currentParentId);
    const parent = nodeMap.get(currentParentId);
    if (!parent) break;
    x += parent.x;
    y += parent.y;
    currentParentId = parent.parentId;
  }

  return { x, y };
}

export function buildNodeMap(nodes: CanvasNode[]): Map<string, CanvasNode> {
  const map = new Map<string, CanvasNode>();
  for (const n of nodes) {
    map.set(n.id, n);
  }
  return map;
}

export function getShadowCss(shadow: ShadowPreset): string {
  switch (shadow) {
    case 'sm':
      return '0 2px 8px rgba(15, 23, 42, 0.08)';
    case 'md':
      return '0 10px 24px -4px rgba(15, 23, 42, 0.14), 0 4px 8px -2px rgba(15, 23, 42, 0.06)';
    case 'lg':
      return '0 24px 48px -12px rgba(15, 23, 42, 0.25), 0 8px 16px -4px rgba(15, 23, 42, 0.10)';
    default:
      return 'none';
  }
}

export function hexToRgba(hex: string, opacity: number): string {
  if (!hex || hex === 'transparent') return 'transparent';
  const clean = hex.replace('#', '');
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }
  return hex;
}

/**
 * Calculates smart snap guides when dragging a node relative to siblings & parent frame.
 */
export function computeSnapGuides(
  movingNode: CanvasNode,
  proposedAbsX: number,
  proposedAbsY: number,
  allNodes: CanvasNode[],
  nodeMap: Map<string, CanvasNode>,
  threshold = 6
): { x: number; y: number; guides: SnapGuide[] } {
  let snappedX = proposedAbsX;
  let snappedY = proposedAbsY;
  const guides: SnapGuide[] = [];

  const movingW = movingNode.width;
  const movingH = movingNode.height;
  const movingCx = proposedAbsX + movingW / 2;
  const movingCy = proposedAbsY + movingH / 2;
  const movingR = proposedAbsX + movingW;
  const movingB = proposedAbsY + movingH;

  // Compare against visible nodes that share same parent or are top-level frames
  const candidates = allNodes.filter(
    (n) =>
      n.id !== movingNode.id &&
      n.visible &&
      (n.parentId === movingNode.parentId || n.id === movingNode.parentId || (movingNode.parentId === null && n.parentId === null))
  );

  let bestDx = threshold + 1;
  let bestDy = threshold + 1;
  let bestXGuide: SnapGuide | null = null;
  let bestYGuide: SnapGuide | null = null;

  for (const cand of candidates) {
    const candPos = getAbsolutePosition(cand, nodeMap);
    const cx = candPos.x;
    const cy = candPos.y;
    const cw = cand.width;
    const ch = cand.height;
    const ccx = cx + cw / 2;
    const ccy = cy + ch / 2;
    const cr = cx + cw;
    const cb = cy + ch;

    const xChecks: [number, number][] = [
      [proposedAbsX, cx],
      [proposedAbsX, cr],
      [movingR, cx],
      [movingR, cr],
      [movingCx, ccx],
    ];

    for (const [mVal, cVal] of xChecks) {
      const diff = cVal - mVal;
      if (Math.abs(diff) < Math.abs(bestDx) && Math.abs(diff) <= threshold) {
        bestDx = diff;
        snappedX = proposedAbsX + diff;
        bestXGuide = {
          orientation: 'vertical',
          position: cVal,
          start: Math.min(proposedAbsY, cy) - 16,
          end: Math.max(movingB, cb) + 16,
        };
      }
    }

    const yChecks: [number, number][] = [
      [proposedAbsY, cy],
      [proposedAbsY, cb],
      [movingB, cy],
      [movingB, cb],
      [movingCy, ccy],
    ];

    for (const [mVal, cVal] of yChecks) {
      const diff = cVal - mVal;
      if (Math.abs(diff) < Math.abs(bestDy) && Math.abs(diff) <= threshold) {
        bestDy = diff;
        snappedY = proposedAbsY + diff;
        bestYGuide = {
          orientation: 'horizontal',
          position: cVal,
          start: Math.min(proposedAbsX, cx) - 16,
          end: Math.max(movingR, cr) + 16,
        };
      }
    }
  }

  if (bestXGuide) guides.push(bestXGuide);
  if (bestYGuide) guides.push(bestYGuide);

  return { x: Math.round(snappedX), y: Math.round(snappedY), guides };
}

/**
 * Generates clean CSS properties string for the Inspect panel.
 */
export function generateNodeCss(node: CanvasNode): string {
  const lines: string[] = [
    `/* ${node.name} */`,
    `width: ${Math.round(node.width)}px;`,
    `height: ${Math.round(node.height)}px;`,
  ];

  if (node.rotation !== 0) {
    lines.push(`transform: rotate(${node.rotation}deg);`);
  }
  if (node.opacity < 1) {
    lines.push(`opacity: ${node.opacity.toFixed(2)};`);
  }

  if (node.type !== 'text' && node.type !== 'line') {
    if (node.fill !== 'transparent' && node.fillOpacity > 0) {
      lines.push(`background: ${node.fillOpacity < 1 ? hexToRgba(node.fill, node.fillOpacity) : node.fill};`);
    }
    if (node.strokeWidth > 0 && node.stroke !== 'transparent') {
      lines.push(`border: ${node.strokeWidth}px solid ${node.stroke};`);
    }
    if (node.type === 'ellipse') {
      lines.push(`border-radius: 9999px;`);
    } else if (node.cornerRadius > 0) {
      lines.push(`border-radius: ${node.cornerRadius}px;`);
    }
  }

  if (node.shadow !== 'none') {
    lines.push(`box-shadow: ${getShadowCss(node.shadow)};`);
  }

  if (node.type === 'text' || node.type === 'button' || node.type === 'input' || node.type === 'badge') {
    lines.push(`font-family: "${node.fontFamily || 'DM Sans'}", sans-serif;`);
    lines.push(`font-size: ${node.fontSize || 14}px;`);
    lines.push(`font-weight: ${node.fontWeight || 500};`);
    if (node.lineHeight) lines.push(`line-height: ${node.lineHeight};`);
    if (node.letterSpacing) lines.push(`letter-spacing: ${node.letterSpacing}em;`);
    if (node.textColor) lines.push(`color: ${node.textColor};`);
  }

  return lines.join('\n');
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Serializes a Frame (with all its nested children) or standalone Node into clean SVG markup.
 */
export function exportNodeToSvg(rootNode: CanvasNode, allNodes: CanvasNode[]): string {
  const children = allNodes.filter((n) => n.parentId === rootNode.id && n.visible);
  const w = Math.max(1, Math.round(rootNode.width));
  const h = Math.max(1, Math.round(rootNode.height));

  const renderSingleNode = (n: CanvasNode, offsetX: number, offsetY: number): string => {
    const x = Math.round(offsetX);
    const y = Math.round(offsetY);
    const nw = Math.round(n.width);
    const nh = Math.round(n.height);
    const fill = n.fill === 'transparent' ? 'none' : hexToRgba(n.fill, n.fillOpacity);
    const stroke = n.strokeWidth > 0 && n.stroke !== 'transparent' ? n.stroke : 'none';
    const sw = n.strokeWidth || 0;
    const opacityAttr = n.opacity < 1 ? ` opacity="${n.opacity}"` : '';

    if (n.type === 'ellipse') {
      return `<ellipse cx="${x + nw / 2}" cy="${y + nh / 2}" rx="${nw / 2}" ry="${nh / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${opacityAttr} />`;
    }

    if (n.type === 'line') {
      return `<line x1="${x}" y1="${y + nh / 2}" x2="${x + nw}" y2="${y + nh / 2}" stroke="${n.stroke || '#3F3F46'}" stroke-width="${Math.max(1, sw)}"${opacityAttr} />`;
    }

    if (n.type === 'text') {
      const fSize = n.fontSize || 16;
      const fWeight = n.fontWeight || 500;
      const tColor = n.textColor || '#18181B';
      const anchor = n.textAlign === 'center' ? 'middle' : n.textAlign === 'right' ? 'end' : 'start';
      const tx = n.textAlign === 'center' ? x + nw / 2 : n.textAlign === 'right' ? x + nw : x;
      const lines = (n.text || '').split('\n');
      const lineStep = fSize * (n.lineHeight || 1.35);
      return `<g${opacityAttr}>${lines
        .map(
          (line, idx) =>
            `<text x="${tx}" y="${y + fSize + idx * lineStep}" fill="${tColor}" font-family="${escapeXml(n.fontFamily || 'DM Sans')}, sans-serif" font-size="${fSize}" font-weight="${fWeight}" text-anchor="${anchor}">${escapeXml(line)}</text>`
        )
        .join('')}</g>`;
    }

    const rx = n.type === 'badge' ? Math.round(nh / 2) : n.cornerRadius;
    const rect = `<rect x="${x}" y="${y}" width="${nw}" height="${nh}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${opacityAttr} />`;

    if (n.type === 'button' || n.type === 'input' || n.type === 'badge') {
      const fSize = n.fontSize || 14;
      const fWeight = n.fontWeight || 600;
      const tColor = n.textColor || '#FFFFFF';
      const anchor = n.type === 'input' ? 'start' : 'middle';
      const tx = n.type === 'input' ? x + 14 : x + nw / 2;
      const ty = y + nh / 2 + fSize * 0.35;
      return `<g>${rect}<text x="${tx}" y="${ty}" fill="${tColor}" font-family="${escapeXml(n.fontFamily || 'DM Sans')}, sans-serif" font-size="${fSize}" font-weight="${fWeight}" text-anchor="${anchor}">${escapeXml(n.text || '')}</text></g>`;
    }

    return rect;
  };

  const rootShape = renderSingleNode(rootNode, 0, 0);
  const childShapes = children.map((c) => renderSingleNode(c, c.x, c.y)).join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none">\n  ${rootShape}\n  ${childShapes}\n</svg>`;
}
