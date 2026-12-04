export type ToolType =
  | 'select'
  | 'frame'
  | 'rect'
  | 'ellipse'
  | 'line'
  | 'text'
  | 'hand'
  | 'comment';

export type InspectorTab = 'design' | 'prototype' | 'inspect';
export type LeftPanelTab = 'layers' | 'assets';

export type LayerType =
  | 'frame'
  | 'rect'
  | 'ellipse'
  | 'line'
  | 'text'
  | 'button'
  | 'input'
  | 'badge';

export type ShadowPreset = 'none' | 'sm' | 'md' | 'lg';

export type PrototypeTrigger = 'click' | 'hover';
export type PrototypeAction = 'none' | 'navigate' | 'back' | 'overlay';
export type PrototypeTransition = 'instant' | 'dissolve' | 'slide-left' | 'slide-right';

export interface PrototypeInteraction {
  trigger: PrototypeTrigger;
  action: PrototypeAction;
  targetFrameId?: string;
  transition: PrototypeTransition;
}

export interface CanvasNode {
  id: string;
  parentId: string | null;
  type: LayerType;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  visible: boolean;
  locked: boolean;
  fill: string;
  fillOpacity: number;
  stroke: string;
  strokeWidth: number;
  cornerRadius: number;
  shadow: ShadowPreset;
  clipContent?: boolean;
  isFlowStart?: boolean;
  // Text & UI control properties
  text?: string;
  fontFamily?: 'DM Sans' | 'Plus Jakarta Sans' | 'JetBrains Mono' | 'Playfair Display';
  fontSize?: number;
  fontWeight?: 400 | 500 | 600 | 700;
  lineHeight?: number;
  letterSpacing?: number;
  textAlign?: 'left' | 'center' | 'right';
  textColor?: string;
  // Prototype interaction
  interaction?: PrototypeInteraction;
}

export interface CommentReply {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

export interface CommentThread {
  id: string;
  x: number;
  y: number;
  author: string;
  text: string;
  timestamp: string;
  resolved: boolean;
  replies: CommentReply[];
}

export interface StudioPage {
  id: string;
  name: string;
  backgroundColor: string;
  nodes: CanvasNode[];
  comments: CommentThread[];
}

export interface StudioDocument {
  id: string;
  name: string;
  activePageId: string;
  pages: StudioPage[];
}

export interface SnapGuide {
  orientation: 'vertical' | 'horizontal';
  position: number;
  start: number;
  end: number;
}
