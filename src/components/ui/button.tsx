import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/**
 * Botón del sistema Café Con Palito, en tres variantes explícitas:
 * - `primary`: relleno mostaza con texto navy. Una por pantalla.
 * - `secondary`: borde `border-strong`, sin sombra en reposo.
 * - `ghost`: solo texto, en `ink-muted` que pasa a `accent-ink`.
 *
 * Sube 1px al pasar el ratón y se encoge a 0.97 al pulsar (`.lift`, en
 * index.css): solo se animan transform y opacity, nunca box-shadow.
 * Para enlaces, `buttonVariants()` sobre <a>/<Link> o `asChild`.
 */
const buttonVariants = cva(
  "lift inline-flex shrink-0 items-center justify-center gap-2 border-2 font-medium whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: "border-transparent bg-accent text-on-accent shadow-xs hover:bg-accent-hover",
        secondary:
          "border-border-strong text-ink hover:border-accent-ink hover:text-accent-ink",
        ghost: "border-transparent text-ink-muted hover:bg-bg-300 hover:text-accent-ink",
      },
      /** Radio: md (8px) por defecto; píldora para acciones en fila y botones de icono. */
      shape: {
        default: "rounded-md",
        pill: "rounded-full",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-11 px-4 text-base",
        lg: "h-13 px-6 text-lg",
        icon: "size-11",
        "icon-sm": "size-8",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      shape: "default",
    },
  }
)

function Button({
  className,
  variant = "primary",
  size = "md",
  shape = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, shape, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
