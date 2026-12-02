import React from 'react'

export default function LoadingSkeleton() {
  return (
    <div
      className="min-h-screen bg-[var(--color-ground)]"
      aria-busy="true"
      aria-label="Carregando conteúdo da página"
    >
      <div className="border-b border-[var(--color-spruce-border)] bg-[var(--color-spruce)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
          <div className="h-3.5 w-48 animate-pulse rounded bg-[#224B40]" />
          <div className="h-3.5 w-28 animate-pulse rounded bg-[#224B40]" />
        </div>
      </div>

      <div className="border-b border-[var(--color-rule)] bg-[var(--color-ground)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 animate-pulse rounded-md bg-[var(--color-surface-sage)]" />
            <div className="h-5 w-40 animate-pulse rounded bg-[var(--color-surface-sage)]" />
          </div>
          <div className="hidden items-center gap-6 md:flex">
            <div className="h-4 w-14 animate-pulse rounded bg-[var(--color-surface-muted)]" />
            <div className="h-4 w-14 animate-pulse rounded bg-[var(--color-surface-muted)]" />
            <div className="h-4 w-16 animate-pulse rounded bg-[var(--color-surface-muted)]" />
            <div className="h-4 w-14 animate-pulse rounded bg-[var(--color-surface-muted)]" />
            <div className="h-10 w-36 animate-pulse rounded-md bg-[var(--color-surface-sage)]" />
          </div>
        </div>
      </div>

      <section className="border-b border-[var(--color-rule)] bg-[var(--color-ground)] pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="h-12 w-full max-w-xl animate-pulse rounded-md bg-[var(--color-surface-sage)] sm:h-14" />
              <div className="mt-3 h-12 w-4/5 max-w-lg animate-pulse rounded-md bg-[var(--color-surface-sage)] sm:h-14" />

              <div className="mt-6 space-y-2.5">
                <div className="h-4 w-full max-w-xl animate-pulse rounded bg-[var(--color-surface-muted)]" />
                <div className="h-4 w-5/6 max-w-lg animate-pulse rounded bg-[var(--color-surface-muted)]" />
                <div className="h-4 w-2/3 max-w-md animate-pulse rounded bg-[var(--color-surface-muted)]" />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="h-12 w-60 animate-pulse rounded-md bg-[var(--color-surface-sage)]" />
                <div className="h-5 w-40 animate-pulse rounded bg-[var(--color-surface-muted)]" />
              </div>
            </div>

            <div className="mt-10 rounded-lg border border-[var(--color-rule-strong)] bg-white p-5">
              <div className="mb-4 flex items-center justify-between border-b border-[var(--color-rule)] pb-3">
                <div className="h-4 w-64 animate-pulse rounded bg-[var(--color-surface-muted)]" />
                <div className="h-3.5 w-44 animate-pulse rounded bg-[var(--color-surface-muted)]" />
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[1, 2, 3, 4].map((slot) => (
                  <div key={slot} className="space-y-2">
                    <div className="h-3 w-16 animate-pulse rounded bg-[var(--color-surface-sage)]" />
                    <div className="h-4 w-24 animate-pulse rounded bg-[var(--color-surface-muted)]" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[var(--color-rule-strong)] bg-[var(--color-surface-sage)] p-4 sm:p-5 lg:col-span-5">
            <div className="aspect-square w-full animate-pulse rounded-lg border border-[var(--color-rule-strong)] bg-[#C7D5CD]" />
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--color-rule-strong)] pb-3">
                <div className="space-y-1.5">
                  <div className="h-4 w-48 animate-pulse rounded bg-[#C7D5CD]" />
                  <div className="h-3 w-40 animate-pulse rounded bg-[#C7D5CD]" />
                </div>
                <div className="h-6 w-28 animate-pulse rounded bg-[var(--color-spruce)]/20" />
              </div>
              <div className="h-4 w-full animate-pulse rounded bg-[#C7D5CD]" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[var(--color-rule-strong)] bg-[var(--color-ground)] p-3 sm:p-4">
              <div className="aspect-square w-full animate-pulse rounded-lg bg-[var(--color-surface-sage)]" />
            </div>
          </div>
          <div className="space-y-4 lg:col-span-7">
            <div className="h-9 w-64 animate-pulse rounded bg-[var(--color-surface-sage)]" />
            <div className="h-4 w-48 animate-pulse rounded bg-[var(--color-surface-muted)]" />
            <div className="mt-4 space-y-2.5">
              <div className="h-4 w-full animate-pulse rounded bg-[var(--color-surface-muted)]" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-[var(--color-surface-muted)]" />
              <div className="h-4 w-4/6 animate-pulse rounded bg-[var(--color-surface-muted)]" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
