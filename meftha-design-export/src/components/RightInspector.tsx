import React, { useState } from 'react';
import {
  AlignLeft,
  AlignCenterHorizontal,
  AlignRight,
  AlignStartVertical,
  AlignCenterVertical,
  AlignEndVertical,
  Copy,
  Trash2,
  Download,
  Check,
  Play,
  ArrowRight,
  Code2,
} from 'lucide-react';
import {
  CanvasNode,
  InspectorTab,
  PrototypeAction,
  PrototypeTransition,
  PrototypeTrigger,
  ShadowPreset,
} from '../types/studio';
import { COLOR_TOKENS, FRAME_PRESETS, FramePreset } from '../data/presets';
import { generateNodeCss } from '../utils/geometry';

interface RightInspectorProps {
  activeTab: InspectorTab;
  onChangeTab: (tab: InspectorTab) => void;
  selectedNodes: CanvasNode[];
  allNodes: CanvasNode[];
  canvasBg: string;
  onChangeCanvasBg: (color: string) => void;
  onUpdateNode: (id: string, patch: Partial<CanvasNode>) => void;
  onAlignSelected: (
    alignment: 'left' | 'center-h' | 'right' | 'top' | 'center-v' | 'bottom'
  ) => void;
  onDuplicateSelected: () => void;
  onDeleteSelected: () => void;
  onExportNode: (node: CanvasNode, format: 'svg' | 'png') => void;
  onInsertFramePreset: (preset: FramePreset) => void;
  onStartPrototypeFromFrame: (frameId: string) => void;
  commentCount: number;
}

