import { useEffect, useRef, useState } from 'react'
import { contact } from '@/data/site'
import { Icon } from '@/lib/icons'
import { cn } from '@/lib/utils'

/**
 * La dirección de correo a la vista, con un botón para copiarla. Es la salida
 * cuando el `mailto:` no abre nada (sin cliente de correo, webmail...).
 */
export function CopyEmail({ email, className }: { email: string; className?: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<number | undefined>(undefined)
  const address = useRef<HTMLSpanElement>(null)
  const copied = status === 'copied'

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setStatus('idle'), 2000)
    } catch {
      // Sin permiso para el portapapeles: se deja la dirección seleccionada
      // y se dice cómo copiarla, en vez de no hacer nada
      if (address.current) window.getSelection()?.selectAllChildren(address.current)
      setStatus('failed')
    }
  }

  return (
    <p className={cn('text-ink-muted flex flex-wrap items-center gap-x-2 gap-y-1 text-sm', className)}>
      <span ref={address} className="text-ink select-all break-all">
        {email}
      </span>
      <button
        type="button"
        onClick={copy}
        className="hover:text-accent-ink inline-flex min-h-11 items-center gap-1.5 rounded-sm px-1 font-medium transition-colors duration-(--ccp-dur-1) sm:min-h-8"
      >
        <Icon name={copied ? 'check' : 'copy'} size={14} />
        {copied ? contact.copiedLabel : contact.copyLabel}
      </button>
      {status === 'failed' ? <span className="text-ink w-full">{contact.copyFailedLabel}</span> : null}
      <span className="sr-only" aria-live="polite">
        {copied ? contact.copiedLabel : status === 'failed' ? contact.copyFailedLabel : ''}
      </span>
    </p>
  )
}
