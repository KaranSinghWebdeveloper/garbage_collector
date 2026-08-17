import React from 'react'
import { cn, getInitials } from '@/lib/utils'

export interface AvatarProps {
  name: string
  src?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

export const Avatar = ({ name, src, size = 'md', className }: AvatarProps) => {
  const sizeMap = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-xl',
  }

  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center font-bold bg-brand-100 text-brand-800 border-2 border-brand-200 overflow-hidden flex-shrink-0',
        sizeMap[size],
        className
      )}
    >
      {src ? (
        // eslint-disable-next-next/no-img-element
        <img src={src} alt={name} className="w-full h-full object-cover" />
      ) : (
        getInitials(name)
      )}
    </div>
  )
}
