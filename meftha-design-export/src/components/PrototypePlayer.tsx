import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  ArrowLeft,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Monitor,
  Square,
} from 'lucide-react';
import { CanvasNode, PrototypeTransition } from '../types/studio';
import { getShadowCss, hexToRgba } from '../utils/geometry';

interface PrototypePlayerProps {
  isOpen: boolean;
  onClose: () => void;
  nodes: CanvasNode[];
  initialFrameId?: string | null;
}

export const PrototypePlayer: React.FC<PrototypePlayerProps> = ({
  isOpen,
  onClose,
  nodes,
  initialFrameId,
}) => {
  const frames = useMemo(
    () => nodes.filter((n) => n.type === 'frame' && n.visible),
    [nodes]
  );

  const defaultStartId = useMemo(() => {
    if (initialFrameId && frames.some((f) => f.id === initialFrameId)) {
      return initialFrameId;
    }
    const flowStart = frames.find((f) => f.isFlowStart);
    return flowStart?.id || frames[0]?.id || '';
  }, [frames, initialFrameId]);

  const [history, setHistory] = useState<string[]>([defaultStartId]);
  const [overlayFrameId, setOverlayFrameId] = useState<string | null>(null);
  const [transition, setTransition] = useState<PrototypeTransition>('dissolve');
  const [flashHotspots, setFlashHotspots] = useState(false);
  const [bezelMode, setBezelMode] = useState<'auto' | 'none'>('auto');
  const [viewportSize, setViewportSize] = useState({ w: 1200, h: 800 });

  useEffect(() => {
    if (isOpen) {
      setHistory([defaultStartId]);
      setOverlayFrameId(null);
    }
  }, [isOpen, defaultStartId]);

  useEffect(() => {
    const updateSize = () => {
      setViewportSize({ w: window.innerWidth, h: window.innerHeight });
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (overlayFrameId) setOverlayFrameId(null);
        else onClose();
      }
      if (e.key === 'ArrowLeft') {
        const idx = frames.findIndex((f) => f.id === history[history.length - 1]);
        if (idx > 0) {
          setTransition('slide-right');
          setHistory((h) => [...h, frames[idx - 1].id]);
        }
      }
      if (e.key === 'ArrowRight') {
        const idx = frames.findIndex((f) => f.id === history[history.length - 1]);
        if (idx >= 0 && idx < frames.length - 1) {
          setTransition('slide-left');
          setHistory((h) => [...h, frames[idx + 1].id]);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, frames, history, overlayFrameId, onClose]);

  if (!isOpen || frames.length === 0) return null;

  const currentFrameId = history[history.length - 1] || frames[0].id;
  const activeFrame = frames.find((f) => f.id === currentFrameId) || frames[0];
  const activeIndex = frames.findIndex((f) => f.id === activeFrame.id);

  // Calculate scale so any mobile or desktop artboard fits crisply inside the theater
  const maxW = viewportSize.w - 96;
  const maxH = viewportSize.h - 150;
  const scale = Math.min(1, maxW / activeFrame.width, maxH / activeFrame.height);

  const handleInteraction = (node: CanvasNode) => {
    const inter = node.interaction;
    if (!inter || inter.action === 'none') return;

    if (inter.action === 'back') {
      if (overlayFrameId) {
        setOverlayFrameId(null);
      } else if (history.length > 1) {
        setTransition('slide-right');
        setHistory((prev) => prev.slice(0, -1));
      }
      return;
    }

    if (inter.action === 'overlay' && inter.targetFrameId) {
      setOverlayFrameId(inter.targetFrameId);
      return;
    }

    if (inter.action === 'navigate' && inter.targetFrameId) {
      setOverlayFrameId(null);
      setTransition(inter.transition || 'dissolve');
      setHistory((prev) => [...prev, inter.targetFrameId!]);
    }
  };

  const triggerHotspotHint = () => {
    setFlashHotspots(true);
    setTimeout(() => setFlashHotspots(false), 550);
  };

  const renderInteractiveFrame = (frame: CanvasNode) => {
    const children = nodes.filter((n) => n.parentId === frame.id && n.visible);
    const isPhone = frame.width <= 460 && frame.height >= 640;

    return (
      <div
        onClick={triggerHotspotHint}
        style={{
          width: frame.width,
          height: frame.height,
          backgroundColor:
            frame.fill === 'transparent'
              ? '#FFFFFF'
              : hexToRgba(frame.fill, frame.fillOpacity),
          borderRadius: `${frame.cornerRadius}px`,
          overflow: 'hidden',
          boxShadow: '0 30px 70px rgba(0,0,0,0.45)',
        }}
        className={`relative shrink-0 ${
          bezelMode === 'auto' && isPhone
            ? 'ring-8 ring-zinc-800'
            : bezelMode === 'auto'
              ? 'ring-1 ring-zinc-700'
              : ''
        }`}
      >
        {children.map((child) => {
          const hasLink =
            child.interaction && child.interaction.action !== 'none';
          const bg =
            child.fill === 'transparent'
              ? 'transparent'
              : hexToRgba(child.fill, child.fillOpacity);
          const border =
            child.strokeWidth > 0 && child.stroke !== 'transparent'
              ? `${child.strokeWidth}px solid ${child.stroke}`
              : 'none';
          const radius =
            child.type === 'ellipse' || child.type === 'badge'
              ? '9999px'
              : `${child.cornerRadius}px`;

          const fontClass =
            child.fontFamily === 'Playfair Display'
              ? 'font-canvas-serif'
              : child.fontFamily === 'JetBrains Mono'
                ? 'font-code'
                : child.fontFamily === 'Plus Jakarta Sans'
                  ? 'font-ui'
                  : 'font-canvas-sans';

          const isControl =
            child.type === 'button' ||
            child.type === 'input' ||
            child.type === 'badge';

          return (
            <div
              key={child.id}
              onClick={(e) => {
                if (hasLink && child.interaction?.trigger !== 'hover') {
                  e.stopPropagation();
                  handleInteraction(child);
                }
              }}
              onMouseEnter={() => {
                if (hasLink && child.interaction?.trigger === 'hover') {
                  handleInteraction(child);
                }
              }}
              style={{
                position: 'absolute',
                left: child.x,
                top: child.y,
                width: child.width,
                height: child.height,
                transform: child.rotation ? `rotate(${child.rotation}deg)` : undefined,
                opacity: child.opacity,
              }}
              className={`${
                hasLink
                  ? 'cursor-pointer transition-transform duration-150 hover:scale-[1.015] active:scale-[0.985]'
                  : ''
              } ${
                hasLink && flashHotspots
                  ? 'ring-3 ring-blue-400 ring-offset-2 ring-offset-transparent'
                  : ''
              }`}
            >
              {child.type === 'line' ? (
                <div className="w-full h-full flex items-center">
                  <div
                    className="w-full"
                    style={{
                      height: `${Math.max(1, child.strokeWidth || 2)}px`,
                      backgroundColor:
                        child.stroke === 'transparent' ? '#71717A' : child.stroke,
                    }}
                  />
                </div>
              ) : child.type === 'text' ? (
                <div
                  style={{
                    fontSize: `${child.fontSize || 16}px`,
                    fontWeight: child.fontWeight || 500,
                    lineHeight: child.lineHeight || 1.35,
                    letterSpacing: child.letterSpacing
                      ? `${child.letterSpacing}em`
                      : undefined,
                    textAlign: child.textAlign || 'left',
                    color: child.textColor || '#09090B',
                    whiteSpace: 'pre-wrap',
                  }}
                  className={`w-full h-full ${fontClass}`}
                >
                  {child.text}
                </div>
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: bg,
                    border,
                    borderRadius: radius,
                    boxShadow: getShadowCss(child.shadow),
                  }}
                  className={
                    isControl
                      ? `flex items-center ${
                          child.type === 'input'
                            ? 'justify-start px-3.5'
                            : 'justify-center px-3'
                        } ${fontClass}`
                      : ''
                  }
                >
                  {isControl && (
                    <span
                      style={{
                        fontSize: `${child.fontSize || 14}px`,
                        fontWeight: child.fontWeight || 600,
                        color: child.textColor || '#FFFFFF',
                      }}
                      className="truncate"
                    >
                      {child.text}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const overlayFrame = overlayFrameId
    ? frames.find((f) => f.id === overlayFrameId)
    : null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-zinc-950 text-zinc-100 select-none">
      {/* Theater Header */}
      <div className="h-12 shrink-0 flex items-center justify-between px-4 border-b border-zinc-800 bg-zinc-950/90">
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={history.length <= 1}
            onClick={() => {
              setTransition('slide-right');
              setHistory((h) => h.slice(0, -1));
            }}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded bg-zinc-900 hover:bg-zinc-800 disabled:opacity-35 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </button>
          <button
            type="button"
            onClick={() => {
              setOverlayFrameId(null);
              setHistory([defaultStartId]);
            }}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded bg-zinc-900 hover:bg-zinc-800 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restart
          </button>
        </div>

        <div className="text-xs font-medium text-zinc-300 truncate max-w-xs">
          {activeFrame.name}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setBezelMode((b) => (b === 'auto' ? 'none' : 'auto'))}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300"
            title="Toggle device frame border"
          >
            {bezelMode === 'auto' ? (
              activeFrame.width <= 460 ? (
                <Smartphone className="w-3.5 h-3.5" />
              ) : (
                <Monitor className="w-3.5 h-3.5" />
              )
            ) : (
              <Square className="w-3.5 h-3.5" />
            )}
            {bezelMode === 'auto' ? 'Device Frame' : 'Clean Frame'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded bg-zinc-800 hover:bg-zinc-700 text-white"
          >
            <X className="w-3.5 h-3.5" />
            Close
          </button>
        </div>
      </div>

      {/* Interactive Stage */}
      <div className="flex-1 flex items-center justify-center overflow-hidden relative">
        <div
          key={`${activeFrame.id}_${history.length}`}
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
            animation:
              transition === 'dissolve'
                ? 'protoFade 200ms cubic-bezier(0.16, 1, 0.3, 1)'
                : transition === 'slide-left'
                  ? 'protoSlideLeft 220ms cubic-bezier(0.16, 1, 0.3, 1)'
                  : transition === 'slide-right'
                    ? 'protoSlideRight 220ms cubic-bezier(0.16, 1, 0.3, 1)'
                    : undefined,
          }}
        >
          {renderInteractiveFrame(activeFrame)}
        </div>

        {overlayFrame && (
          <div
            onClick={() => setOverlayFrameId(null)}
            className="absolute inset-0 bg-black/50 flex items-center justify-center z-20"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{ transform: `scale(${scale * 0.9})` }}
            >
              {renderInteractiveFrame(overlayFrame)}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Screen Stepper */}
      <div className="h-12 shrink-0 flex items-center justify-center gap-4 border-t border-zinc-800 bg-zinc-950/90 text-xs text-zinc-400">
        <button
          type="button"
          disabled={activeIndex <= 0}
          onClick={() => {
            if (activeIndex > 0) {
              setTransition('slide-right');
              setHistory((h) => [...h, frames[activeIndex - 1].id]);
            }
          }}
          className="p-1.5 rounded hover:bg-zinc-800 disabled:opacity-30"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="font-code tabular-nums">
          {activeIndex + 1} / {frames.length}
        </span>
        <button
          type="button"
          disabled={activeIndex >= frames.length - 1}
          onClick={() => {
            if (activeIndex < frames.length - 1) {
              setTransition('slide-left');
              setHistory((h) => [...h, frames[activeIndex + 1].id]);
            }
          }}
          className="p-1.5 rounded hover:bg-zinc-800 disabled:opacity-30"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
        <span className="hidden sm:inline text-zinc-500">
          · Click interactive buttons or press ← / → keys
        </span>
      </div>

      <style>{`
        @keyframes protoFade {
          from { opacity: 0.45; }
          to { opacity: 1; }
        }
        @keyframes protoSlideLeft {
          from { opacity: 0.6; transform: scale(${scale}) translateX(48px); }
          to { opacity: 1; transform: scale(${scale}) translateX(0); }
        }
        @keyframes protoSlideRight {
          from { opacity: 0.6; transform: scale(${scale}) translateX(-48px); }
          to { opacity: 1; transform: scale(${scale}) translateX(0); }
        }
      `}</style>
    </div>
  );
};
