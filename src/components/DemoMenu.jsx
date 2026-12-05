import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { steps } from '../steps.js'
import { useStore } from '../store.jsx'
import Icon from './Icon.jsx'

export default function DemoMenu() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { reset, showToast } = useStore()
  const idx = Math.max(0, steps.findIndex((s) => s.path === location.pathname))

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea')) return
      if (e.key === 'ArrowRight' && idx < steps.length - 1) navigate(steps[idx + 1].path)
      if (e.key === 'ArrowLeft' && idx > 0) navigate(steps[idx - 1].path)
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [idx, navigate])

  const go = (i) => navigate(steps[i].path)
  const doReset = () => {
    reset()
    navigate('/')
    setOpen(false)
    showToast('Demo reset')
  }

  return (
    <>
      <button
        className={`demo-fab ${location.pathname === '/' ? 'demo-fab--welcome' : ''}`}
        onClick={() => setOpen(true)}
        aria-label="Open demo menu"
      >
        <Icon name="play" size={12} stroke={0} style={{ fill: 'currentColor' }} />
        Demo <span className="demo-fab__count">{idx + 1}/{steps.length}</span>
      </button>

      {open && (
        <div className="sheet-backdrop" onClick={() => setOpen(false)}>
          <div className="sheet" role="dialog" aria-label="Demo menu" onClick={(e) => e.stopPropagation()}>
            <div className="sheet__grip" />
            <div className="sheet__head">
              <div>
                <div className="sheet__eyebrow">Demo mode · sample data</div>
                <h2 className="sheet__title">Jump to a step</h2>
              </div>
              <button className="icon-btn icon-btn--plain" onClick={() => setOpen(false)} aria-label="Close">
                <Icon name="x" />
              </button>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.path}>
                  <button className={`step ${i === idx ? 'step--active' : ''}`} onClick={() => go(i)}>
                    <span className="step__num">{i + 1}</span>
                    <span className="step__text">
                      <span className="step__label">{s.label}</span>
                      <span className="step__hint">{s.hint}</span>
                    </span>
                    {i === idx ? <span className="step__here">You're here</span> : <Icon name="chevronRight" size={18} />}
                  </button>
                </li>
              ))}
            </ol>
            <div className="sheet__nav">
              <button className="btn btn--ghost" disabled={idx === 0} onClick={() => go(idx - 1)}>
                <Icon name="chevronLeft" size={18} /> Back
              </button>
              <button className="btn btn--primary" disabled={idx === steps.length - 1} onClick={() => go(idx + 1)}>
                Next <Icon name="chevronRight" size={18} />
              </button>
            </div>
            <button className="btn btn--reset" onClick={doReset}>
              <Icon name="reset" size={18} /> Reset demo
            </button>
          </div>
        </div>
      )}
    </>
  )
}
