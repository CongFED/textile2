import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "VIETEX - Công ty dệt may hàng đầu | Vải chất lượng cao",
    template: "%s | VIETEX",
  },
  description:
    "Công ty dệt may VIETEX cung cấp vải chất lượng cao cho thời trang, nội thất và công nghiệp. Sản phẩm đa dạng với công nghệ hiện đại.",
  keywords: [
    "dệt may",
    "vải",
    "sản phẩm dệt may",
    "vải chất lượng",
    "VIETEX",
    "vải thời trang",
    "vải nội thất",
    "vải công nghiệp",
  ],
  authors: [{ name: "VIETEX" }],
  creator: "VIETEX",
  publisher: "VIETEX",
  formatDetection: {
    email: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://vietex.vn",
    siteName: "VIETEX - Công ty dệt may hàng đầu",
    title: "VIETEX - Công ty dệt may hàng đầu | Vải chất lượng cao",
    description: "Cung cấp vải chất lượng cao cho các lĩnh vực thời trang, nội thất và công nghiệp",
    images: [
      {
        url: "/textile-company-og.jpg",
        width: 1200,
        height: 1200,
        alt: "VIETEX - Textile Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VIETEX - Công ty dệt may hàng đầu",
    description: "Cung cấp vải chất lượng cao cho các lĩnh vực thời trang, nội thất và công nghiệp",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f6f1" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className="scroll-smooth">
      <head>
        {/* Preload fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${geist.className} font-sans antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
