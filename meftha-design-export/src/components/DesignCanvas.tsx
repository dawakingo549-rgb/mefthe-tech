import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  MousePointer2,
  Frame,
  Square,
  Circle,
  Minus,
  Type,
  Hand,
  MessageSquare,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Play,
  CheckCircle2,
  Send,
  X,
} from 'lucide-react';
import {
  CanvasNode,
  CommentThread,
  InspectorTab,
  SnapGuide,
  ToolType,
} from '../types/studio';
import {
  buildNodeMap,
  computeSnapGuides,
  generateId,
  getAbsolutePosition,
  getShadowCss,
  hexToRgba,
} from '../utils/geometry';

interface DesignCanvasProps {
  nodes: CanvasNode[];
  comments: CommentThread[];
  backgroundColor: string;
  selectedIds: string[];
  activeTool: ToolType;
  inspectorTab: InspectorTab;
  showFlows: boolean;
  onSelectTool: (tool: ToolType) => void;
  onSelectIds: (ids: string[]) => void;
  onCommitNodes: (nextNodes: CanvasNode[], recordHistory?: boolean) => void;
  onLiveNodesChange: (nextNodes: CanvasNode[]) => void;
  onAddComment: (x: number, y: number, text: string) => void;
  onReplyComment: (commentId: string, text: string) => void;
  onToggleResolveComment: (commentId: string) => void;
  onDeleteComment: (commentId: string) => void;
  onStartPrototypeFromFrame: (frameId: string) => void;
  onSwitchInspectorTab: (tab: InspectorTab) => void;
}

type ResizeHandle = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';

interface InteractionState {
  mode: 'idle' | 'pan' | 'move' | 'resize' | 'draw' | 'marquee' | 'radius';
  startClientX: number;
  startClientY: number;
  startCanvasX: number;
  startCanvasY: number;
  initialPanX: number;
  initialPanY: number;
  initialNodesSnapshot: CanvasNode[];
  resizeHandle?: ResizeHandle;
  targetId?: string;
  drawRect?: { x: number; y: number; width: number; height: number };
  marqueeRect?: { x: number; y: number; width: number; height: number };
  hasMoved?: boolean;
}

