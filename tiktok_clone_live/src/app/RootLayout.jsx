import { Outlet, ScrollRestoration } from 'react-router-dom'

/** Top-level route element: restores scroll position between pages. */
export function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  )
}
