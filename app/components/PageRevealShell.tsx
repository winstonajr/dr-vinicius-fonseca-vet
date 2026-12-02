'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import LoadingSkeleton from './LoadingSkeleton'

interface PageRevealContextValue {
  notifyHeroReady: () => void
}

const PageRevealContext = createContext<PageRevealContextValue>({
  notifyHeroReady: () => {},
})

export function usePageReveal() {
  return useContext(PageRevealContext)
}

export default function PageRevealShell({
  children,
}: {
  children: React.ReactNode
}) {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const fallbackTimer = window.setTimeout(() => {
      setIsReady(true)
    }, 3500)

    return () => window.clearTimeout(fallbackTimer)
  }, [])

  const notifyHeroReady = () => {
    setIsReady(true)
  }

  return (
    <PageRevealContext.Provider value={{ notifyHeroReady }}>
      {!isReady && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-[var(--color-ground)]">
          <LoadingSkeleton />
        </div>
      )}
      {children}
    </PageRevealContext.Provider>
  )
}
