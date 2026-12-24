
import { useState } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Input } from './Input'

type PasswordInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type'
> & {
  label?: string
  error?: string
  icon?: ReactNode
}

export function PasswordInput({
  label = 'Senha',
  error,
  icon,
  className = '',
  autoComplete = 'current-password',
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative">
      <Input
        label={label}
        type={visible ? 'text' : 'password'}
        error={error}
        icon={icon}
        autoComplete={autoComplete}
        className={`pr-11 ${className}`}
        {...props}
      />

      <button
        type="button"
        onClick={() => setVisible(!visible)}
        className="absolute right-3 top-9 flex h-7 w-7 items-center justify-center text-muted transition-colors hover:text-ink"
        aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
      >
        {visible ? (
          <EyeOff size={18} />
        ) : (
          <Eye size={18} />
        )}
      </button>
    </div>
  )
}
