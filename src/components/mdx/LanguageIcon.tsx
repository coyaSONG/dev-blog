import { getLanguageConfig } from '@/constants/languageIcons'

interface LanguageIconProps {
  language: string
  showLabel?: boolean
  className?: string
}

const LOW_CONTRAST_DARK_COLORS = new Set(['#292929', '#000000', '#111111'])

export function LanguageIcon({
  language,
  showLabel = true,
  className = '',
}: LanguageIconProps) {
  const config = getLanguageConfig(language)
  const useNeutralInk =
    !config.color ||
    config.color === '#6b7280' ||
    LOW_CONTRAST_DARK_COLORS.has(config.color.toLowerCase())

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center opacity-85 [&_svg]:h-3.5 [&_svg]:w-3.5 ${
          useNeutralInk ? 'text-ink-muted' : ''
        }`}
        style={useNeutralInk ? undefined : { color: config.color }}
        aria-hidden="true"
      >
        {config.icon}
      </span>
      {showLabel && (
        <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-ink-secondary">
          {config.label}
        </span>
      )}
    </span>
  )
}
