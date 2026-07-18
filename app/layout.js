import "./globals.css";
import { AppProvider } from "@/lib/store";

export const metadata = {
  title: "DevBit — Dasturlashni o'ynab o'rganing",
  description: "Dasturlash asoslarini Duolingo uslubida o'rganing.",
   icons: {
    icon: "/logo.png", // public/logo.png bo'lsa shu yo'l
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz">
      <head>
        {/* Loaded client-side via <link>, not next/font, so the build never
            depends on reaching fonts.googleapis.com. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-nunito bg-gray-50 text-[#1E1B4B] dark:bg-[#0F1122] dark:text-gray-100 transition-colors">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
