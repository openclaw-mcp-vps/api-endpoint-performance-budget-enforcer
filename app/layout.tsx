import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Performance Budget Enforcer — Block Deploys That Break Budgets',
  description: 'CI/CD integration that automatically tests API endpoint performance and blocks deployments exceeding response time budgets.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="74a2f0e8-5349-487a-8c2f-9bb54d2dc5e8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
