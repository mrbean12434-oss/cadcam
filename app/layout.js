import './globals.css'
import { Toaster } from 'sonner'

export const metadata = {
  title: 'CAD CAM House — Designed with Precision. Crafted in Gold.',
  description: 'Luxury jewellery CAD/CAM design and gold manufacturing. Bespoke, precision-engineered, world-class craftsmanship.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster position="bottom-right" theme="light" richColors />
      </body>
    </html>
  )
}
