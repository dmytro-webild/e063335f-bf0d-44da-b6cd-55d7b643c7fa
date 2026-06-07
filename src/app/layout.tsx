import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Deep Roots Foundation | Empowering Communities',
  description: 'Deep Roots Foundation is a non-profit transforming lives through Education, IT & AI, Healthcare, Sports, and Community Development. Join us to build strong futures.',
  keywords: ["Deep Roots Foundation, NGO, non-profit, education, IT, AI, technology, healthcare, sports, community development, empowerment, children, youth, women, underprivileged"],
  openGraph: {
    "title": "Deep Roots Foundation | Empowering Communities",
    "description": "Deep Roots Foundation is a non-profit transforming lives through Education, IT & AI, Healthcare, Sports, and Community Development. Join us to build strong futures.",
    "url": "https://www.deeprootsfoundation.org",
    "siteName": "Deep Roots Foundation",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/young-couple-using-digital-tablet_1301-5128.jpg",
        "alt": "Deep Roots Foundation community support"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Deep Roots Foundation | Empowering Communities",
    "description": "Deep Roots Foundation is a non-profit transforming lives through Education, IT & AI, Healthcare, Sports, and Community Development. Join us to build strong futures.",
    "images": [
      "http://img.b2bpic.net/free-photo/young-couple-using-digital-tablet_1301-5128.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
