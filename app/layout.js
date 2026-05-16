import './globals.css'

export const metadata = {
  title: 'Prediksi Harga Mobil',
  description: 'Sistem prediksi harga mobil menggunakan Linear Regression',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
