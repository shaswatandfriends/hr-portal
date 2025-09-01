"use client"

import * as React from "react"
import { useTheme } from "next-themes"

export function AnimatedThemeToggle() {
  const { theme, setTheme } = useTheme()
  // We need to wait for the component to be mounted before we can know the theme
  // to avoid a hydration mismatch.
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  if (!mounted) {
    // Render a placeholder until the component is mounted
    return <div style={{width: 'var(--toggle-width)', height: 'var(--toggle-height)'}} />
  }

  const handleToggle = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  }

  return (
    <div
      className="toggle"
      role="switch"
      aria-checked={theme === "dark"}
      tabIndex={0}
      aria-label="Toggle dark mode"
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
    >
      {/* Day scene */}
      <div className="scene day" aria-hidden="true">
        <svg viewBox="0 0 140 56" xmlns="http://www.w3.org/2000/svg" >
          {/* Sky background */}
          <rect width="140" height="56" fill="#87ceeb" rx="28" ry="28"/>
          {/* Sun core */}
          <circle cx="105" cy="28" r="12" fill="#ffba08" />
          {/* Sun rays */}
          <g className="sun-rays" stroke="#ffba08" strokeWidth="2" strokeLinecap="round">
            <line x1="105" y1="4" x2="105" y2="14"/>
            <line x1="105" y1="42" x2="105" y2="52"/>
            <line x1="89" y1="11" x2="82" y2="6"/>
            <line x1="121" y1="11" x2="128" y2="6"/>
            <line x1="89" y1="45" x2="82" y2="50"/>
            <line x1="121" y1="45" x2="128" y2="50"/>
            <line x1="70" y1="28" x2="60" y2="28"/>
            <line x1="140" y1="28" x2="130" y2="28"/>
          </g>
          {/* Clouds */}
          <ellipse className="cloud" cx="30" cy="30" rx="22" ry="12"/>
          <ellipse className="cloud" cx="70" cy="40" rx="28" ry="14"/>
          {/* Birds */}
          <path className="bird" d="M20 35 q10 -15 20 0" />
          <path className="bird" d="M50 30 q10 -12 20 0" />
        </svg>
      </div>

      {/* Night scene */}
      <div className="scene night" aria-hidden="true">
        <svg viewBox="0 0 140 56" xmlns="http://www.w3.org/2000/svg" >
          {/* Night sky background */}
          <rect className="night-bg" width="140" height="56" fill="#0a1a3a" rx="28" ry="28"/>
          {/* Moon glow */}
          <circle className="moon-glow" cx="105" cy="28" r="14"/>
          {/* Moon */}
          <circle cx="105" cy="28" r="12" fill="#f0e68c" />
          <circle cx="115" cy="22" r="12" fill="#0a1a3a" />
          {/* Clouds */}
          <ellipse className="night-cloud" cx="30" cy="30" rx="25" ry="12"/>
          <ellipse className="night-cloud" cx="75" cy="40" rx="30" ry="15"/>
          {/* Stars */}
          <circle className="star" cx="15" cy="10" r="1.3"/>
          <circle className="star" cx="50" cy="12" r="1.0"/>
          <circle className="star" cx="85" cy="16" r="1.4"/>
          <circle className="star" cx="115" cy="8" r="1.1"/>
        </svg>
      </div>

      {/* Toggle knob */}
      <div className="toggle-knob">
        {/* Sun Icon */}
        <svg className="icon sun" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" >
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/>
          <line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/>
          <line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
        {/* Moon Icon */}
        <svg className="icon moon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" >
          <path d="M21 12.79A9 9 0 0112.21 3 7 7 0 0012 17a7 7 0 009-4.21z"/>
        </svg>
      </div>
    </div>
  )
}