export const RightInspector: React.FC<RightInspectorProps> = ({
  activeTab,
  onChangeTab,
  selectedNodes,
  allNodes,
  canvasBg,
  onChangeCanvasBg,
  onUpdateNode,
  onAlignSelected,
  onDuplicateSelected,
  onDeleteSelected,
  onExportNode,
  onInsertFramePreset,
  onStartPrototypeFromFrame,
  commentCount,
}) => {
  const [copiedCss, setCopiedCss] = useState(false);

  const primary = selectedNodes.length === 1 ? selectedNodes[0] : null;
  const frames = allNodes.filter((n) => n.type === 'frame');

  const handleCopyCss = () => {
    if (!primary) return;
    navigator.clipboard.writeText(generateNodeCss(primary));
    setCopiedCss(true);
    setTimeout(() => setCopiedCss(false), 1600);
  };

  const renderNumberField = (
    label: string,
    value: number,
    onChange: (val: number) => void,
    min?: number,
    max?: number,
    step = 1
  ) => (
    <label className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-900 border border-transparent focus-within:border-blue-500 rounded-md px-2 py-1">
      <span className="text-[11px] font-medium text-zinc-400 select-none w-4 shrink-0">
        {label}
      </span>
      <input
        type="number"
        value={Math.round(value * 100) / 100}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const parsed = parseFloat(e.target.value);
          if (!Number.isNaN(parsed)) onChange(parsed);
        }}
        className="w-full bg-transparent text-xs font-code tabular-nums text-zinc-900 dark:text-zinc-100 outline-none"
      />
    </label>
  );

  return (
    <aside className="w-72 shrink-0 h-full flex flex-col border-l border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 select-none z-20">
      {/* Inspector Mode Tabs */}
      <div className="px-3 py-2 border-b border-zinc-200 dark:border-zinc-800">
        <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900">
          {(['design', 'prototype', 'inspect'] as InspectorTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onChangeTab(tab)}
              className={`py-1 text-xs font-medium capitalize rounded-md transition-colors ${
                activeTab === tab
                  ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Inspector Body */}
      <div className="flex-1 overflow-y-auto studio-scroll">
        {selectedNodes.length === 0 ? (
          <div className="p-4 space-y-5">
            <div>
              <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                Canvas Background
              </h3>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={canvasBg}
                  onChange={(e) => onChangeCanvasBg(e.target.value)}
                  className="w-7 h-7 rounded cursor-pointer border border-zinc-300 dark:border-zinc-700 bg-transparent p-0"
                />
                <input
                  type="text"
                  value={canvasBg.toUpperCase()}
                  onChange={(e) => onChangeCanvasBg(e.target.value)}
                  className="flex-1 px-2.5 py-1.5 text-xs font-code rounded-md bg-zinc-100 dark:bg-zinc-900 border border-transparent focus:border-blue-500 outline-none"
                />
              </div>
              <div className="flex items-center gap-1.5 mt-2.5">
                {['#1E1E22', '#111827', '#27272A', '#E4E4E7', '#F4F4F5'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => onChangeCanvasBg(c)}
                    style={{ backgroundColor: c }}
                    className={`w-6 h-6 rounded-md border ${
                      canvasBg.toLowerCase() === c.toLowerCase()
                        ? 'border-blue-500 ring-1 ring-blue-500'
                        : 'border-zinc-300 dark:border-zinc-700'
                    }`}
                    title={c}
                  />
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                Quick Add Frame
              </h3>
              <div className="space-y-1.5">
                {FRAME_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onInsertFramePreset(preset)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-xs font-medium transition-colors"
                  >
                    <span>{preset.label}</span>
                    <span className="text-[11px] text-zinc-500">{preset.category}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                Page Summary
              </h3>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900">
                  <div className="text-sm font-semibold font-code tabular-nums">
                    {frames.length}
                  </div>
                  <div className="text-[11px] text-zinc-500">Frames</div>
                </div>
                <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900">
                  <div className="text-sm font-semibold font-code tabular-nums">
                    {allNodes.length}
                  </div>
                  <div className="text-[11px] text-zinc-500">Layers</div>
                </div>
                <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900">
                  <div className="text-sm font-semibold font-code tabular-nums">
                    {commentCount}
                  </div>
                  <div className="text-[11px] text-zinc-500">Comments</div>
                </div>
              </div>
            </div>
          </div>
        ) : selectedNodes.length > 1 ? (
          <div className="p-4 space-y-4">
            <div className="text-xs font-semibold">
              {selectedNodes.length} layers selected
            </div>
            <div>
              <div className="text-[11px] text-zinc-500 mb-2">Align Selection</div>
              <div className="grid grid-cols-6 gap-1">
                <button
                  type="button"
                  onClick={() => onAlignSelected('left')}
                  title="Align left"
                  className="p-1.5 rounded bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 flex justify-center"
                >
                  <AlignLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onAlignSelected('center-h')}
                  title="Align horizontal center"
                  className="p-1.5 rounded bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 flex justify-center"
                >
                  <AlignCenterHorizontal className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onAlignSelected('right')}
                  title="Align right"
                  className="p-1.5 rounded bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 flex justify-center"
                >
                  <AlignRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onAlignSelected('top')}
                  title="Align top"
                  className="p-1.5 rounded bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 flex justify-center"
                >
                  <AlignStartVertical className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onAlignSelected('center-v')}
                  title="Align vertical center"
                  className="p-1.5 rounded bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 flex justify-center"
                >
                  <AlignCenterVertical className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onAlignSelected('bottom')}
                  title="Align bottom"
                  className="p-1.5 rounded bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 flex justify-center"
                >
                  <AlignEndVertical className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={onDuplicateSelected}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-md bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800"
              >
                <Copy className="w-3.5 h-3.5" />
                Duplicate
              </button>
              <button
                type="button"
                onClick={onDeleteSelected}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-md bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            </div>
          </div>
        ) : primary && activeTab === 'design' ? (
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {/* Alignment + Actions Bar */}
            <div className="px-3 py-2.5 flex items-center justify-between gap-1">
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => onAlignSelected('left')}
                  title="Align left"
                  className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  <AlignLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onAlignSelected('center-h')}
                  title="Align horizontal center"
                  className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  <AlignCenterHorizontal className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onAlignSelected('right')}
                  title="Align right"
                  className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  <AlignRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onAlignSelected('top')}
                  title="Align top"
                  className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  <AlignStartVertical className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onAlignSelected('center-v')}
                  title="Align vertical center"
                  className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  <AlignCenterVertical className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onAlignSelected('bottom')}
                  title="Align bottom"
                  className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  <AlignEndVertical className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={onDuplicateSelected}
                  title="Duplicate (Ctrl+D)"
                  className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onDeleteSelected}
                  title="Delete"
                  className="p-1.5 rounded hover:bg-red-500/10 text-zinc-500 hover:text-red-500"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Position & Dimensions */}
            <div className="p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                  Layout
                </span>
                <span className="text-[11px] text-zinc-400 capitalize">{primary.type}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {renderNumberField('X', primary.x, (v) => onUpdateNode(primary.id, { x: v }))}
                {renderNumberField('Y', primary.y, (v) => onUpdateNode(primary.id, { y: v }))}
                {renderNumberField(
                  'W',
                  primary.width,
                  (v) => onUpdateNode(primary.id, { width: Math.max(8, v) }),
                  8
                )}
                {renderNumberField(
                  'H',
                  primary.height,
                  (v) => onUpdateNode(primary.id, { height: Math.max(2, v) }),
                  2
                )}
                {renderNumberField(
                  'R°',
                  primary.rotation,
                  (v) => onUpdateNode(primary.id, { rotation: v }),
                  -360,
                  360
                )}
                {primary.type !== 'ellipse' &&
                  primary.type !== 'line' &&
                  primary.type !== 'text' &&
                  renderNumberField(
                    'Rd',
                    primary.cornerRadius,
                    (v) => onUpdateNode(primary.id, { cornerRadius: Math.max(0, v) }),
                    0
                  )}
              </div>

              {primary.type === 'frame' && (
                <label className="flex items-center justify-between pt-1 cursor-pointer">
                  <span className="text-xs text-zinc-600 dark:text-zinc-300">
                    Clip content
                  </span>
                  <input
                    type="checkbox"
                    checked={!!primary.clipContent}
                    onChange={(e) =>
                      onUpdateNode(primary.id, { clipContent: e.target.checked })
                    }
                    className="rounded accent-blue-600"
                  />
                </label>
              )}
            </div>

            {/* Layer Opacity & Shadow */}
            <div className="p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                  Appearance
                </span>
                <span className="text-[11px] font-code tabular-nums text-zinc-500">
                  {Math.round(primary.opacity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0.05}
                max={1}
                step={0.05}
                value={primary.opacity}
                onChange={(e) =>
                  onUpdateNode(primary.id, { opacity: parseFloat(e.target.value) })
                }
                className="w-full accent-blue-600"
              />
              {primary.type !== 'line' && primary.type !== 'text' && (
                <div>
                  <span className="text-[11px] text-zinc-500 block mb-1.5">Elevation</span>
                  <div className="grid grid-cols-4 gap-1 p-1 rounded-md bg-zinc-100 dark:bg-zinc-900">
                    {(['none', 'sm', 'md', 'lg'] as ShadowPreset[]).map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => onUpdateNode(primary.id, { shadow: preset })}
                        className={`py-1 text-[11px] font-medium capitalize rounded transition-colors ${
                          primary.shadow === preset
                            ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                            : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                        }`}
                      >
                        {preset === 'none' ? 'Flat' : preset}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Fill */}
            {primary.type !== 'text' && primary.type !== 'line' && (
              <div className="p-3 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                    Fill
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateNode(primary.id, {
                        fill: primary.fill === 'transparent' ? '#FFFFFF' : 'transparent',
                      })
                    }
                    className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {primary.fill === 'transparent' ? 'Add fill' : 'Remove'}
                  </button>
                </div>

                {primary.fill !== 'transparent' && (
                  <>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={primary.fill}
                        onChange={(e) => onUpdateNode(primary.id, { fill: e.target.value })}
                        className="w-7 h-7 rounded cursor-pointer border border-zinc-300 dark:border-zinc-700 bg-transparent p-0 shrink-0"
                      />
                      <input
                        type="text"
                        value={primary.fill.toUpperCase()}
                        onChange={(e) => onUpdateNode(primary.id, { fill: e.target.value })}
                        className="flex-1 px-2 py-1 text-xs font-code rounded bg-zinc-100 dark:bg-zinc-900 outline-none border border-transparent focus:border-blue-500"
                      />
                      <div className="w-14">
                        {renderNumberField(
                          '%',
                          Math.round(primary.fillOpacity * 100),
                          (v) =>
                            onUpdateNode(primary.id, {
                              fillOpacity: Math.min(1, Math.max(0, v / 100)),
                            }),
                          0,
                          100
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-6 gap-1.5 pt-1">
                      {COLOR_TOKENS.map((tok) => (
                        <button
                          key={tok.hex}
                          type="button"
                          onClick={() => onUpdateNode(primary.id, { fill: tok.hex, fillOpacity: 1 })}
                          style={{ backgroundColor: tok.hex }}
                          title={tok.name}
                          className={`h-5 rounded border ${
                            primary.fill.toLowerCase() === tok.hex.toLowerCase()
                              ? 'border-blue-500 ring-1 ring-blue-500'
                              : 'border-zinc-300 dark:border-zinc-700'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Stroke */}
            {primary.type !== 'text' && (
              <div className="p-3 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                    Stroke
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateNode(primary.id, {
                        stroke: primary.strokeWidth > 0 ? 'transparent' : '#D4D4D8',
                        strokeWidth: primary.strokeWidth > 0 ? 0 : 1,
                      })
                    }
                    className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {primary.strokeWidth > 0 ? 'Remove' : 'Add stroke'}
                  </button>
                </div>

                {primary.strokeWidth > 0 && (
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={primary.stroke === 'transparent' ? '#3F3F46' : primary.stroke}
                      onChange={(e) => onUpdateNode(primary.id, { stroke: e.target.value })}
                      className="w-7 h-7 rounded cursor-pointer border border-zinc-300 dark:border-zinc-700 bg-transparent p-0 shrink-0"
                    />
                    <input
                      type="text"
                      value={primary.stroke.toUpperCase()}
                      onChange={(e) => onUpdateNode(primary.id, { stroke: e.target.value })}
                      className="flex-1 px-2 py-1 text-xs font-code rounded bg-zinc-100 dark:bg-zinc-900 outline-none"
                    />
                    <div className="w-16">
                      {renderNumberField(
                        'px',
                        primary.strokeWidth,
                        (v) => onUpdateNode(primary.id, { strokeWidth: Math.max(0, v) }),
                        0,
                        24
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Typography */}
            {(primary.type === 'text' ||
              primary.type === 'button' ||
              primary.type === 'input' ||
              primary.type === 'badge') && (
              <div className="p-3 space-y-2.5">
                <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 block">
                  Typography
                </span>
                <textarea
                  rows={2}
                  value={primary.text || ''}
                  onChange={(e) => onUpdateNode(primary.id, { text: e.target.value })}
                  className="w-full px-2.5 py-1.5 text-xs rounded-md bg-zinc-100 dark:bg-zinc-900 border border-transparent focus:border-blue-500 outline-none resize-none"
                />

                <select
                  value={primary.fontFamily || 'DM Sans'}
                  onChange={(e) =>
                    onUpdateNode(primary.id, {
                      fontFamily: e.target.value as CanvasNode['fontFamily'],
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs rounded-md bg-zinc-100 dark:bg-zinc-900 outline-none"
                >
                  <option value="DM Sans">DM Sans</option>
                  <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                  <option value="Playfair Display">Playfair Display</option>
                  <option value="JetBrains Mono">JetBrains Mono</option>
                </select>

                <div className="grid grid-cols-2 gap-2">
                  {renderNumberField(
                    'Sz',
                    primary.fontSize || 14,
                    (v) => onUpdateNode(primary.id, { fontSize: Math.max(8, v) }),
                    8,
                    140
                  )}
                  <select
                    value={primary.fontWeight || 500}
                    onChange={(e) =>
                      onUpdateNode(primary.id, {
                        fontWeight: Number(e.target.value) as CanvasNode['fontWeight'],
                      })
                    }
                    className="px-2 py-1 text-xs rounded-md bg-zinc-100 dark:bg-zinc-900 outline-none"
                  >
                    <option value={400}>Regular (400)</option>
                    <option value={500}>Medium (500)</option>
                    <option value={600}>SemiBold (600)</option>
                    <option value={700}>Bold (700)</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={primary.textColor || '#09090B'}
                    onChange={(e) => onUpdateNode(primary.id, { textColor: e.target.value })}
                    className="w-7 h-7 rounded cursor-pointer border border-zinc-300 dark:border-zinc-700 bg-transparent p-0 shrink-0"
                  />
                  <div className="flex-1 grid grid-cols-3 gap-1 p-0.5 rounded bg-zinc-100 dark:bg-zinc-900">
                    {(['left', 'center', 'right'] as const).map((align) => (
                      <button
                        key={align}
                        type="button"
                        onClick={() => onUpdateNode(primary.id, { textAlign: align })}
                        className={`py-1 text-[11px] capitalize rounded ${
                          (primary.textAlign || 'left') === align
                            ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs'
                            : 'text-zinc-500'
                        }`}
                      >
                        {align}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Export Section */}
            <div className="p-3 space-y-2">
              <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 block">
                Export
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onExportNode(primary, 'svg')}
                  className="flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  SVG
                </button>
                <button
                  type="button"
                  onClick={() => onExportNode(primary, 'png')}
                  className="flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  PNG 2×
                </button>
              </div>
            </div>
          </div>
        ) : primary && activeTab === 'prototype' ? (
          <div className="p-4 space-y-5">
            {primary.type === 'frame' && (
              <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-900 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">Flow Starting Point</span>
                  <input
                    type="checkbox"
                    checked={!!primary.isFlowStart}
                    onChange={(e) =>
                      onUpdateNode(primary.id, { isFlowStart: e.target.checked })
                    }
                    className="accent-blue-600"
                  />
                </div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Designates this screen as the entry point when launching Present mode.
                </p>
                <button
                  type="button"
                  onClick={() => onStartPrototypeFromFrame(primary.id)}
                  className="w-full flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-md bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Preview From Here
                </button>
              </div>
            )}

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">Interaction</span>
                {primary.interaction && primary.interaction.action !== 'none' && (
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateNode(primary.id, {
                        interaction: {
                          trigger: 'click',
                          action: 'none',
                          transition: 'instant',
                        },
                      })
                    }
                    className="text-[11px] text-red-500 hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div>
                <label className="text-[11px] text-zinc-500 block mb-1">Trigger</label>
                <select
                  value={primary.interaction?.trigger || 'click'}
                  onChange={(e) =>
                    onUpdateNode(primary.id, {
                      interaction: {
                        trigger: e.target.value as PrototypeTrigger,
                        action: primary.interaction?.action || 'navigate',
                        targetFrameId:
                          primary.interaction?.targetFrameId || frames[0]?.id,
                        transition: primary.interaction?.transition || 'dissolve',
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs rounded-md bg-zinc-100 dark:bg-zinc-900 outline-none"
                >
                  <option value="click">On Click / Tap</option>
                  <option value="hover">While Hovering</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] text-zinc-500 block mb-1">Action</label>
                <select
                  value={primary.interaction?.action || 'none'}
                  onChange={(e) => {
                    const action = e.target.value as PrototypeAction;
                    onUpdateNode(primary.id, {
                      interaction: {
                        trigger: primary.interaction?.trigger || 'click',
                        action,
                        targetFrameId:
                          action === 'navigate' || action === 'overlay'
                            ? primary.interaction?.targetFrameId ||
                              frames.find((f) => f.id !== primary.parentId)?.id ||
                              frames[0]?.id
                            : undefined,
                        transition: primary.interaction?.transition || 'slide-left',
                      },
                    });
                  }}
                  className="w-full px-2.5 py-1.5 text-xs rounded-md bg-zinc-100 dark:bg-zinc-900 outline-none"
                >
                  <option value="none">None</option>
                  <option value="navigate">Navigate To Frame</option>
                  <option value="overlay">Open As Overlay</option>
                  <option value="back">Navigate Back</option>
                </select>
              </div>

              {(primary.interaction?.action === 'navigate' ||
                primary.interaction?.action === 'overlay') && (
                <>
                  <div>
                    <label className="text-[11px] text-zinc-500 block mb-1">
                      Destination Screen
                    </label>
                    <select
                      value={primary.interaction?.targetFrameId || ''}
                      onChange={(e) =>
                        onUpdateNode(primary.id, {
                          interaction: {
                            ...primary.interaction!,
                            targetFrameId: e.target.value,
                          },
                        })
                      }
                      className="w-full px-2.5 py-1.5 text-xs rounded-md bg-zinc-100 dark:bg-zinc-900 outline-none"
                    >
                      {frames.map((frame) => (
                        <option key={frame.id} value={frame.id}>
                          {frame.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] text-zinc-500 block mb-1">
                      Animation
                    </label>
                    <select
                      value={primary.interaction?.transition || 'dissolve'}
                      onChange={(e) =>
                        onUpdateNode(primary.id, {
                          interaction: {
                            ...primary.interaction!,
                            transition: e.target.value as PrototypeTransition,
                          },
                        })
                      }
                      className="w-full px-2.5 py-1.5 text-xs rounded-md bg-zinc-100 dark:bg-zinc-900 outline-none"
                    >
                      <option value="instant">Instant</option>
                      <option value="dissolve">Dissolve</option>
                      <option value="slide-left">Smart Slide Left</option>
                      <option value="slide-right">Smart Slide Right</option>
                    </select>
                  </div>
                </>
              )}

              {primary.interaction?.action === 'navigate' &&
                primary.interaction.targetFrameId && (
                  <div className="flex items-center gap-2 p-2.5 rounded-lg border border-blue-500/30 bg-blue-500/10 text-xs text-blue-600 dark:text-blue-400">
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      Links to{' '}
                      {frames.find((f) => f.id === primary.interaction?.targetFrameId)?.name ||
                        'Screen'}
                    </span>
                  </div>
                )}
            </div>
          </div>
        ) : primary && activeTab === 'inspect' ? (
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <Code2 className="w-3.5 h-3.5 text-blue-500" />
                CSS Properties
              </div>
              <button
                type="button"
                onClick={handleCopyCss}
                className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
              >
                {copiedCss ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  'Copy CSS'
                )}
              </button>
            </div>

            <pre className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] font-code text-zinc-800 dark:text-zinc-200 overflow-x-auto leading-relaxed">
              {generateNodeCss(primary)}
            </pre>

            <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
              <div className="text-[11px] font-semibold text-zinc-500">Specs</div>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">Bounding Box</span>
                <span className="font-code tabular-nums">
                  {Math.round(primary.width)} × {Math.round(primary.height)} px
                </span>
              </div>
              {primary.fill !== 'transparent' && (
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500">Fill Token</span>
                  <div className="flex items-center gap-1.5 font-code">
                    <span
                      className="w-3 h-3 rounded-xs border border-zinc-300 dark:border-zinc-700"
                      style={{ backgroundColor: primary.fill }}
                    />
                    {primary.fill.toUpperCase()}
                  </div>
                </div>
              )}
              {primary.textColor && (
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500">Text Color</span>
                  <div className="flex items-center gap-1.5 font-code">
                    <span
                      className="w-3 h-3 rounded-xs border border-zinc-300 dark:border-zinc-700"
                      style={{ backgroundColor: primary.textColor }}
                    />
                    {primary.textColor.toUpperCase()}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </aside>
  );
};
