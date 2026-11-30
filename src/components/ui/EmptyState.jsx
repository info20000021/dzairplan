/**
 * @typedef {Object} EmptyStateProps
 * @property {React.ReactNode} [icon]
 * @property {React.ReactNode} [title]
 * @property {React.ReactNode} [body]
 * @property {React.ReactNode} [action]
 * @property {string} [className]
 */

import React from 'react'

/** @param {EmptyStateProps & React.HTMLAttributes<HTMLDivElement>} props */
export default function EmptyState({
  icon,
  title,
  body,
  action,
  className = '',
  ...rest
}) {
  const classes = ['empty-state', className].filter(Boolean).join(' ')

  return (
    <div className={classes} {...rest}>
      {icon ? <div className="empty-state__icon" aria-hidden="true">{icon}</div> : null}
      {title ? <h2 className="empty-state__title">{title}</h2> : null}
      {body ? <p className="empty-state__body">{body}</p> : null}
      {action ? <div>{action}</div> : null}
    </div>
  )
}
