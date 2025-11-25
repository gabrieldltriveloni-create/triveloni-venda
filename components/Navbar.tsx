'use client';

function scrollToId(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-primary text-background font-bold shadow-lg shadow-primary/20">
                        TR
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold uppercase tracking-widest text-foreground">
                            Triveloni
                        </span>
                        <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                            Representações
                        </span>
                    </div>
                </div>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                    <button onClick={() => scrollToId("hero")} className="hover:text-foreground transition-colors">Início</button>
                    <button onClick={() => scrollToId("marcas")} className="hover:text-foreground transition-colors">Marcas</button>
                    <button onClick={() => scrollToId("beneficios")} className="hover:text-foreground transition-colors">
                        Por que nós
                    </button>
                    <button onClick={() => scrollToId("contato")} className="hover:text-foreground transition-colors">Contato</button>
                </nav>

                <a
                    className="hidden sm:inline-flex h-9 items-center justify-center rounded-full bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    href="https://wa.me/5517991219196?text=Ol%C3%A1%20Gabriel,%20vi%20seu%20site%20da%20Triveloni%20e%20gostaria%20de%20conversar%20sobre%20representa%C3%A7%C3%A3o%20comercial."
                    target="_blank"
                    rel="noreferrer"
                >
                    Fale com a gente
                </a>
            </div>
        </header>
    );
}
