import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import ThemeProvider from "@/components/providers/ThemeProvider";


export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ThemeProvider>
      <div className="public-site flex min-h-screen w-[95%] mx-auto flex-col">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}