/**
 * @typedef {Object} PillProps
 * @property {string} label
 * @property {boolean} [pressed]
 * @property {React.MouseEventHandler} [onClick]
 * @property {string} [className]
 */

import React from 'react'

// Design-system filter pill. Composes `.pill` from index.css (used within `.pill-row`).
//
// Props:
//   label   text shown on the pill
//   pressed when true adds aria-pressed='true' (active state)
//   onClick toggle handler
//   className optional extra class
/** @param {PillProps & React.ButtonHTMLAttributes<HTMLButtonElement>} props */
export default function Pill({
  label,
  pressed = false,
  onClick,
  className = '',
  ...rest
}) {
  const classes = ['pill', className].filter(Boolean).join(' ')

  return (
    <button
      type="button"
      className={classes}
      aria-pressed={pressed}
      role="switch"
      onClick={onClick}
      {...rest}
    >
      {label}
    </button>
  )
}
