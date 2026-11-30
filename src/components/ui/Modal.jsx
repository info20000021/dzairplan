/**
 * @typedef {Object} ModalProps
 * @property {boolean} isOpen
 * @property {() => void} onClose
 * @property {string} [title]
 * @property {React.ReactNode} [footer]
 * @property {'md'|'sm'} [size]
 * @property {React.ReactNode} [children]
 * @property {string} [className]
 */

import React from 'react'

const Modal = (
  /** @param {ModalProps & React.HTMLAttributes<HTMLDivElement>} props */
  { isOpen, onClose, title, footer, size = 'md', children, className = '', ...rest }
) => {
  const panelRef = React.useRef(null)

  const handleEsc = React.useCallback(
    (e) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose]
  )

  React.useEffect(() => {
    if (!isOpen) return undefined
    document.addEventListener('keydown', handleEsc)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = prev
    }
  }, [isOpen, handleEsc])

  if (!isOpen) return null

  const panelClass = ['modal__panel', size === 'sm' ? 'modal__panel--sm' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="modal" role="presentation">
      <div className="modal__overlay" onClick={onClose} aria-hidden="true" />
      <div className={panelClass} role="dialog" aria-modal="true" ref={panelRef} {...rest}>
        <header className="modal__header">
          {title ? <h2 className="modal__title">{title}</h2> : <span className="visually-hidden">Dialog</span>}
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close dialog">
            ✕
          </button>
        </header>

        {children}

        {footer ? <div className="modal__footer">{footer}</div> : null}
      </div>
    </div>
  )
}

export default Modal
