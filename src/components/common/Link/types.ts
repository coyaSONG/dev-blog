import { AnchorHTMLAttributes, ReactNode } from 'react'

export type LinkVariant = 'nav' | 'inline' | 'plain'

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children: ReactNode
  external?: boolean
  active?: boolean
  variant?: LinkVariant
}