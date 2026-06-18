import React from 'react'

export default function TimerCircle({secondsLeft,total}){
  const radius = 44
  const circumference = 2*Math.PI*radius
  const pct = Math.max(0, Math.min(1, secondsLeft/total))
  const offset = circumference*(1-pct)
  return (
    <svg width="110" height="110" viewBox="0 0 110 110">
      <defs>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <g transform="translate(55,55)">
        <circle r="50" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.04)" strokeWidth="4" />
        <circle r="44" fill="transparent" stroke="url(#g1)" strokeWidth="8" strokeDasharray={`${circumference} ${circumference}`} strokeDashoffset={offset} strokeLinecap="round" transform="rotate(-90)" />
        <text x="0" y="6" textAnchor="middle" fontSize="14" fill="#e6eef8">{secondsLeft}s</text>
      </g>
    </svg>
  )
}
