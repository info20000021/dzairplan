/**
 * @typedef {Object} DropdownItem
 * @property {string} label
 * @property {() => void} [onClick]
 * @property {React.ReactNode} [icon]
 * @property {boolean} [selected]
 * @property {boolean} [divider]
 */

/**
 * @typedef {Object} DropdownProps
 * @property {React.ReactNode} [children]
 * @property {DropdownItem[]} [items]
 * @property {boolean} [open]
 * @property {string} [className]
 */

import React from 'react'

/** @param {DropdownProps & React.HTMLAttributes<HTMLDivElement>} props */
export default function Dropdown({
  children,
  items = [],
  open: openProp,
  className = '',
  ...rest
}) {
  const [open, setOpen] = React.useState(false)
  const isOpen = openProp === undefined ? open : openProp

  const toggle = React.useCallback(() => setOpen((o) => !o), [])
  const close = React.useCallback(() => setOpen(false), [])
  const select = React.useCallback((item) => {
    item.onClick?.()
    setOpen(false)
  }, [])

  const ariaControls = `dropdown-menu-${Math.random().toString(36).slice(2)}`

  return (
    <div
      className={['dropdown', className].filter(Boolean).join(' ')}
      {...rest}
      onMouseLeave={close}
    >
      <button
        type="button"
        className="dropdown__trigger"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={ariaControls}
        onClick={toggle}
      >
        {children}
      </button>

      <div
        className="dropdown__menu"
        id={ariaControls}
        hidden={!isOpen}
        role="menu"
      >
        {items.map((item, i) => {
          if (item.divider) {
            return (
              <div key={i} className="dropdown__sep" role="separator" aria-orientation="horizontal" />
            )
          }
          return (
            <button
              key={i}
              type="button"
              className="dropdown__item"
              role="menuitem"
              aria-selected={item.selected === true}
              onClick={() => select(item)}
            >
              {item.icon ? <span aria-hidden="true">{item.icon}</span> : null}
              {item.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
