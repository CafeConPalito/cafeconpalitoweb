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
    <p className={cn('text-ink-muted flex flex-wrap items-center gap-x-1 gap-y-1 text-sm', className)}>
      <span ref={address} className="text-ink select-all break-all">
        {email}
      </span>
      {/* Solo el icono: el texto «Copiar dirección» va en aria-label y title, y
          solo se ve texto un momento al copiar, como confirmación */}
      <button
        type="button"
        onClick={copy}
        aria-label={`${contact.copyLabel} ${email}`}
        title={contact.copyLabel}
        className="hover:text-accent-ink hover:bg-bg-300/60 inline-flex size-11 items-center justify-center rounded-full transition-colors duration-(--ccp-dur-1) sm:size-8"
      >
        <Icon name={copied ? 'check' : 'copy'} size={15} />
      </button>
      {copied ? (
        <span aria-hidden className="text-accent-ink font-medium">
          {contact.copiedLabel}
        </span>
      ) : null}
      {status === 'failed' ? <span className="text-ink w-full">{contact.copyFailedLabel}</span> : null}
      <span className="sr-only" aria-live="polite">
        {copied ? contact.copiedLabel : status === 'failed' ? contact.copyFailedLabel : ''}
      </span>
    </p>
  )
}