export const DesignCanvas: React.FC<DesignCanvasProps> = ({
  nodes,
  comments,
  backgroundColor,
  selectedIds,
  activeTool,
  inspectorTab,
  showFlows,
  onSelectTool,
  onSelectIds,
  onCommitNodes,
  onLiveNodesChange,
  onAddComment,
  onReplyComment,
  onToggleResolveComment,
  onDeleteComment,
  onStartPrototypeFromFrame,
  onSwitchInspectorTab,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(0.75);
  const [pan, setPan] = useState({ x: 80, y: 60 });
  const [spacePressed, setSpacePressed] = useState(false);
  const [snapGuides, setSnapGuides] = useState<SnapGuide[]>([]);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [textDraft, setTextDraft] = useState('');
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const [newCommentPos, setNewCommentPos] = useState<{ x: number; y: number } | null>(null);
  const [newCommentDraft, setNewCommentDraft] = useState('');
  const [replyDraft, setReplyDraft] = useState('');

  const interactionRef = useRef<InteractionState>({
    mode: 'idle',
    startClientX: 0,
    startClientY: 0,
    startCanvasX: 0,
    startCanvasY: 0,
    initialPanX: 0,
    initialPanY: 0,
    initialNodesSnapshot: nodes,
  });

  const [previewBox, setPreviewBox] = useState<{
    type: 'draw' | 'marquee';
    rect: { x: number; y: number; width: number; height: number };
  } | null>(null);

  const nodeMap = useMemo(() => buildNodeMap(nodes), [nodes]);

  const screenToCanvas = useCallback(
    (clientX: number, clientY: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return { x: 0, y: 0 };
      return {
        x: (clientX - rect.left - pan.x) / zoom,
        y: (clientY - rect.top - pan.y) / zoom,
      };
    },
    [pan.x, pan.y, zoom]
  );

  const fitToScreen = useCallback(() => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || nodes.length === 0) {
      setZoom(1);
      setPan({ x: 100, y: 80 });
      return;
    }

    const topNodes = nodes.filter((n) => n.visible && n.parentId === null);
    const targetList = topNodes.length > 0 ? topNodes : nodes;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const n of targetList) {
      const pos = getAbsolutePosition(n, nodeMap);
      minX = Math.min(minX, pos.x);
      minY = Math.min(minY, pos.y);
      maxX = Math.max(maxX, pos.x + n.width);
      maxY = Math.max(maxY, pos.y + n.height);
    }

    const contentW = Math.max(100, maxX - minX);
    const contentH = Math.max(100, maxY - minY);
    const pad = 96;
    const scaleX = (rect.width - pad * 2) / contentW;
    const scaleY = (rect.height - pad * 2) / contentH;
    const nextZoom = Math.min(1.2, Math.max(0.2, Math.min(scaleX, scaleY)));

    setZoom(nextZoom);
    setPan({
      x: (rect.width - contentW * nextZoom) / 2 - minX * nextZoom,
      y: (rect.height - contentH * nextZoom) / 2 - minY * nextZoom,
    });
  }, [nodes, nodeMap]);

  // Fit on initial mount
  useEffect(() => {
    const timer = setTimeout(() => {
      fitToScreen();
    }, 30);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Spacebar pan listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.code === 'Space' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setSpacePressed(true);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') setSpacePressed(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Wheel zoom & pan
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    if (e.ctrlKey || e.metaKey) {
      const zoomFactor = e.deltaY > 0 ? 0.92 : 1.08;
      const nextZoom = Math.min(3, Math.max(0.15, zoom * zoomFactor));
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const canvasX = (mouseX - pan.x) / zoom;
      const canvasY = (mouseY - pan.y) / zoom;

      setZoom(nextZoom);
      setPan({
        x: mouseX - canvasX * nextZoom,
        y: mouseY - canvasY * nextZoom,
      });
    } else {
      setPan((prev) => ({
        x: prev.x - e.deltaX,
        y: prev.y - e.deltaY,
      }));
    }
  };

  const commitInlineText = () => {
    if (!editingTextId) return;
    const nextNodes = nodes.map((n) =>
      n.id === editingTextId ? { ...n, text: textDraft } : n
    );
    onCommitNodes(nextNodes, true);
    setEditingTextId(null);
  };

  // Hit test helper for finding parent frame under a point
  const findFrameAtPoint = (cx: number, cy: number, excludeIds: Set<string>): CanvasNode | null => {
    const frames = nodes.filter(
      (n) => n.type === 'frame' && n.visible && !excludeIds.has(n.id)
    );
    for (let i = frames.length - 1; i >= 0; i--) {
      const f = frames[i];
      if (cx >= f.x && cx <= f.x + f.width && cy >= f.y && cy <= f.y + f.height) {
        return f;
      }
    }
    return null;
  };

  const handleCanvasPointerDown = (e: React.PointerEvent) => {
    if (editingTextId) {
      commitInlineText();
    }

    const pt = screenToCanvas(e.clientX, e.clientY);

    // Middle click, Spacebar, or Hand tool => Pan
    if (e.button === 1 || spacePressed || activeTool === 'hand') {
      interactionRef.current = {
        mode: 'pan',
        startClientX: e.clientX,
        startClientY: e.clientY,
        startCanvasX: pt.x,
        startCanvasY: pt.y,
        initialPanX: pan.x,
        initialPanY: pan.y,
        initialNodesSnapshot: nodes,
      };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      return;
    }

    // Comment tool => open comment pin creator
    if (activeTool === 'comment') {
      setNewCommentPos({ x: Math.round(pt.x), y: Math.round(pt.y) });
      setNewCommentDraft('');
      setActiveCommentId(null);
      return;
    }

    // Drawing tools
    if (
      activeTool === 'frame' ||
      activeTool === 'rect' ||
      activeTool === 'ellipse' ||
      activeTool === 'line' ||
      activeTool === 'text'
    ) {
      interactionRef.current = {
        mode: 'draw',
        startClientX: e.clientX,
        startClientY: e.clientY,
        startCanvasX: pt.x,
        startCanvasY: pt.y,
        initialPanX: pan.x,
        initialPanY: pan.y,
        initialNodesSnapshot: nodes,
        drawRect: { x: pt.x, y: pt.y, width: 0, height: 0 },
      };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      return;
    }

    // Empty background click with Select tool => start marquee
    onSelectIds([]);
    setActiveCommentId(null);
    setNewCommentPos(null);
    interactionRef.current = {
      mode: 'marquee',
      startClientX: e.clientX,
      startClientY: e.clientY,
      startCanvasX: pt.x,
      startCanvasY: pt.y,
      initialPanX: pan.x,
      initialPanY: pan.y,
      initialNodesSnapshot: nodes,
      marqueeRect: { x: pt.x, y: pt.y, width: 0, height: 0 },
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handleNodePointerDown = (e: React.PointerEvent, node: CanvasNode) => {
    if (spacePressed || activeTool === 'hand') return; // bubble up to canvas pan
    if (activeTool !== 'select') return; // let drawing/comment tools work over frames!

    e.stopPropagation();
    if (editingTextId && editingTextId !== node.id) {
      commitInlineText();
    }
    if (node.locked) {
      onSelectIds([node.id]);
      return;
    }

    const pt = screenToCanvas(e.clientX, e.clientY);
    let nextSelected = selectedIds;

    if (e.shiftKey || e.metaKey || e.ctrlKey) {
      nextSelected = selectedIds.includes(node.id)
        ? selectedIds.filter((id) => id !== node.id)
        : [...selectedIds, node.id];
    } else if (!selectedIds.includes(node.id)) {
      nextSelected = [node.id];
    }

    onSelectIds(nextSelected);

    interactionRef.current = {
      mode: 'move',
      startClientX: e.clientX,
      startClientY: e.clientY,
      startCanvasX: pt.x,
      startCanvasY: pt.y,
      initialPanX: pan.x,
      initialPanY: pan.y,
      initialNodesSnapshot: nodes,
      targetId: node.id,
      hasMoved: false,
    };
    containerRef.current?.setPointerCapture(e.pointerId);
  };

  const handleResizePointerDown = (
    e: React.PointerEvent,
    node: CanvasNode,
    handle: ResizeHandle
  ) => {
    e.stopPropagation();
    const pt = screenToCanvas(e.clientX, e.clientY);
    interactionRef.current = {
      mode: 'resize',
      startClientX: e.clientX,
      startClientY: e.clientY,
      startCanvasX: pt.x,
      startCanvasY: pt.y,
      initialPanX: pan.x,
      initialPanY: pan.y,
      initialNodesSnapshot: nodes,
      resizeHandle: handle,
      targetId: node.id,
      hasMoved: false,
    };
    containerRef.current?.setPointerCapture(e.pointerId);
  };

  const handleRadiusPointerDown = (e: React.PointerEvent, node: CanvasNode) => {
    e.stopPropagation();
    const pt = screenToCanvas(e.clientX, e.clientY);
    interactionRef.current = {
      mode: 'radius',
      startClientX: e.clientX,
      startClientY: e.clientY,
      startCanvasX: pt.x,
      startCanvasY: pt.y,
      initialPanX: pan.x,
      initialPanY: pan.y,
      initialNodesSnapshot: nodes,
      targetId: node.id,
      hasMoved: false,
    };
    containerRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const state = interactionRef.current;
    if (state.mode === 'idle') return;

    if (state.mode === 'pan') {
      const dx = e.clientX - state.startClientX;
      const dy = e.clientY - state.startClientY;
      setPan({
        x: state.initialPanX + dx,
        y: state.initialPanY + dy,
      });
      return;
    }

    const pt = screenToCanvas(e.clientX, e.clientY);
    const dx = pt.x - state.startCanvasX;
    const dy = pt.y - state.startCanvasY;

    if (state.mode === 'draw') {
      const rx = dx >= 0 ? state.startCanvasX : pt.x;
      const ry = dy >= 0 ? state.startCanvasY : pt.y;
      const rw = Math.abs(dx);
      const rh = Math.abs(dy);
      const rect = { x: rx, y: ry, width: rw, height: rh };
      state.drawRect = rect;
      state.hasMoved = rw > 4 || rh > 4;
      setPreviewBox({ type: 'draw', rect });
      return;
    }

    if (state.mode === 'marquee') {
      const rx = dx >= 0 ? state.startCanvasX : pt.x;
      const ry = dy >= 0 ? state.startCanvasY : pt.y;
      const rw = Math.abs(dx);
      const rh = Math.abs(dy);
      const rect = { x: rx, y: ry, width: rw, height: rh };
      state.marqueeRect = rect;
      setPreviewBox({ type: 'marquee', rect });
      return;
    }

    if (state.mode === 'move') {
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
      state.hasMoved = true;

      const snapMap = buildNodeMap(state.initialNodesSnapshot);
      const activeSet = new Set(selectedIds);
      let adjDx = dx;
      let adjDy = dy;

      if (selectedIds.length === 1) {
        const primary = snapMap.get(selectedIds[0]);
        if (primary) {
          const abs = getAbsolutePosition(primary, snapMap);
          const snapResult = computeSnapGuides(
            primary,
            abs.x + dx,
            abs.y + dy,
            state.initialNodesSnapshot,
            snapMap,
            6 / zoom
          );
          adjDx = snapResult.x - abs.x;
          adjDy = snapResult.y - abs.y;
          setSnapGuides(snapResult.guides);
        }
      } else {
        setSnapGuides([]);
      }

      const nextNodes = state.initialNodesSnapshot.map((n) => {
        if (!activeSet.has(n.id)) return n;
        // If both parent and child are selected, only move parent since child is relative
        if (n.parentId && activeSet.has(n.parentId)) return n;
        return {
          ...n,
          x: Math.round(n.x + adjDx),
          y: Math.round(n.y + adjDy),
        };
      });
      onLiveNodesChange(nextNodes);
      return;
    }

    if (state.mode === 'resize' && state.targetId && state.resizeHandle) {
      state.hasMoved = true;
      const orig = state.initialNodesSnapshot.find((n) => n.id === state.targetId);
      if (!orig) return;

      let nx = orig.x;
      let ny = orig.y;
      let nw = orig.width;
      let nh = orig.height;
      const h = state.resizeHandle;

      if (h.includes('e')) nw = Math.max(8, orig.width + dx);
      if (h.includes('s')) nh = Math.max(4, orig.height + dy);
      if (h.includes('w')) {
        const clampedDx = Math.min(dx, orig.width - 8);
        nx = orig.x + clampedDx;
        nw = orig.width - clampedDx;
      }
      if (h.includes('n')) {
        const clampedDy = Math.min(dy, orig.height - 4);
        ny = orig.y + clampedDy;
        nh = orig.height - clampedDy;
      }

      const nextNodes = state.initialNodesSnapshot.map((n) =>
        n.id === orig.id
          ? {
              ...n,
              x: Math.round(nx),
              y: Math.round(ny),
              width: Math.round(nw),
              height: Math.round(nh),
            }
          : n
      );
      onLiveNodesChange(nextNodes);
      return;
    }

    if (state.mode === 'radius' && state.targetId) {
      state.hasMoved = true;
      const orig = state.initialNodesSnapshot.find((n) => n.id === state.targetId);
      if (!orig) return;
      const maxR = Math.floor(Math.min(orig.width, orig.height) / 2);
      const nextR = Math.max(0, Math.min(maxR, Math.round(orig.cornerRadius + (dx + dy) / 2)));
      const nextNodes = state.initialNodesSnapshot.map((n) =>
        n.id === orig.id ? { ...n, cornerRadius: nextR } : n
      );
      onLiveNodesChange(nextNodes);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const state = interactionRef.current;
    if (state.mode === 'idle') return;

    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore if not captured
    }

    if (state.mode === 'draw' && state.drawRect) {
      const r = state.drawRect;
      const dragged = r.width > 8 || r.height > 8;
      const defaultW =
        activeTool === 'frame'
          ? 390
          : activeTool === 'text'
            ? 200
            : activeTool === 'line'
              ? 160
              : 140;
      const defaultH =
        activeTool === 'frame'
          ? 600
          : activeTool === 'text'
            ? 36
            : activeTool === 'line'
              ? 2
              : 100;

      const absX = Math.round(r.x);
      const absY = Math.round(r.y);
      const w = Math.round(dragged ? Math.max(12, r.width) : defaultW);
      const h = Math.round(
        activeTool === 'line'
          ? 2
          : dragged
            ? Math.max(12, r.height)
            : defaultH
      );

      const parentFrame =
        activeTool === 'frame'
          ? null
          : findFrameAtPoint(absX + 4, absY + 4, new Set());

      const relX = parentFrame ? absX - parentFrame.x : absX;
      const relY = parentFrame ? absY - parentFrame.y : absY;

      const newId = generateId(activeTool);
      const newNode: CanvasNode = {
        id: newId,
        parentId: parentFrame ? parentFrame.id : null,
        type:
          activeTool === 'frame'
            ? 'frame'
            : activeTool === 'ellipse'
              ? 'ellipse'
              : activeTool === 'line'
                ? 'line'
                : activeTool === 'text'
                  ? 'text'
                  : 'rect',
        name:
          activeTool === 'frame'
            ? 'New Frame'
            : activeTool === 'ellipse'
              ? 'Ellipse'
              : activeTool === 'line'
                ? 'Divider Line'
                : activeTool === 'text'
                  ? 'Text Layer'
                  : 'Rectangle',
        x: relX,
        y: relY,
        width: w,
        height: h,
        rotation: 0,
        opacity: 1,
        visible: true,
        locked: false,
        fill:
          activeTool === 'frame'
            ? '#FFFFFF'
            : activeTool === 'text' || activeTool === 'line'
              ? 'transparent'
              : '#E4E4E7',
        fillOpacity: 1,
        stroke: activeTool === 'line' ? '#71717A' : 'transparent',
        strokeWidth: activeTool === 'line' ? 2 : 0,
        cornerRadius: activeTool === 'frame' ? 16 : activeTool === 'rect' ? 10 : 0,
        shadow: activeTool === 'frame' ? 'md' : 'none',
        clipContent: activeTool === 'frame' ? true : undefined,
        ...(activeTool === 'text'
          ? {
              text: 'Double-click to edit',
              fontFamily: 'DM Sans' as const,
              fontSize: 18,
              fontWeight: 600 as const,
              textAlign: 'left' as const,
              textColor: parentFrame && parentFrame.fill === '#09090B' ? '#FFFFFF' : '#09090B',
            }
          : {}),
      };

      onCommitNodes([...nodes, newNode], true);
      onSelectIds([newId]);
      onSelectTool('select');
      if (activeTool === 'text') {
        setEditingTextId(newId);
        setTextDraft('Double-click to edit');
      }
    }

    if (state.mode === 'marquee' && state.marqueeRect) {
      const mr = state.marqueeRect;
      if (mr.width > 4 || mr.height > 4) {
        const hits: string[] = [];
        for (const n of nodes) {
          if (!n.visible || n.locked) continue;
          const pos = getAbsolutePosition(n, nodeMap);
          const intersects =
            pos.x < mr.x + mr.width &&
            pos.x + n.width > mr.x &&
            pos.y < mr.y + mr.height &&
            pos.y + n.height > mr.y;
          // Prefer selecting child layers unless marquee encloses top-level frame
          if (intersects) {
            if (n.type === 'frame') {
              const enclosed =
                pos.x >= mr.x &&
                pos.y >= mr.y &&
                pos.x + n.width <= mr.x + mr.width &&
                pos.y + n.height <= mr.y + mr.height;
              if (enclosed) hits.push(n.id);
            } else {
              hits.push(n.id);
            }
          }
        }
        onSelectIds(hits);
      }
    }

    if (state.mode === 'move' && state.hasMoved) {
      // Auto-reparent non-frame single/selected top-level nodes into Frame if dropped inside one
      const activeSet = new Set(selectedIds);
      const currentMap = buildNodeMap(nodes);
      const updated = nodes.map((n) => {
        if (!activeSet.has(n.id) || n.type === 'frame') return n;
        const abs = getAbsolutePosition(n, currentMap);
        const cx = abs.x + n.width / 2;
        const cy = abs.y + n.height / 2;
        const host = findFrameAtPoint(cx, cy, activeSet);
        if (host && host.id !== n.parentId) {
          return {
            ...n,
            parentId: host.id,
            x: Math.round(abs.x - host.x),
            y: Math.round(abs.y - host.y),
          };
        }
        if (!host && n.parentId !== null) {
          return {
            ...n,
            parentId: null,
            x: Math.round(abs.x),
            y: Math.round(abs.y),
          };
        }
        return n;
      });
      onCommitNodes(updated, true);
    } else if (
      (state.mode === 'resize' || state.mode === 'radius') &&
      state.hasMoved
    ) {
      onCommitNodes(nodes, true);
    }

    setSnapGuides([]);
    setPreviewBox(null);
    interactionRef.current.mode = 'idle';
  };

  const renderNodeContent = (node: CanvasNode) => {
    const isEditing = editingTextId === node.id;

    if (node.type === 'line') {
      return (
        <div
          className="w-full h-full flex items-center"
          style={{ opacity: node.opacity }}
        >
          <div
            className="w-full"
            style={{
              height: `${Math.max(1, node.strokeWidth || 2)}px`,
              backgroundColor: node.stroke === 'transparent' ? '#71717A' : node.stroke,
            }}
          />
        </div>
      );
    }

    if (node.type === 'text') {
      const fontClass =
        node.fontFamily === 'Playfair Display'
          ? 'font-canvas-serif'
          : node.fontFamily === 'JetBrains Mono'
            ? 'font-code'
            : node.fontFamily === 'Plus Jakarta Sans'
              ? 'font-ui'
              : 'font-canvas-sans';

      if (isEditing) {
        return (
          <textarea
            autoFocus
            value={textDraft}
            onChange={(e) => setTextDraft(e.target.value)}
            onBlur={commitInlineText}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setEditingTextId(null);
              }
              e.stopPropagation();
            }}
            onClick={(e) => e.stopPropagation()}
            style={{
              fontSize: `${node.fontSize || 16}px`,
              fontWeight: node.fontWeight || 500,
              lineHeight: node.lineHeight || 1.35,
              letterSpacing: node.letterSpacing ? `${node.letterSpacing}em` : undefined,
              textAlign: node.textAlign || 'left',
              color: node.textColor || '#09090B',
            }}
            className={`w-full h-full bg-transparent outline-2 outline-blue-500 resize-none p-0 m-0 ${fontClass}`}
          />
        );
      }

      return (
        <div
          style={{
            opacity: node.opacity,
            fontSize: `${node.fontSize || 16}px`,
            fontWeight: node.fontWeight || 500,
            lineHeight: node.lineHeight || 1.35,
            letterSpacing: node.letterSpacing ? `${node.letterSpacing}em` : undefined,
            textAlign: node.textAlign || 'left',
            color: node.textColor || '#09090B',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}
          className={`w-full h-full select-none ${fontClass}`}
        >
          {node.text}
        </div>
      );
    }

    const bg =
      node.fill === 'transparent' ? 'transparent' : hexToRgba(node.fill, node.fillOpacity);
    const border =
      node.strokeWidth > 0 && node.stroke !== 'transparent'
        ? `${node.strokeWidth}px solid ${node.stroke}`
        : 'none';
    const radius =
      node.type === 'ellipse'
        ? '9999px'
        : node.type === 'badge'
          ? '9999px'
          : `${node.cornerRadius}px`;

    const isControl =
      node.type === 'button' || node.type === 'input' || node.type === 'badge';

    const fontClass =
      node.fontFamily === 'Playfair Display'
        ? 'font-canvas-serif'
        : node.fontFamily === 'JetBrains Mono'
          ? 'font-code'
          : node.fontFamily === 'Plus Jakarta Sans'
            ? 'font-ui'
            : 'font-canvas-sans';

    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: bg,
          border,
          borderRadius: radius,
          boxShadow: getShadowCss(node.shadow),
          opacity: node.opacity,
        }}
        className={
          isControl
            ? `flex items-center ${
                node.type === 'input'
                  ? 'justify-start px-3.5'
                  : node.textAlign === 'left'
                    ? 'justify-start px-4'
                    : node.textAlign === 'right'
                      ? 'justify-end px-4'
                      : 'justify-center px-3'
              } ${fontClass}`
            : ''
        }
      >
        {isControl &&
          (isEditing ? (
            <input
              autoFocus
              value={textDraft}
              onChange={(e) => setTextDraft(e.target.value)}
              onBlur={commitInlineText}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitInlineText();
                if (e.key === 'Escape') setEditingTextId(null);
                e.stopPropagation();
              }}
              onClick={(e) => e.stopPropagation()}
              style={{
                fontSize: `${node.fontSize || 14}px`,
                fontWeight: node.fontWeight || 600,
                color: node.textColor || '#FFFFFF',
                textAlign: node.textAlign || 'center',
              }}
              className="w-full bg-transparent outline-none"
            />
          ) : (
            <span
              style={{
                fontSize: `${node.fontSize || 14}px`,
                fontWeight: node.fontWeight || 600,
                color: node.textColor || '#FFFFFF',
              }}
              className="truncate select-none"
            >
              {node.text}
            </span>
          ))}
      </div>
    );
  };

  const renderSingleNodeTree = (node: CanvasNode) => {
    if (!node.visible) return null;
    const isSelected = selectedIds.includes(node.id);
    const children = nodes.filter((c) => c.parentId === node.id);

    if (node.type === 'frame') {
      return (
        <div
          key={node.id}
          style={{
            position: 'absolute',
            left: node.x,
            top: node.y,
            width: node.width,
            height: node.height,
            transform: node.rotation ? `rotate(${node.rotation}deg)` : undefined,
          }}
        >
          {/* Frame Header Label above artboard (just like Figma) */}
          <div
            onPointerDown={(e) => handleNodePointerDown(e, node)}
            className="absolute -top-7 left-0 flex items-center gap-2 select-none cursor-pointer"
          >
            <span
              className={`text-xs font-medium whitespace-nowrap transition-colors ${
                isSelected ? 'text-blue-400 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {node.name}
            </span>
            {node.isFlowStart && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onStartPrototypeFromFrame(node.id);
                }}
                className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-semibold hover:bg-blue-500 transition-colors"
                title="Preview prototype flow from this screen"
              >
                <Play className="w-2.5 h-2.5 fill-current" />
                Flow
              </button>
            )}
          </div>

          {/* Artboard Body */}
          <div
            onPointerDown={(e) => handleNodePointerDown(e, node)}
            style={{
              width: '100%',
              height: '100%',
              backgroundColor:
                node.fill === 'transparent'
                  ? 'transparent'
                  : hexToRgba(node.fill, node.fillOpacity),
              border:
                node.strokeWidth > 0 && node.stroke !== 'transparent'
                  ? `${node.strokeWidth}px solid ${node.stroke}`
                  : 'none',
              borderRadius: `${node.cornerRadius}px`,
              boxShadow: getShadowCss(node.shadow),
              opacity: node.opacity,
              overflow: node.clipContent ? 'hidden' : 'visible',
            }}
            className="relative"
          >
            {children.map((child) => renderSingleNodeTree(child))}
          </div>
        </div>
      );
    }

    return (
      <div
        key={node.id}
        onPointerDown={(e) => handleNodePointerDown(e, node)}
        onDoubleClick={(e) => {
          if (
            node.type === 'text' ||
            node.type === 'button' ||
            node.type === 'input' ||
            node.type === 'badge'
          ) {
            e.stopPropagation();
            setEditingTextId(node.id);
            setTextDraft(node.text || '');
          }
        }}
        style={{
          position: 'absolute',
          left: node.x,
          top: node.y,
          width: node.width,
          height: node.height,
          transform: node.rotation ? `rotate(${node.rotation}deg)` : undefined,
          cursor: activeTool === 'select' ? 'default' : 'crosshair',
        }}
      >
        {renderNodeContent(node)}
      </div>
    );
  };

  // Prototype Noodles SVG links
  const prototypeLinks = useMemo(() => {
    if (!showFlows && inspectorTab !== 'prototype') return [];
    const links: {
      sourceId: string;
      targetId: string;
      sx: number;
      sy: number;
      tx: number;
      ty: number;
      isSelected: boolean;
    }[] = [];

    for (const n of nodes) {
      if (
        !n.visible ||
        !n.interaction ||
        (n.interaction.action !== 'navigate' && n.interaction.action !== 'overlay') ||
        !n.interaction.targetFrameId
      ) {
        continue;
      }
      const target = nodeMap.get(n.interaction.targetFrameId);
      if (!target || !target.visible) continue;

      const sPos = getAbsolutePosition(n, nodeMap);
      const tPos = getAbsolutePosition(target, nodeMap);

      const sCenterX = sPos.x + n.width / 2;
      const tCenterX = tPos.x + target.width / 2;

      const goingRight = tCenterX >= sCenterX;
      const sx = goingRight ? sPos.x + n.width : sPos.x;
      const sy = sPos.y + n.height / 2;
      const tx = goingRight ? tPos.x : tPos.x + target.width;
      const ty = tPos.y + target.height * 0.35;

      links.push({
        sourceId: n.id,
        targetId: target.id,
        sx,
        sy,
        tx,
        ty,
        isSelected: selectedIds.includes(n.id),
      });
    }
    return links;
  }, [nodes, nodeMap, showFlows, inspectorTab, selectedIds]);

  const singleSelected =
    selectedIds.length === 1 ? nodeMap.get(selectedIds[0]) || null : null;
  const singleAbsPos = singleSelected
    ? getAbsolutePosition(singleSelected, nodeMap)
    : null;

  const tools: { id: ToolType; label: string; key: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'select', label: 'Move', key: 'V', icon: MousePointer2 },
    { id: 'frame', label: 'Frame', key: 'F', icon: Frame },
    { id: 'rect', label: 'Rectangle', key: 'R', icon: Square },
    { id: 'ellipse', label: 'Ellipse', key: 'O', icon: Circle },
    { id: 'line', label: 'Line', key: 'L', icon: Minus },
    { id: 'text', label: 'Text', key: 'T', icon: Type },
    { id: 'hand', label: 'Hand', key: 'H', icon: Hand },
    { id: 'comment', label: 'Comment', key: 'C', icon: MessageSquare },
  ];

  const activeComment = comments.find((c) => c.id === activeCommentId) || null;

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onPointerDown={handleCanvasPointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        backgroundColor,
        backgroundImage:
          'radial-gradient(circle, rgba(161, 161, 170, 0.16) 1px, transparent 1px)',
        backgroundSize: `${Math.max(12, 24 * zoom)}px ${Math.max(12, 24 * zoom)}px`,
        backgroundPosition: `${pan.x}px ${pan.y}px`,
        cursor:
          spacePressed || activeTool === 'hand'
            ? 'grab'
            : activeTool === 'select'
              ? 'default'
              : 'crosshair',
      }}
      className="relative flex-1 h-full overflow-hidden select-none"
    >
      {/* World Space Transform Container */}
      <div
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: '0 0',
        }}
        className="absolute top-0 left-0 will-change-transform"
      >
        {/* Top-level Frames and Floating Nodes */}
        {nodes
          .filter((n) => n.parentId === null)
          .map((node) => renderSingleNodeTree(node))}

        {/* Prototype Noodles SVG Layer */}
        {prototypeLinks.length > 0 && (
          <svg
            style={{ overflow: 'visible' }}
            className="absolute top-0 left-0 w-1 h-1 pointer-events-none z-20"
          >
            <defs>
              <marker
                id="proto-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#3B82F6" />
              </marker>
            </defs>
            {prototypeLinks.map((lnk) => {
              const dist = Math.max(60, Math.abs(lnk.tx - lnk.sx) * 0.45);
              const dir = lnk.tx >= lnk.sx ? 1 : -1;
              const d = `M ${lnk.sx} ${lnk.sy} C ${lnk.sx + dist * dir} ${lnk.sy}, ${lnk.tx - dist * dir} ${lnk.ty}, ${lnk.tx} ${lnk.ty}`;
              return (
                <g
                  key={`${lnk.sourceId}_${lnk.targetId}`}
                  className="pointer-events-auto cursor-pointer"
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    onSelectIds([lnk.sourceId]);
                    onSwitchInspectorTab('prototype');
                  }}
                >
                  <path
                    d={d}
                    fill="none"
                    stroke="transparent"
                    strokeWidth={14 / zoom}
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke={lnk.isSelected ? '#60A5FA' : '#3B82F6'}
                    strokeWidth={(lnk.isSelected ? 3 : 2) / zoom}
                    strokeDasharray={lnk.isSelected ? undefined : `${6 / zoom} ${4 / zoom}`}
                    markerEnd="url(#proto-arrow)"
                  />
                  <circle
                    cx={lnk.sx}
                    cy={lnk.sy}
                    r={4.5 / zoom}
                    fill="#FFFFFF"
                    stroke="#3B82F6"
                    strokeWidth={2 / zoom}
                  />
                </g>
              );
            })}
          </svg>
        )}

        {/* Smart Alignment Snap Guides */}
        {snapGuides.map((g, i) =>
          g.orientation === 'vertical' ? (
            <div
              key={`vg_${i}`}
              style={{
                position: 'absolute',
                left: g.position,
                top: g.start,
                width: `${1 / zoom}px`,
                height: g.end - g.start,
                backgroundColor: '#F43F5E',
              }}
              className="pointer-events-none z-30"
            />
          ) : (
            <div
              key={`hg_${i}`}
              style={{
                position: 'absolute',
                left: g.start,
                top: g.position,
                width: g.end - g.start,
                height: `${1 / zoom}px`,
                backgroundColor: '#F43F5E',
              }}
              className="pointer-events-none z-30"
            />
          )
        )}

        {/* Multi-Selection Outlines */}
        {selectedIds.length > 1 &&
          selectedIds.map((id) => {
            const n = nodeMap.get(id);
            if (!n || !n.visible) return null;
            const pos = getAbsolutePosition(n, nodeMap);
            return (
              <div
                key={`sel_${id}`}
                style={{
                  position: 'absolute',
                  left: pos.x,
                  top: pos.y,
                  width: n.width,
                  height: n.height,
                  border: `${1.5 / zoom}px solid #2563EB`,
                }}
                className="pointer-events-none z-30"
              />
            );
          })}

        {/* Single Selection Bounding Box + 8 Resize Handles + Corner Radius Handle */}
        {singleSelected && singleAbsPos && (
          <div
            style={{
              position: 'absolute',
              left: singleAbsPos.x,
              top: singleAbsPos.y,
              width: singleSelected.width,
              height: singleSelected.height,
              transform: singleSelected.rotation
                ? `rotate(${singleSelected.rotation}deg)`
                : undefined,
              border: `${1.5 / zoom}px solid #2563EB`,
            }}
            className="pointer-events-none z-30"
          >
            {!singleSelected.locked &&
              (
                [
                  { id: 'nw', x: 0, y: 0, cursor: 'nwse-resize' },
                  { id: 'n', x: 0.5, y: 0, cursor: 'ns-resize' },
                  { id: 'ne', x: 1, y: 0, cursor: 'nesw-resize' },
                  { id: 'e', x: 1, y: 0.5, cursor: 'ew-resize' },
                  { id: 'se', x: 1, y: 1, cursor: 'nwse-resize' },
                  { id: 's', x: 0.5, y: 1, cursor: 'ns-resize' },
                  { id: 'sw', x: 0, y: 1, cursor: 'nesw-resize' },
                  { id: 'w', x: 0, y: 0.5, cursor: 'ew-resize' },
                ] as { id: ResizeHandle; x: number; y: number; cursor: string }[]
              ).map((h) => (
                <div
                  key={h.id}
                  onPointerDown={(e) => handleResizePointerDown(e, singleSelected, h.id)}
                  style={{
                    position: 'absolute',
                    left: `${h.x * 100}%`,
                    top: `${h.y * 100}%`,
                    width: `${8 / zoom}px`,
                    height: `${8 / zoom}px`,
                    marginLeft: `${-4 / zoom}px`,
                    marginTop: `${-4 / zoom}px`,
                    borderWidth: `${1.5 / zoom}px`,
                    cursor: h.cursor,
                  }}
                  className="pointer-events-auto bg-white border-blue-600 rounded-[1px]"
                />
              ))}

            {/* Interactive Corner Radius Handle */}
            {!singleSelected.locked &&
              singleSelected.type !== 'ellipse' &&
              singleSelected.type !== 'line' &&
              singleSelected.type !== 'text' &&
              singleSelected.width > 48 &&
              singleSelected.height > 48 && (
                <div
                  onPointerDown={(e) => handleRadiusPointerDown(e, singleSelected)}
                  title="Drag to adjust corner radius"
                  style={{
                    position: 'absolute',
                    left: `${Math.min(24, Math.max(10, singleSelected.cornerRadius + 8))}px`,
                    top: `${Math.min(24, Math.max(10, singleSelected.cornerRadius + 8))}px`,
                    width: `${8 / zoom}px`,
                    height: `${8 / zoom}px`,
                    marginLeft: `${-4 / zoom}px`,
                    marginTop: `${-4 / zoom}px`,
                    borderWidth: `${1.5 / zoom}px`,
                  }}
                  className="pointer-events-auto rounded-full bg-white border-blue-600 cursor-pointer"
                />
              )}

            {/* Live W × H Pill Readout */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: `${-22 / zoom}px`,
                transform: `translateX(-50%) scale(${1 / zoom})`,
                transformOrigin: 'top center',
              }}
              className="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-code tabular-nums whitespace-nowrap"
            >
              {Math.round(singleSelected.width)} × {Math.round(singleSelected.height)}
            </div>
          </div>
        )}

        {/* Draw / Marquee Preview Box */}
        {previewBox && (
          <div
            style={{
              position: 'absolute',
              left: previewBox.rect.x,
              top: previewBox.rect.y,
              width: previewBox.rect.width,
              height: previewBox.rect.height,
              border: `${1.5 / zoom}px ${previewBox.type === 'draw' ? 'solid' : 'dashed'} #3B82F6`,
              backgroundColor: 'rgba(59, 130, 246, 0.12)',
            }}
            className="pointer-events-none z-40"
          >
            {previewBox.type === 'draw' && previewBox.rect.width > 10 && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  bottom: `${-22 / zoom}px`,
                  transform: `scale(${1 / zoom})`,
                  transformOrigin: 'top right',
                }}
                className="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-code tabular-nums whitespace-nowrap"
              >
                {Math.round(previewBox.rect.width)} × {Math.round(previewBox.rect.height)}
              </div>
            )}
          </div>
        )}

        {/* Canvas Comment Pins */}
        {comments.map((cmt, idx) => (
          <div
            key={cmt.id}
            style={{
              position: 'absolute',
              left: cmt.x,
              top: cmt.y,
              transform: `translate(-50%, -100%) scale(${1 / zoom})`,
              transformOrigin: 'bottom center',
            }}
            className="z-40"
          >
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setActiveCommentId(activeCommentId === cmt.id ? null : cmt.id);
                setNewCommentPos(null);
              }}
              className={`w-7 h-7 rounded-full rounded-bl-xs flex items-center justify-center text-xs font-bold shadow-md border-2 border-white transition-transform hover:scale-110 ${
                cmt.resolved
                  ? 'bg-emerald-600 text-white'
                  : activeCommentId === cmt.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-zinc-900 text-white'
              }`}
            >
              {idx + 1}
            </button>
          </div>
        ))}

        {/* New Comment Pin Draft Popover */}
        {newCommentPos && (
          <div
            style={{
              position: 'absolute',
              left: newCommentPos.x,
              top: newCommentPos.y,
              transform: `scale(${1 / zoom})`,
              transformOrigin: 'top left',
            }}
            onPointerDown={(e) => e.stopPropagation()}
            className="z-50 w-64 p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-2xl text-zinc-900 dark:text-zinc-100"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold">Add Design Comment</span>
              <button
                type="button"
                onClick={() => setNewCommentPos(null)}
                className="text-zinc-400 hover:text-zinc-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <textarea
              autoFocus
              rows={2}
              value={newCommentDraft}
              onChange={(e) => setNewCommentDraft(e.target.value)}
              placeholder="Leave feedback on this area..."
              className="w-full p-2 text-xs rounded-md bg-zinc-100 dark:bg-zinc-800 outline-none resize-none"
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === 'Enter' && !e.shiftKey && newCommentDraft.trim()) {
                  e.preventDefault();
                  onAddComment(newCommentPos.x, newCommentPos.y, newCommentDraft.trim());
                  setNewCommentPos(null);
                  onSelectTool('select');
                }
              }}
            />
            <div className="flex justify-end mt-2">
              <button
                type="button"
                disabled={!newCommentDraft.trim()}
                onClick={() => {
                  if (!newCommentDraft.trim()) return;
                  onAddComment(newCommentPos.x, newCommentPos.y, newCommentDraft.trim());
                  setNewCommentPos(null);
                  onSelectTool('select');
                }}
                className="px-3 py-1 text-xs font-semibold rounded-md bg-blue-600 text-white disabled:opacity-40"
              >
                Post
              </button>
            </div>
          </div>
        )}

        {/* Active Comment Thread Popover */}
        {activeComment && (
          <div
            style={{
              position: 'absolute',
              left: activeComment.x + 18 / zoom,
              top: activeComment.y - 30 / zoom,
              transform: `scale(${1 / zoom})`,
              transformOrigin: 'top left',
            }}
            onPointerDown={(e) => e.stopPropagation()}
            className="z-50 w-72 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-2xl text-zinc-900 dark:text-zinc-100 overflow-hidden"
          >
            <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-200 dark:border-zinc-800">
              <span className="text-xs font-semibold">{activeComment.author}</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onToggleResolveComment(activeComment.id)}
                  title={activeComment.resolved ? 'Reopen thread' : 'Resolve thread'}
                  className={`p-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                    activeComment.resolved ? 'text-emerald-500' : 'text-zinc-400'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteComment(activeComment.id);
                    setActiveCommentId(null);
                  }}
                  title="Delete comment"
                  className="p-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-red-500"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="p-3 space-y-2.5 max-h-48 overflow-y-auto studio-scroll">
              <div className="text-xs leading-relaxed">
                <p>{activeComment.text}</p>
                <span className="text-[10px] text-zinc-400">{activeComment.timestamp}</span>
              </div>
              {activeComment.replies.map((rep) => (
                <div
                  key={rep.id}
                  className="pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs"
                >
                  <div className="font-semibold text-[11px]">{rep.author}</div>
                  <p className="text-zinc-600 dark:text-zinc-300 mt-0.5">{rep.text}</p>
                </div>
              ))}
            </div>
            <div className="p-2 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-1.5">
              <input
                type="text"
                value={replyDraft}
                onChange={(e) => setReplyDraft(e.target.value)}
                onKeyDown={(e) => {
                  e.stopPropagation();
                  if (e.key === 'Enter' && replyDraft.trim()) {
                    onReplyComment(activeComment.id, replyDraft.trim());
                    setReplyDraft('');
                  }
                }}
                placeholder="Reply..."
                className="flex-1 px-2 py-1 text-xs rounded bg-zinc-100 dark:bg-zinc-800 outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (!replyDraft.trim()) return;
                  onReplyComment(activeComment.id, replyDraft.trim());
                  setReplyDraft('');
                }}
                className="p-1.5 rounded bg-blue-600 text-white hover:bg-blue-700"
              >
                <Send className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Floating Tool Dock (Figma UI3 style) */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 p-1.5 rounded-xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 shadow-xl"
      >
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => onSelectTool(tool.id)}
              title={`${tool.label} (${tool.key})`}
              className={`relative flex items-center justify-center w-9 h-9 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <Icon className="w-4 h-4" />
            </button>
          );
        })}
      </div>

      {/* Bottom-Right Zoom & Fit HUD */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute bottom-4 right-4 z-30 flex items-center gap-1 p-1 rounded-lg bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 shadow-lg text-xs text-zinc-700 dark:text-zinc-200"
      >
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.15, z - 0.15))}
          title="Zoom out"
          className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setZoom(1)}
          title="Reset to 100%"
          className="px-2 py-1 font-code tabular-nums hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded min-w-[48px] text-center"
        >
          {Math.round(zoom * 100)}%
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(3, z + 0.15))}
          title="Zoom in"
          className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <div className="w-px h-4 bg-zinc-200 dark:bg-zinc-800 mx-0.5" />
        <button
          type="button"
          onClick={fitToScreen}
          title="Fit all frames to screen"
          className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
