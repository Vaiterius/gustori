import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import AppLayout from '../components/AppLayout'

export const Route = createFileRoute('/_app')({
  // Until auth and a production database exist, only the landing page is public.
  // Set VITE_ENABLE_APP=true (local dev, staging) to reach the app pages.
  beforeLoad: () => {
    if (import.meta.env.VITE_ENABLE_APP !== 'true') throw redirect({ to: '/' })
  },
  component: AppRoute,
})

function AppRoute() {
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  )
}
