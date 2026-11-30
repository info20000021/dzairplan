/**
 * @typedef {Object} ProgressBarProps
 * @property {number} value
 * @property {'default'|'accent'|'danger'} [variant]
 * @property {string} [label]
 * @property {string} [className]
 */

import React from 'react'

// Design-system progress bar. Composes `.progress` (+ variants `--accent/--danger`,
// `.progress__fill`) from index.css.
//
// Props:
//   value   current value (0..100)
//   variant 'default' | 'accent' | 'danger'
//   label   optional accessible label
//   className optional extra class

/** @param {ProgressBarProps & React.HTMLAttributes<HTMLDivElement>} props */
export default function ProgressBar({
  value = 0,
  variant = 'default',
  label = 'Progress',
  className = '',
  ...rest
}) {
  const percent = Math.min(100, Math.max(0, value))
  const variantClass = variant === 'default' ? '' : `progress--${variant}`
  const classes = ['progress', variantClass, className].filter(Boolean).join(' ')

  return (
    <div className={classes} role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label={label} {...rest}>
      <span className="progress__fill" style={{ width: `${percent}%` }} />
    </div>
  )
}
