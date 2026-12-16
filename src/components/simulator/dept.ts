/**
 * One color and one icon per department, used everywhere a department appears:
 * the network visual, the department breakdown, the legend and the cards.
 *
 * Shared with the standalone SVG renderer, which cannot resolve CSS variables.
 * Hues hold at least 3:1 against both base surfaces. Each team also carries
 * its icon and name. Green is reserved for freed capacity.
 */
import { Bot, Calculator, Code2, Handshake, Headset, Megaphone, Scale, Users, Workflow, type LucideIcon } from 'lucide-react'
import type { FunctionId } from '@/src/lib/simulator/types'

export const DEPT_COLOR: Record<FunctionId, string> = {
  support: '#8860a6',
  sales: '#b76536',
  marketing: '#937215',
  operations: '#536fb3',
  finance: '#b85072',
  legal: '#437886',
  people: '#936052',
  software: '#6864b8',
}

export const DEPT_ICON: Record<FunctionId, LucideIcon> = {
  support: Headset,
  sales: Handshake,
  marketing: Megaphone,
  operations: Workflow,
  finance: Calculator,
  legal: Scale,
  people: Users,
  software: Code2,
}

export type NodeId = FunctionId | 'aiops';

/** The AI Ops team sits beside the departments: slate, so it never reads as a department hue. */
export const NODE_COLOR: Record<NodeId, string> = { ...DEPT_COLOR, aiops: '#737180' };
export const NODE_ICON: Record<NodeId, LucideIcon> = { ...DEPT_ICON, aiops: Bot };

/** Capacity (time freed, valued at pay rates): the one green on the page. */
export const CAPACITY_GREEN = '#488263'
/** Costs read as neutral ink so they never compete with department hues. */
export const COST_RUN = 'var(--text-primary)'
export const COST_ONE_OFF = 'var(--text-tertiary)'

/** Hex to rgba with alpha, for tints. */
export function tint(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`
}
