
"use client";

export function OfficialFooter() {
  return (
    <footer className="py-12 px-10 text-center opacity-40 hover:opacity-100 transition-opacity">
      <div className="flex flex-col items-center gap-2">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">VLS Systems Intelligence</p>
        <p className="text-xs font-serif italic text-foreground/80">
          Desenvolvido por <span className="font-bold text-primary not-italic">Valquiria Lemes</span> — Student de IA
        </p>
        <div className="flex gap-4 mt-4 text-[8px] font-bold uppercase tracking-widest text-muted-foreground">
          <span>Encrypted</span>
          <span>Blockchain-Ready</span>
          <span>Agro Tech 2024</span>
        </div>
      </div>
    </footer>
  );
}
