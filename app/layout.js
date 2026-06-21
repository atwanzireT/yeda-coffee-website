import './globals.css'

export const metadata = {
  title: 'YEDA Coffee Company Limited',
  description: 'Premium Ugandan coffee from Kasese and the Rwenzori region.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
