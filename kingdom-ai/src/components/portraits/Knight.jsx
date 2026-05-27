function Knight() {
  return (
    <svg className="character-portrait" viewBox="0 0 150 150" role="img" aria-label="Knight portrait">
      <defs>
        <radialGradient id="knightGlow" cx="50%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#3a3142" />
          <stop offset="58%" stopColor="#11131b" />
          <stop offset="100%" stopColor="#0a0a0f" />
        </radialGradient>
        <linearGradient id="knightSteel" x1="28%" x2="76%" y1="18%" y2="92%">
          <stop offset="0%" stopColor="#4d5363" />
          <stop offset="45%" stopColor="#222633" />
          <stop offset="100%" stopColor="#10131b" />
        </linearGradient>
      </defs>
      <circle cx="75" cy="75" r="70" fill="url(#knightGlow)" stroke="#c9a84c" strokeWidth="4" />
      <path d="M26 134c7-34 24-51 49-51s42 17 49 51H26Z" fill="#171922" stroke="#c9a84c" strokeWidth="3" />
      <path d="M45 98h60l-8 35H53l-8-35Z" fill="#242936" stroke="#8d7431" strokeWidth="3" />
      <path d="M58 96 75 132 92 96" fill="none" stroke="#c9a84c" strokeWidth="3" />
      <path d="M52 39c3-21 12-32 23-32s20 11 23 32l9 13v35c-8 9-19 14-32 14s-24-5-32-14V52l9-13Z" fill="url(#knightSteel)" stroke="#c9a84c" strokeWidth="3" />
      <path d="M43 53h64v20H43V53Z" fill="#08090e" stroke="#c9a84c" strokeWidth="3" />
      <path d="M52 53v20M61 53v20M70 53v20M80 53v20M89 53v20M98 53v20" stroke="#c9a84c" strokeWidth="2" />
      <path d="M54 38c7-13 14-19 21-19s14 6 21 19H54Z" fill="#363b4a" stroke="#e8d5a3" strokeWidth="2" />
      <path d="M75 10v35" stroke="#e8d5a3" strokeWidth="4" strokeLinecap="round" />
      <path d="M47 84c8 9 17 13 28 13s20-4 28-13" fill="none" stroke="#e8d5a3" strokeWidth="2" />
      <path d="M110 26l6 91" stroke="#c9a84c" strokeWidth="5" strokeLinecap="round" />
      <path d="M98 40h29" stroke="#e8d5a3" strokeWidth="4" strokeLinecap="round" />
      <path d="M116 118l-8 18h16l-8-18Z" fill="#c9a84c" stroke="#e8d5a3" strokeWidth="1" />
      <path d="M27 82c10-9 20-12 31-8v48c-16-3-26-14-31-40Z" fill="#20242f" stroke="#c9a84c" strokeWidth="3" />
      <path d="M42 80v41M30 99h25" stroke="#8d7431" strokeWidth="3" />
      <path d="M38 88c7 4 12 4 18 0" fill="none" stroke="#e8d5a3" strokeWidth="2" />
    </svg>
  )
}

export default Knight
