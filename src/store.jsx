import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const KEY = 'gbb-demo-state-v1'

export const defaultState = {
  school: null,
  peer: 'all',
  fixes: {},
  settled: {},
  reminded: {},
  alertActions: {},
  plan: 'free',
}

const StoreContext = createContext(null)

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...defaultState, ...JSON.parse(raw) } : defaultState
  } catch {
    return defaultState
  }
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* ignore */
    }
  }, [state])

  const update = useCallback((patch) => {
    setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }))
  }, [])

  const reset = useCallback(() => {
    try {
      localStorage.removeItem(KEY)
    } catch {
      /* ignore */
    }
    setState(defaultState)
  }, [])

  const showToast = useCallback((msg) => {
    setToast({ msg, id: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  return (
    <StoreContext.Provider value={{ state, update, reset, showToast, toast }}>{children}</StoreContext.Provider>
  )
}

export const useStore = () => useContext(StoreContext)
