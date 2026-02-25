import "./globals.css";

export const metadata = {
  title: "Saiyad Mohammad — Portfolio",
  description: "Backend-focused Full Stack Developer",
};

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="bgfx" />
        {children}
      </body>
    </html>
  );
}