import "./globals.css";

export const metadata = {
  title: "Paradox City Inc.",
  description:
    "A group of companies offering Events, Tech, Hospitality, Trading, Media, Marketing, and Agro services.",
  icons: {
    icon: "/logo.png", // must match file name
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.png" sizes="any" />
      </head>
      <body>{children}</body>
    </html>
  );
}
