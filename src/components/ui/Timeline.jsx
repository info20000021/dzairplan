/**
 * @typedef {Object} TimelineItem
 * @property {React.ReactNode} [time]
 * @property {React.ReactNode} [title]
 * @property {React.ReactNode} [desc]
 */

/**
 * @typedef {Object} TimelineProps
 * @property {TimelineItem[]} [items]
 * @property {string} [className]
 */

import React from 'react'

// Design-system timeline. Composes `.timeline`, `.timeline__item`,
// `.timeline__time`, `.timeline__title`, `.timeline__desc` from index.css.
//
// Props:
//   items array of { time, title, desc } rendered in order
//   className optional extra class

/** @param {TimelineProps & React.HTMLAttributes<HTMLDivElement>} props */
export default function Timeline({
  items = [],
  className = '',
  ...rest
}) {
  const classes = ['timeline', className].filter(Boolean).join(' ')

  return (
    <div className={classes} {...rest}>
      {items.map((item, i) => (
        <div key={i} className="timeline__item">
          {item.time ? <span className="timeline__time">{item.time}</span> : null}
          {item.title ? <h3 className="timeline__title">{item.title}</h3> : null}
          {item.desc ? <p className="timeline__desc">{item.desc}</p> : null}
        </div>
      ))}
    </div>
  )
}
