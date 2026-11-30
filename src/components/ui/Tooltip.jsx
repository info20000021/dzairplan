/**
 * @typedef {Object} TooltipProps
 * @property {string} label
 * @property {React.ReactNode} children
 * @property {string} [className]
 */

import { Children } from 'react'

// Design-system tooltip. Composes `.tooltip` + `.tooltip__bubble` from index.css.
// Hover/focus on the trigger shows the bubble; it hides itself otherwise.
// The CSS handles the show/hide via :hover/:focus-within, so no JS state needed.
//
// Props:
//   label    tooltip text
//   children trigger element

/** @param {TooltipProps & React.HTMLAttributes<HTMLSpanElement>} props */
export default function Tooltip({
  label,
  children,
  className = '',
  ...rest
}) {
  const classes = ['tooltip', className].filter(Boolean).join(' ')
  return (
    <span className={classes} {...rest}>
      {Children.only(children)}
      <span className="tooltip__bubble" role="tooltip">{label}</span>
    </span>
  )
}
