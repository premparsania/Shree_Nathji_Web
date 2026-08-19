import Reveal from './motion/Reveal.tsx'

interface Props {
  eyebrow: string
  title: string
  center?: boolean
  light?: boolean
}

// Shared eyebrow + H2 pattern used at the top of every section.
export default function SectionHeading({ eyebrow, title, center = false, light = false }: Props) {
  return (
    <div className={center ? 'text-center' : ''}>
      <Reveal as="h3" className={`eyebrow ${light ? '!text-brand-300' : ''}`} y={20}>
        {eyebrow}
      </Reveal>
      <Reveal as="h2" className={`section-title ${center ? 'mx-auto max-w-3xl' : 'max-w-3xl'} ${light ? '!text-white' : ''}`} delay={0.1}>
        {title}
      </Reveal>
    </div>
  )
}
