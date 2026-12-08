interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: string
  accent?: string
  subtitle?: string
}

export function SectionHeader({ index, eyebrow, title, accent, subtitle }: SectionHeaderProps) {
  return (
    <div className="reveal mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-line-strong" />
          {eyebrow}
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
          {title}{' '}
          {accent && <span className="font-serif text-[1.08em] font-normal italic text-gradient pr-1">{accent}</span>}
        </h2>
      </div>
      {subtitle && <p className="max-w-sm text-sm leading-relaxed text-fg-muted md:text-right">{subtitle}</p>}
    </div>
  )
}
