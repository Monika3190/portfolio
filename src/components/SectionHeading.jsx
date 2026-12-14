import { RevealText } from './Reveal'
import Scramble from './Scramble'

export default function SectionHeading({ index, label, title, italic, className = '', id }) {
  return (
    <header className={`mb-14 md:mb-20 ${className}`}>
      <div className="mb-6 flex items-center gap-4">
        <span className="label text-accent">{index}</span>
        <span className="h-px w-12 bg-line" />
        <Scramble className="label" text={label} />
      </div>
      <h2 id={id} className="display text-[clamp(2.6rem,8vw,7.5rem)]">
        <RevealText text={title} />
        {italic && (
          <>
            {' '}
            <RevealText text={italic} className="serif-i text-accent" delay={0.15} />
          </>
        )}
      </h2>
    </header>
  )
}
