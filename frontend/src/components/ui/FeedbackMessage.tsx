
import type { ReactNode } from 'react'

type FeedbackMessageProps = {
  type?: 'error' | 'success' | 'info'
  children: ReactNode
  className?: string
}

export function FeedbackMessage({
  type = 'info',
  children,
  className = '',
}: FeedbackMessageProps) {
  const variants = {
    error: 'border-brand bg-white text-brand',
    success: 'border-line bg-paper text-ink',
    info: 'border-line bg-white text-ink',
  }

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={`rounded-lg border p-3 text-sm ${variants[type]} ${className}`}
    >
      {children}
    </div>
  )
}
