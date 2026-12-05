"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { designs, getDesignById } from "@/lib/catalog"

// Only unique design IDs are stored; never personal details.
const STORAGE_KEY = "mehndi:selectedDesigns:v1"
const validIds = new Set(designs.map((d) => d.id))

type SelectionContextValue = {
  ids: string[]
  count: number
  hydrated: boolean
  has: (id: string) => boolean
  toggle: (id: string) => boolean
  remove: (id: string) => void
  clear: () => void
}

const SelectionContext = createContext<SelectionContextValue | null>(null)

function readStored(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []
    // Discard anything that is not a string or no longer exists in the catalog.
    return Array.from(new Set(parsed.filter((x): x is string => typeof x === "string" && validIds.has(x))))
  } catch {
    return []
  }
}

export function SelectionProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([])
  const [hydrated, setHydrated] = useState(false)
  const [status, setStatus] = useState("")

  useEffect(() => {
    setIds(readStored())
    setHydrated(true)
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setIds(readStored())
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    } catch {
      // storage unavailable: selection simply won't persist
    }
  }, [ids, hydrated])

  const has = useCallback((id: string) => ids.includes(id), [ids])

  const toggle = useCallback(
    (id: string) => {
      const wasSelected = ids.includes(id)
      const title = getDesignById(id)?.title ?? id
      setIds(wasSelected ? ids.filter((x) => x !== id) : [...ids, id])
      setStatus(wasSelected ? `${title} removed from My Mehendi Selection` : `${title} added to My Mehendi Selection`)
      return !wasSelected
    },
    [ids],
  )

  const remove = useCallback(
    (id: string) => {
      const title = getDesignById(id)?.title ?? id
      setIds((prev) => prev.filter((x) => x !== id))
      setStatus(`${title} removed from My Mehendi Selection`)
    },
    [],
  )

  const clear = useCallback(() => {
    setIds([])
    setStatus("My Mehendi Selection cleared")
  }, [])

  const value = useMemo(
    () => ({ ids, count: ids.length, hydrated, has, toggle, remove, clear }),
    [ids, hydrated, has, toggle, remove, clear],
  )

  return (
    <SelectionContext.Provider value={value}>
      {children}
      <div role="status" aria-live="polite" className="sr-only">
        {status}
      </div>
    </SelectionContext.Provider>
  )
}

export function useSelection() {
  const ctx = useContext(SelectionContext)
  if (!ctx) throw new Error("useSelection must be used inside SelectionProvider")
  return ctx
}