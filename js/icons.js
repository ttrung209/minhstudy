// ============================================================
// MinhStudy Custom Crisp Vector UI Icons
// Replaces flat/tilted OS emojis with bright, kid-friendly SVGs
// ============================================================

export const SVG_ICONS = {
  speaker: `<svg class="ui-svg ui-svg--speaker" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M11 5.2a1 1 0 0 0-1.64-.77L5.6 7.5H3a1.5 1.5 0 0 0-1.5 1.5v6A1.5 1.5 0 0 0 3 16.5h2.6l3.76 3.07A1 1 0 0 0 11 18.8V5.2z" fill="currentColor"/>
    <path d="M14.8 8.7a4.6 4.6 0 0 1 0 6.6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M18.1 5.6a9 9 0 0 1 0 12.8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,

  slow: `<svg class="ui-svg ui-svg--slow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9.2" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.2"/>
    <path d="M12 7.2V12l3.4 2.2" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  headphones: `<svg class="ui-svg ui-svg--head" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 13a8 8 0 0 1 16 0" stroke="#1CB0F6" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="2.5" y="12.5" width="4.5" height="7.5" rx="2.2" fill="#1CB0F6"/>
    <rect x="17" y="12.5" width="4.5" height="7.5" rx="2.2" fill="#1CB0F6"/>
    <path d="M4.2 14.5v3.5M19.8 14.5v3.5" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" opacity="0.65"/>
  </svg>`,

  heart: `<svg class="ui-svg ui-svg--heart" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 21.2l-1.4-1.28C5.3 15.1 2 12.05 2 8.4 2 5.38 4.38 3 7.4 3c1.72 0 3.37.8 4.6 2.1C13.23 3.8 14.88 3 16.6 3 19.62 3 22 5.38 22 8.4c0 3.65-3.3 6.7-8.6 11.52L12 21.2z" fill="#FF4B6E"/>
    <path d="M6.4 6.6c-.9.5-1.5 1.4-1.6 2.4" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" opacity="0.55"/>
  </svg>`,

  sparkle: `<svg class="ui-svg ui-svg--sparkle" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M11 2l2.1 6.2L19.3 10.3l-6.2 2.1L11 18.6l-2.1-6.2L2.7 10.3l6.2-2.1L11 2z" fill="#FFD43B"/>
    <path d="M19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9L19 15z" fill="#FFF3BF"/>
  </svg>`,

  mic: `<svg class="ui-svg ui-svg--mic" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="8.5" y="2.5" width="7" height="11.5" rx="3.5" fill="currentColor"/>
    <path d="M5.5 10.5v1a6.5 6.5 0 0 0 13 0v-1" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M12 18v3.5M8.8 21.5h6.4" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>
  </svg>`,

  arrowRight: `<svg class="ui-svg ui-svg--arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  phonicsMusic: `<svg class="ui-svg ui-svg--phonics" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="phBg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF6B9A"/>
        <stop offset="50%" stop-color="#FFB800"/>
        <stop offset="100%" stop-color="#38BDF8"/>
      </linearGradient>
      <linearGradient id="phNote" x1="14" y1="8" x2="36" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#FEF08A"/>
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#phBg)"/>
    <!-- Colorful rainbow xylophone bars at bottom -->
    <rect x="8" y="33" width="6" height="9" rx="3" fill="#FF4B6E" stroke="#FFFFFF" stroke-width="1.3"/>
    <rect x="16" y="31" width="6" height="11" rx="3" fill="#FF9600" stroke="#FFFFFF" stroke-width="1.3"/>
    <rect x="24" y="32" width="6" height="10" rx="3" fill="#58CC02" stroke="#FFFFFF" stroke-width="1.3"/>
    <rect x="32" y="33" width="6" height="9" rx="3" fill="#8B5CF6" stroke="#FFFFFF" stroke-width="1.3"/>
    <!-- Joyful beaming eighth notes -->
    <path d="M20 26V13.5L34 10.5V23" stroke="url(#phNote)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M20 17.5L34 14.5" stroke="#FFF9DB" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="16.5" cy="26.5" rx="4.4" ry="3.4" transform="rotate(-14 16.5 26.5)" fill="#FFFFFF"/>
    <ellipse cx="30.5" cy="23.5" rx="4.4" ry="3.4" transform="rotate(-14 30.5 23.5)" fill="#FEF08A"/>
    <!-- Golden Sparkle -->
    <path d="M11 8.5L12.1 11.4L15 12.5L12.1 13.6L11 16.5L9.9 13.6L7 12.5L9.9 11.4L11 8.5Z" fill="#FFF3B0"/>
  </svg>`,
};
