import type { Metadata, Viewport } from "next";
import Providers from "./providers";
import "@/index.css";
import { fontClassName } from "@/lib/fonts.generated";
import { createMetadata, homeDescription, homeTitle } from "@/lib/seo";

export const metadata: Metadata = {
  ...createMetadata({
    title: homeTitle,
    description: homeDescription,
  }),
  // Bump the version when the icons change, because browsers cache them for a long time.
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "16x16 32x32 48x48" },
      { url: "/favicon.png?v=2", type: "image/png", sizes: "256x256" },
    ],
    apple: "/apple-touch-icon.png?v=2",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#101010",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontClassName} suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
