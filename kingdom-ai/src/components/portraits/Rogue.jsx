function Rogue() {
  return (
    <svg className="character-portrait" viewBox="0 0 150 150" role="img" aria-label="Rogue portrait">
      <defs>
        <radialGradient id="rogueGlow" cx="50%" cy="34%" r="72%">
          <stop offset="0%" stopColor="#292234" />
          <stop offset="58%" stopColor="#111018" />
          <stop offset="100%" stopColor="#0a0a0f" />
        </radialGradient>
        <linearGradient id="rogueCloak" x1="25%" x2="75%" y1="10%" y2="100%">
          <stop offset="0%" stopColor="#2b2534" />
          <stop offset="52%" stopColor="#15131c" />
          <stop offset="100%" stopColor="#07080d" />
        </linearGradient>
      </defs>
      <circle cx="75" cy="75" r="70" fill="url(#rogueGlow)" stroke="#c9a84c" strokeWidth="4" />
      <path d="M22 135c8-37 25-55 53-55s45 18 53 55H22Z" fill="#111018" stroke="#c9a84c" strokeWidth="3" />
      <path d="M30 75c8-39 23-59 45-59s37 20 45 59c-11 18-26 27-45 27S41 93 30 75Z" fill="url(#rogueCloak)" stroke="#c9a84c" strokeWidth="3" />
      <path d="M47 73c5-22 14-33 28-33s23 11 28 33c-8 11-17 17-28 17s-20-6-28-17Z" fill="#08090e" />
      <path d="M47 72h56" stroke="#c9a84c" strokeWidth="3" strokeLinecap="round" />
      <path d="M56 73c7 5 13 7 19 7s12-2 19-7" stroke="#e8d5a3" strokeWidth="2" fill="none" />
      <path d="M43 44c9-19 20-28 32-28s23 9 32 28" stroke="#0e0d14" strokeWidth="18" strokeLinecap="round" />
      <path d="M43 44c9-19 20-28 32-28s23 9 32 28" stroke="#c9a84c" strokeWidth="3" strokeLinecap="round" />
      <path d="M41 104 70 75" stroke="#8d7431" strokeWidth="7" strokeLinecap="round" />
      <path d="M31 115l19-5-11-11-8 16Z" fill="#e8d5a3" stroke="#c9a84c" strokeWidth="2" />
      <path d="M109 104 80 75" stroke="#8d7431" strokeWidth="7" strokeLinecap="round" />
      <path d="M119 115l-19-5 11-11 8 16Z" fill="#e8d5a3" stroke="#c9a84c" strokeWidth="2" />
      <path d="M37 91c8 17 20 26 38 26s30-9 38-26" fill="none" stroke="#2b2534" strokeWidth="9" strokeLinecap="round" />
      <path d="M49 118c6-13 15-19 26-19s20 6 26 19" fill="none" stroke="#c9a84c" strokeWidth="2" />
      <circle cx="60" cy="68" r="2" fill="#e8d5a3" />
      <circle cx="90" cy="68" r="2" fill="#e8d5a3" />
    </svg>
  )
}

export default Rogue
