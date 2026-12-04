import React, { useState } from 'react';
import {
  Plus,
  ChevronRight,
  ChevronDown,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Frame,
  Square,
  Circle,
  Type,
  Minus,
  MousePointerClick,
  TextCursorInput,
  Tag,
  Trash2,
  ArrowUp,
  ArrowDown,
  Search,
  Play,
} from 'lucide-react';
import {
  CanvasNode,
  LayerType,
  LeftPanelTab,
  StudioPage,
} from '../types/studio';
import {
  COMPONENT_ASSETS,
  ComponentAssetPreset,
  FRAME_PRESETS,
  FramePreset,
} from '../data/presets';

interface LeftSidebarProps {
  pages: StudioPage[];
  activePageId: string;
  onSelectPage: (pageId: string) => void;
  onAddPage: () => void;
  onRenamePage: (pageId: string, name: string) => void;
  onDeletePage: (pageId: string) => void;
  nodes: CanvasNode[];
  selectedIds: string[];
  onSelectNode: (id: string, multi: boolean) => void;
  onToggleVisible: (id: string) => void;
  onToggleLocked: (id: string) => void;
  onRenameNode: (id: string, name: string) => void;
  onReorderNode: (id: string, direction: 'up' | 'down') => void;
  onInsertFramePreset: (preset: FramePreset) => void;
  onInsertComponentAsset: (asset: ComponentAssetPreset) => void;
  activeTab: LeftPanelTab;
  onChangeTab: (tab: LeftPanelTab) => void;
}

