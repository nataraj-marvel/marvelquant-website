'use client'

import { useState } from 'react'
import { Search, Bell, User, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

export function Header() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="h-16 bg-bg-secondary border-b border-border-primary flex items-center justify-between px-6">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search markets, assets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={cn(
              'w-full h-10 pl-10 pr-4 bg-bg-tertiary border border-border-primary rounded-lg',
              'text-text-primary placeholder:text-text-muted text-sm',
              'focus:outline-none focus:border-border-focus transition-colors'
            )}
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button
          className={cn(
            'relative p-2 rounded-lg text-text-secondary',
            'hover:text-text-primary hover:bg-bg-hover transition-colors'
          )}
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full" />
        </button>

        {/* User Menu */}
        <button
          className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-lg',
            'hover:bg-bg-hover transition-colors'
          )}
        >
          <div className="w-8 h-8 bg-accent-primary rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-sm font-medium text-text-primary">John Doe</p>
            <p className="text-xs text-text-tertiary">Pro Account</p>
          </div>
          <ChevronDown className="w-4 h-4 text-text-muted hidden sm:block" />
        </button>
      </div>
    </header>
  )
}