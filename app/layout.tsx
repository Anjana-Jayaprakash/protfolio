import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Anjana Jayaprakash | Data Scientist Portfolio',
  description: 'Data Scientist with MSc in Data Science & Analytics. Skilled in Python, SQL, Power BI, and Machine Learning. Transforming data into actionable insights.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
