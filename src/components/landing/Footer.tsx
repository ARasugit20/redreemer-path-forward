import { Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-navy-950">
      <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8 items-start">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center font-heading font-bold text-primary-foreground text-sm">R</div>
            <span className="font-heading font-bold text-foreground">Redreemer</span>
          </div>
          <p className="text-muted-foreground text-sm italic">Redream what's possible.</p>
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground justify-center">
          {['About', 'Privacy', 'Security', 'Contact'].map((l) => (
            <a key={l} href="#" className="hover:text-foreground transition-colors">{l}</a>
          ))}
        </div>
        <div className="text-right">
          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <Zap className="w-4 h-4 text-primary" /> Built at InnovationHacks 2026
          </span>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center text-xs text-muted-foreground">
          2026 Redreemer — Free forever — Made with purpose
        </div>
      </div>
    </footer>
  );
}
