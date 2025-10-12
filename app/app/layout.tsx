import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Suspense } from "react"
import "./globals.css"
import { Toaster } from "sonner"

export const metadata: Metadata = {
  title: "PDA Visualizer - Interactive Pushdown Automata Learning Tool",
  description:
    "Learn and visualize Pushdown Automata with step-by-step execution, animations, and educational explanations.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
            <Toaster
              toastOptions={{
                style: {
                  background: '#8b5cf6',
                  color: '#FFFFFF',
                  borderRadius: '0.5rem',
                  fontWeight: 500,
                },
                iconTheme: {
                  primary: '#FFFFFF',
                  secondary: '#9A3412',
                },
              }}
            />
            {children}
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
