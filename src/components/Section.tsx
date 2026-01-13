import type { PropsWithChildren } from 'react'

export default function Section({ children }: PropsWithChildren) {
  return <section className="mx-auto w-full max-w-6xl px-4 py-14 md:py-20">{children}</section>
}
