/**
 * @typedef {Object} InputProps
 * @property {string} [label]
 * @property {string} [hint]
 * @property {string} [error]
 * @property {boolean} [invalid]
 * @property {string} [className]
 * @property {string} [inputClassName]
 * @property {string} [id]
 */

import React from 'react'

// Design-system form input. Composes `.field`, `.field__label`, `.field__hint`,
// `.field__error` and `.input` from index.css.
//
// Props:
//   label        optional field label text
//   hint         optional helper text below the input
//   error        optional error message rendered in .field__error
//   invalid      when true adds .input--invalid and aria-invalid
//   className    optional extra class on the root field
//   inputClassName optional extra class on the <input>
//   remaining props are spread onto the <input> (value, onChange, placeholder, type...)

/** @param {InputProps & React.InputHTMLAttributes<HTMLInputElement>} props */
export default function Input({
  label,
  hint,
  error,
  invalid,
  className = '',
  inputClassName = '',
  id,
  ...rest
}) {
  const classes = ['field', className].filter(Boolean).join(' ')
  const inputClasses = ['input', invalid ? 'input--invalid' : '', inputClassName]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      {label ? <label className="field__label" htmlFor={id}>{label}</label> : null}
      <input
        type="text"
        className={inputClasses}
        id={id}
        aria-invalid={invalid || undefined}
        {...rest}
      />
      {hint ? <p className="field__hint">{hint}</p> : null}
      {error ? <p className="field__error" role="alert">{error}</p> : null}
    </div>
  )
}
