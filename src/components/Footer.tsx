export default function Footer() {
  return (
    <footer className="relative text-center py-8 pb-5 bg-(--background)/70 text-foreground border-t border-terciary/40 backdrop-blur-md overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-indigo-500/70 to-transparent" />
      <p className="text-foreground/75 tracking-wide text-sm uppercase">
        &copy; {new Date().getFullYear()} Pedro Uzcátegui.
      </p>
    </footer>
  );
}
