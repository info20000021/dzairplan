/**
 * @typedef {Object} StatProps
 * @property {React.ReactNode} label
 * @property {React.ReactNode} value
 * @property {React.ReactNode} [delta]
 * @property {'up'|'down'} [deltaDir]
 * @property {string} [className]
 */

import React from 'react'

// Design-system stat tile. Composes `.stat`, `.stat__label`, `.stat__value`,
// `.stat__delta` (+ variants `--up/--down`) from index.css.
//
// Props:
//   label   small label text above the value
//   value   main value (number or string)
//   delta   optional change indicator; prefix with '+' / '-' or pass a string
//   deltaDir 'up' | 'down' | undefined — controls delta color
//   className optional extra class

/** @param {StatProps & React.HTMLAttributes<HTMLDivElement>} props */
export default function Stat({
  label,
  value,
  delta,
  deltaDir,
  className = '',
  ...rest
}) {
  const deltaClass = ['stat__delta', deltaDir ? `stat__delta--${deltaDir}` : '']
    .filter(Boolean)
    .join(' ')
  const classes = ['stat', className].filter(Boolean).join(' ')

  return (
    <div className={classes} {...rest}>
      <span className="stat__label">{label}</span>
      <span className="stat__value">{value}</span>
      {delta != null ? <span className={deltaClass}>{delta}</span> : null}
    </div>
  )
}
