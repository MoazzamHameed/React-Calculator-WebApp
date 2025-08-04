import React from 'react'

export default function Button({ label, value, onClick }) {
  return (
    <div>
      <button value={value} onClick={onClick}>
        {label}
      </button>
    </div>
  )
}
