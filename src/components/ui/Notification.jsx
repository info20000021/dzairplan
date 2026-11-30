/**
 * @typedef {Object} NotificationProps
 * @property {'success'|'danger'|'warning'|'info'} [variant]
 * @property {string} [title]
 * @property {React.ReactNode} [body]
 * @property {() => void} [onClose]
 * @property {string} [className]
 */

import React from 'react'

// Design-system notification. Composes `.notification` (+ variants
// `--success/--danger/--warning`, `.notification__title`, `.notification__body`) from index.css.
//
// Props:
//   variant   'success' | 'danger' | 'warning' | 'info' (default 'info')
//   title     optional bold title line
//   body      descriptive text
//   onClose   optional callback; renders a close button when provided
//   className optional extra class

/** @param {NotificationProps & React.HTMLAttributes<HTMLDivElement>} props */
export default function Notification({
  variant = 'info',
  title,
  body,
  onClose,
  className = '',
  ...rest
}) {
  const variantClass = variant === 'info' ? '' : `notification--${variant}`
  const classes = ['notification', variantClass, className].filter(Boolean).join(' ')

  return (
    <div className={classes} role="status" aria-live="polite" {...rest}>
      {title ? <h3 className="notification__title">{title}</h3> : null}
      {body ? <p className="notification__body">{body}</p> : null}
      {onClose ? (
        <button type="button" className="notification__close" onClick={onClose} aria-label="Close notification">
          ✕
        </button>
      ) : null}
    </div>
  )
}
