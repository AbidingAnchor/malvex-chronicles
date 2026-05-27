function Mage() {
  return (
    <svg className="character-portrait" viewBox="0 0 150 150" role="img" aria-label="Mage portrait">
      <defs>
        <radialGradient id="mageGlow" cx="58%" cy="26%" r="76%">
          <stop offset="0%" stopColor="#3a3150" />
          <stop offset="52%" stopColor="#15121f" />
          <stop offset="100%" stopColor="#0a0a0f" />
        </radialGradient>
        <radialGradient id="orbGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#fff3bd" />
          <stop offset="48%" stopColor="#e8d5a3" />
          <stop offset="100%" stopColor="#c9a84c" />
        </radialGradient>
      </defs>
      <circle cx="75" cy="75" r="70" fill="url(#mageGlow)" stroke="#c9a84c" strokeWidth="4" />
      <path d="M26 135c8-38 24-57 49-57s41 19 49 57H26Z" fill="#161225" stroke="#c9a84c" strokeWidth="3" />
      <path d="M48 72c4-28 13-44 27-44s23 16 27 44l-13 38H61L48 72Z" fill="#251d3d" stroke="#c9a84c" strokeWidth="3" />
      <path d="M45 50 75 7l30 43H45Z" fill="#2c2248" stroke="#c9a84c" strokeWidth="3" />
      <path d="M58 44c10 5 23 5 34 0" fill="none" stroke="#e8d5a3" strokeWidth="2" />
      <path d="M57 72c6 9 12 13 18 13s12-4 18-13" stroke="#e8d5a3" strokeWidth="2" fill="none" />
      <path d="M58 108c8 7 14 10 17 10s9-3 17-10" stroke="#c9a84c" strokeWidth="3" fill="none" />
      <path d="M101 32v95" stroke="#8d7431" strokeWidth="6" strokeLinecap="round" />
      <circle cx="101" cy="28" r="14" fill="url(#orbGlow)" stroke="#c9a84c" strokeWidth="3" />
      <circle cx="101" cy="28" r="22" fill="none" stroke="rgba(201,168,76,0.35)" strokeWidth="3" />
      <path d="M101 3v11M126 28h-11M119 10l-8 8M83 10l8 8" stroke="#e8d5a3" strokeWidth="3" strokeLinecap="round" />
      <path d="M44 94c9 12 19 18 31 18s22-6 31-18" fill="none" stroke="#352957" strokeWidth="9" strokeLinecap="round" />
      <path d="M57 96h36M64 105h22" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" />
      <circle cx="37" cy="48" r="3" fill="#e8d5a3" />
      <circle cx="29" cy="70" r="2" fill="#c9a84c" />
      <circle cx="119" cy="76" r="2" fill="#e8d5a3" />
      <path d="M32 58c9-5 16-5 23 0M118 88c-8 5-15 5-22 0" stroke="#c9a84c" strokeWidth="2" fill="none" />
    </svg>
  )
}

export default Mage
