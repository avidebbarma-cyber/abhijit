import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: { default: "AI PM Academy", template: "%s · AI PM Academy" },
  description: "Learn AI product management with hands-on courses, an AI tutor and mock interviews.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} AI PM Academy
        </footer>
      </body>
    </html>
  );
}
