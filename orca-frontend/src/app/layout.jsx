import React from 'react'

export const metadata = {
  title: 'ORCA SeaSafety — reviewer prototype',
  description: 'Offline fictional telemetry reviewer. Operational safety unknown; no live feeds or alert delivery.'
}
export const viewport = { width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }) {
  return <html lang="en"><body style={{margin:0}}>{children}</body></html>
}
