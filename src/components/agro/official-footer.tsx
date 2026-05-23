
"use client";

export function OfficialFooter() {
  return (
    <footer className="py-12 border-t border-border/30 mt-12 bg-muted/5">
      <div className="max-w-5xl mx-auto px-6 text-center space-y-4">
        <div className="flex items-center justify-center gap-4 opacity-40">
          <div className="h-px w-12 bg-primary" />
          <span className="text-[9px] font-black uppercase tracking-[0.5em] text-primary">VLS Systems</span>
          <div className="h-px w-12 bg-primary" />
        </div>
        
        <div className="space-y-1">
          <p className="text-xs font-serif font-bold text-foreground/80 tracking-wide uppercase">
            Desenvolvido por <span className="text-primary">Valquiria Lemes</span>
          </p>
          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
            Student de IA — 2024
          </p>
        </div>

        <div className="flex justify-center gap-6 pt-4 text-[8px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">
          <span>AES-256 Encrypted</span>
          <span>Blockchain Verified</span>
          <span>Agro Governance Elite</span>
        </div>
      </div>
    </footer>
  );
}
