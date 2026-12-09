export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="mx-auto flex h-14 w-full items-center justify-center">
        <p className="text-center text-sm text-muted-foreground">
           © {currentYear} Binayek Banstola. All rights reserved.
        </p>
      </div>
    </footer>
  );
}