function LayerIcon({ type }: { type: LayerType }) {
  const cls = 'w-3.5 h-3.5 shrink-0';
  switch (type) {
    case 'frame':
      return <Frame className={cls} />;
    case 'rect':
      return <Square className={cls} />;
    case 'ellipse':
      return <Circle className={cls} />;
    case 'text':
      return <Type className={cls} />;
    case 'line':
      return <Minus className={cls} />;
    case 'button':
      return <MousePointerClick className={cls} />;
    case 'input':
      return <TextCursorInput className={cls} />;
    case 'badge':
      return <Tag className={cls} />;
    default:
      return <Square className={cls} />;
  }
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  pages,
  activePageId,
  onSelectPage,
  onAddPage,
  onRenamePage,
  onDeletePage,
  nodes,
  selectedIds,
  onSelectNode,
  onToggleVisible,
  onToggleLocked,
  onRenameNode,
  onReorderNode,
  onInsertFramePreset,
  onInsertComponentAsset,
  activeTab,
  onChangeTab,
}) => {
  const [collapsedFrames, setCollapsedFrames] = useState<Record<string, boolean>>({});
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
  const [nodeDraft, setNodeDraft] = useState('');
  const [editingPageId, setEditingPageId] = useState<string | null>(null);
  const [pageDraft, setPageDraft] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const topLevelNodes = nodes.filter((n) => n.parentId === null);

  const toggleFrameExpand = (id: string) => {
    setCollapsedFrames((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderLayerRow = (node: CanvasNode, depth: number) => {
    const isSelected = selectedIds.includes(node.id);
    const children = nodes.filter((n) => n.parentId === node.id);
    const hasChildren = children.length > 0;
    const isCollapsed = !!collapsedFrames[node.id];

    const matchesSearch =
      !searchQuery.trim() ||
      node.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      children.some((c) => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return null;

    return (
      <div key={node.id}>
        <div
          onClick={(e) => onSelectNode(node.id, e.shiftKey || e.metaKey || e.ctrlKey)}
          onDoubleClick={(e) => {
            e.stopPropagation();
            setEditingNodeId(node.id);
            setNodeDraft(node.name);
          }}
          style={{ paddingLeft: `${8 + depth * 14}px` }}
          className={`group flex items-center justify-between gap-1 pr-2 py-1.5 text-xs cursor-pointer transition-colors ${
            isSelected
              ? 'bg-blue-600/15 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 font-medium'
              : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/70'
          } ${!node.visible ? 'opacity-45' : ''}`}
        >
          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            {node.type === 'frame' ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFrameExpand(node.id);
                }}
                className="p-0.5 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-400"
              >
                {hasChildren ? (
                  isCollapsed ? (
                    <ChevronRight className="w-3 h-3" />
                  ) : (
                    <ChevronDown className="w-3 h-3" />
                  )
                ) : (
                  <span className="w-3 h-3 inline-block" />
                )}
              </button>
            ) : (
              <span className="w-4 shrink-0" />
            )}

            <span
              className={
                node.type === 'frame'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-zinc-500 dark:text-zinc-400'
              }
            >
              <LayerIcon type={node.type} />
            </span>

            {editingNodeId === node.id ? (
              <input
                autoFocus
                value={nodeDraft}
                onChange={(e) => setNodeDraft(e.target.value)}
                onBlur={() => {
                  if (nodeDraft.trim()) onRenameNode(node.id, nodeDraft.trim());
                  setEditingNodeId(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    if (nodeDraft.trim()) onRenameNode(node.id, nodeDraft.trim());
                    setEditingNodeId(null);
                  }
                  if (e.key === 'Escape') setEditingNodeId(null);
                }}
                onClick={(e) => e.stopPropagation()}
                className="w-full px-1 py-0.5 rounded bg-white dark:bg-zinc-900 border border-blue-500 text-xs outline-none"
              />
            ) : (
              <span className="truncate">{node.name}</span>
            )}

            {node.isFlowStart && (
              <span title="Flow start" className="shrink-0 flex items-center">
                <Play className="w-2.5 h-2.5 text-blue-500 fill-current" />
              </span>
            )}
          </div>

          <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onReorderNode(node.id, 'up');
              }}
              title="Bring forward"
              className="p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onReorderNode(node.id, 'down');
              }}
              title="Send backward"
              className="p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500"
            >
              <ArrowDown className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleLocked(node.id);
              }}
              title={node.locked ? 'Unlock' : 'Lock'}
              className={`p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 ${
                node.locked ? 'text-amber-500 opacity-100' : 'text-zinc-500'
              }`}
            >
              {node.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleVisible(node.id);
              }}
              title={node.visible ? 'Hide' : 'Show'}
              className="p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500"
            >
              {node.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            </button>
          </div>
        </div>

        {hasChildren && !isCollapsed && (
          <div>
            {[...children]
              .reverse()
              .filter(
                (c) =>
                  !searchQuery.trim() ||
                  c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  node.name.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((child) => renderLayerRow(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside className="w-64 shrink-0 h-full flex flex-col border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 select-none z-20">
      {/* Pages Section */}
      <div className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-[11px] font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
            Pages
          </span>
          <button
            type="button"
            onClick={onAddPage}
            title="Add new page"
            className="p-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="max-h-32 overflow-y-auto studio-scroll pb-1.5">
          {pages.map((page) => {
            const active = page.id === activePageId;
            return (
              <div
                key={page.id}
                onClick={() => onSelectPage(page.id)}
                onDoubleClick={() => {
                  setEditingPageId(page.id);
                  setPageDraft(page.name);
                }}
                className={`group flex items-center justify-between px-3 py-1.5 text-xs cursor-pointer transition-colors ${
                  active
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-950 dark:text-white font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900/50'
                }`}
              >
                {editingPageId === page.id ? (
                  <input
                    autoFocus
                    value={pageDraft}
                    onChange={(e) => setPageDraft(e.target.value)}
                    onBlur={() => {
                      if (pageDraft.trim()) onRenamePage(page.id, pageDraft.trim());
                      setEditingPageId(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        if (pageDraft.trim()) onRenamePage(page.id, pageDraft.trim());
                        setEditingPageId(null);
                      }
                      if (e.key === 'Escape') setEditingPageId(null);
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full px-1.5 py-0.5 rounded bg-white dark:bg-zinc-800 border border-blue-500 text-xs outline-none"
                  />
                ) : (
                  <span className="truncate">{page.name}</span>
                )}

                {pages.length > 1 && editingPageId !== page.id && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeletePage(page.id);
                    }}
                    title="Delete page"
                    className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 hover:text-red-500 transition-opacity"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Layers / Assets Segmented Tabs */}
      <div className="px-3 pt-2.5 pb-2 border-b border-zinc-200 dark:border-zinc-800 space-y-2">
        <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900">
          <button
            type="button"
            onClick={() => onChangeTab('layers')}
            className={`py-1 text-xs font-medium rounded-md transition-colors ${
              activeTab === 'layers'
                ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            Layers
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('assets')}
            className={`py-1 text-xs font-medium rounded-md transition-colors ${
              activeTab === 'assets'
                ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            Assets
          </button>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={activeTab === 'layers' ? 'Filter layers...' : 'Search components...'}
            className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-md bg-zinc-100 dark:bg-zinc-900 border border-transparent focus:border-blue-500 outline-none placeholder:text-zinc-400"
          />
        </div>
      </div>

      {/* Panel Body */}
      <div className="flex-1 overflow-y-auto studio-scroll py-2">
        {activeTab === 'layers' ? (
          topLevelNodes.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-zinc-500 dark:text-zinc-400">
              No layers on this page yet. Use the toolbar below or Assets tab to add frames and UI blocks.
            </div>
          ) : (
            <div>{[...topLevelNodes].reverse().map((node) => renderLayerRow(node, 0))}</div>
          )
        ) : (
          <div className="px-3 space-y-4">
            {/* Frame Presets */}
            <div>
              <div className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-2">
                Screen Frames
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {FRAME_PRESETS.filter(
                  (f) =>
                    !searchQuery.trim() ||
                    f.label.toLowerCase().includes(searchQuery.toLowerCase())
                ).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onInsertFramePreset(preset)}
                    className="flex items-center justify-between px-2.5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-left transition-colors"
                  >
                    <span className="text-xs font-medium truncate">{preset.label}</span>
                    <span className="text-[11px] text-zinc-400 shrink-0 ml-2">
                      {preset.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* UI Components */}
            <div>
              <div className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-2">
                UI Components
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {COMPONENT_ASSETS.filter(
                  (a) =>
                    !searchQuery.trim() ||
                    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    a.description.toLowerCase().includes(searchQuery.toLowerCase())
                ).map((asset) => (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => onInsertComponentAsset(asset)}
                    className="p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-left transition-colors group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {asset.name}
                      </span>
                      <span className="text-[10px] font-code text-zinc-400">
                        {asset.width}×{asset.height}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 line-clamp-1">
                      {asset.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
