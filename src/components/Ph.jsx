import { isPlaceholder } from '../data/projects'

/** Renders text; if it's a "[placeholder]", marks it visibly so it gets filled before launch. */
export default function Ph({ children, className = '' }) {
  if (isPlaceholder(children)) {
    return (
      <span className={`placeholder ${className}`} title="Placeholder — edit in src/data">
        {children}
      </span>
    )
  }
  return <span className={className}>{children}</span>
}
