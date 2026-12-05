export default function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#003262" />
      <circle cx="20" cy="21" r="7" fill="#FDB515" />
      <circle cx="44" cy="21" r="7" fill="#FDB515" />
      <circle cx="32" cy="36" r="17" fill="#FDB515" />
      <circle cx="20" cy="21" r="3" fill="#003262" opacity=".25" />
      <circle cx="44" cy="21" r="3" fill="#003262" opacity=".25" />
      <text x="32" y="44" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="20" fill="#003262">
        $
      </text>
    </svg>
  )
}
