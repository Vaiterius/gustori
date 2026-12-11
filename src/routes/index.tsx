import { createFileRoute } from '@tanstack/react-router'

// Landing page placeholder: outside the _app layout, themed by the root shell.
export const Route = createFileRoute('/')({ component: LandingPage })

function LandingPage() {
  return (
    <main className="flex h-full items-center justify-center bg-offwhite text-neutral-900">
      <p className="text-center">gustori is coming soon.</p>
    </main>
  )
}
