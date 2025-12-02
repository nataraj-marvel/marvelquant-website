/**
 * Central export for all types
 */

export * from './market'
export * from './portfolio'

// Common UI types
export interface SelectOption {
  label: string
  value: string
}

export interface TableColumn<T> {
  id: string
  header: string
  accessor: keyof T | ((row: T) => unknown)
  sortable?: boolean
  className?: string
}

export interface PaginationState {
  pageIndex: number
  pageSize: number
}

export interface SortingState {
  id: string
  desc: boolean
}

// Component prop types
export type Size = 'sm' | 'md' | 'lg'
export type Variant = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'ghost'

// API response types
export interface ApiResponse<T> {
  data: T
  success: boolean
  error?: string
  timestamp: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}