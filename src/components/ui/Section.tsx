import { cn } from '@/lib/utils'

interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  narrow?: boolean
}

export default function Section({ children, className, id, narrow }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-20 md:py-28 lg:py-32 px-5 md:px-8 lg:px-12',
        className
      )}
    >
      <div className={cn('mx-auto', narrow ? 'max-w-4xl' : 'max-w-8xl')}>
        {children}
      </div>
    </section>
  )
}
