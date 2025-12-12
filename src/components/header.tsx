import { Logo } from "./logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6 print-hidden">
      <div className="flex items-center gap-2">
        <Logo />
        <h1 className="text-xl font-bold text-primary">BioFlow</h1>
      </div>
    </header>
  );
}
