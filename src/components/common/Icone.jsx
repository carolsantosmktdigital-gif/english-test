function Icone({ nome, className = "", size = 24 }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true
  }

  const icones = {
    graduation: (
      <svg {...props}>
        <path d="M2.5 8.5 12 4l9.5 4.5L12 13 2.5 8.5Z" />
        <path d="M6.5 10.5v5.2c2.8 2.1 8.2 2.1 11 0v-5.2" />
        <path d="M21.5 8.5v6" />
      </svg>
    ),
    book: (
      <svg {...props}>
        <path d="M3.5 5.5c3.3-.7 6-.2 8.5 1.6v11c-2.5-1.8-5.2-2.3-8.5-1.6v-11Z" />
        <path d="M20.5 5.5c-3.3-.7-6-.2-8.5 1.6v11c2.5-1.8 5.2-2.3 8.5-1.6v-11Z" />
      </svg>
    ),
    user: (
      <svg {...props}>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.5 19c.7-4 3-6 6.5-6s5.8 2 6.5 6" />
      </svg>
    ),
    list: (
      <svg {...props}>
        <path d="M9 6h11M9 12h11M9 18h11" />
        <path d="M4 6h.01M4 12h.01M4 18h.01" strokeWidth="3" />
      </svg>
    ),
    award: (
      <svg {...props}>
        <circle cx="12" cy="9" r="5" />
        <path d="m8.7 13-1.2 7 4.5-2.4 4.5 2.4-1.2-7" />
        <path d="m12 6.3.8 1.6 1.8.3-1.3 1.2.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.2 1.8-.3.8-1.6Z" />
      </svg>
    ),
    chart: (
      <svg {...props}>
        <path d="M4 20V11h4v9H4ZM10 20V7h4v13h-4ZM16 20V3h4v17h-4Z" />
      </svg>
    ),
    trophy: (
      <svg {...props}>
        <path d="M8 4h8v3.5c0 3-1.7 5.5-4 6.5-2.3-1-4-3.5-4-6.5V4Z" />
        <path d="M8 6H4.5v1.5c0 2.2 1.4 3.8 3.7 4.2M16 6h3.5v1.5c0 2.2-1.4 3.8-3.7 4.2" />
        <path d="M12 14v3M8.5 20h7M10 17h4" />
      </svg>
    ),
    checkCircle: (
      <svg {...props}><circle cx="12" cy="12" r="9" /><path d="m8 12 2.6 2.6L16.5 9" /></svg>
    ),
    xCircle: (
      <svg {...props}><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6M15 9l-6 6" /></svg>
    ),
    star: (
      <svg {...props}><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" /></svg>
    ),
    home: (
      <svg {...props}><path d="m3 11 9-7 9 7" /><path d="M5.5 10v10h13V10M9.5 20v-6h5v6" /></svg>
    ),
    refresh: (
      <svg {...props}><path d="M20 7v5h-5" /><path d="M19 12a7 7 0 1 1-2-5" /></svg>
    ),
    shield: (
      <svg {...props}>
        <path d="M12 3 5 6v5c0 4.8 2.8 8.2 7 10 4.2-1.8 7-5.2 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    plant: (
      <svg {...props}>
        <path d="M12 20v-8" />
        <path d="M12 13c-3-1-4.5-3-4.5-5.5 3 .2 4.5 2 4.5 5.5Z" />
        <path d="M12 11c2.8-.8 4.4-2.6 4.7-5.2-3 .1-4.6 1.9-4.7 5.2Z" />
        <path d="M8 20h8l1-5H7l1 5Z" />
      </svg>
    ),
    books: (
      <svg {...props}>
        <path d="M4 17h15v3H4zM6 12h14v3H6zM4 7h15v3H4zM7 4h13v3H7z" />
      </svg>
    )
  }

  return icones[nome] || null
}
export default Icone