import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Eleven-Dimensions Engine · M-Theory, Calabi-Yau, Branes & Higher-Dimensional Reality";
const TITLE_ZH =
  "十一维引擎 · M 理论、卡拉比-丘、膜与高维现实";
const DESC =
  "A civilisation-scale, bilingual exploration of the eleven-dimensional universe — string theory, M-theory, compactified Calabi-Yau manifolds, branes, holography, quantum information and the question of whether what we call reality is the low-dimensional projection of a vastly higher-dimensional system.";

export const metadata: Metadata = {
  metadataBase: new URL("https://eleven-dimensions.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "eleven dimensions", "11 dimensions", "higher dimensions", "extra dimensions", "M-theory",
    "string theory", "superstring theory", "bosonic string theory", "type I", "type IIA", "type IIB",
    "heterotic string", "Witten", "second superstring revolution", "Calabi-Yau manifold",
    "compactification", "Kaluza-Klein", "Klein bottle", "branes", "p-brane", "D-brane", "M2-brane",
    "M5-brane", "bulk space", "ekpyrotic universe", "brane collision", "multiverse", "parallel universes",
    "string landscape", "10^500 vacua", "anthropic principle", "tesseract", "hypercube", "polytope",
    "higher-dimensional geometry", "Riemannian geometry", "topology", "holographic principle",
    "AdS/CFT", "Maldacena", "ER=EPR", "emergent spacetime", "quantum gravity", "loop quantum gravity",
    "quantum information", "it from qubit", "entanglement", "consciousness and dimension",
    "low-dimensional projection", "simulation hypothesis", "structure of reality",
    "十一维", "11 维", "高维", "额外维度", "M 理论", "弦论", "超弦", "玻色弦", "杂化弦",
    "威滕", "第二次超弦革命", "卡拉比-丘流形", "紧致化", "卡鲁扎-克莱因", "膜", "D-膜",
    "体空间", "膜碰撞", "Ekpyrotic", "多重宇宙", "平行宇宙", "弦论景观", "10^500 真空",
    "人择原理", "超立方体", "高维几何", "黎曼几何", "拓扑", "全息原理", "AdS/CFT", "马尔达西那",
    "ER=EPR", "涌现时空", "量子引力", "圈量子引力", "量子信息", "万物源于量子比特", "纠缠",
    "意识与维度", "低维投影", "模拟假说", "现实的结构",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    title: TITLE_EN,
    description:
      "From Euclid's three flat directions to M-theory's eleven — a bilingual atlas of string theory, Calabi-Yau compactification, branes, holography and the question of whether dimension itself is emergent.",
    url: "https://eleven-dimensions.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Eleven dimensions · M-theory · Calabi-Yau · branes · holography · consciousness. A bilingual exploration of whether reality is the low-dimensional projection of a multidimensional system.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#04030d" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Spectral:ital,wght@0,300;0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@300;400;500&family=Noto+Serif+SC:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://eleven-dimensions.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-void-950 text-ink-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
