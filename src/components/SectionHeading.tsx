import Reveal from './motion/Reveal.tsx'

interface Props {
  eyebrow: string
  title: string
  center?: boolean
}

// Shared eyebrow + H2 pattern used at the top of every source-site section.
export default function SectionHeading({ eyebrow, title, center = false }: Props) {
  return (
    <div className={center ? 'text-center' : ''}>
      <Reveal as="h3" className="eyebrow" y={20}>
        {eyebrow}
      </Reveal>
      <Reveal as="h2" className={`section-title ${center ? 'mx-auto max-w-3xl' : 'max-w-3xl'}`} delay={0.1}>
        {title}
      </Reveal>
    </div>
  )
}
