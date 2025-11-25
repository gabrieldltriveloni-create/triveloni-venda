'use client';

function scrollToId(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
    return (
        <section id="hero" className="relative pt-20 pb-32 overflow-hidden">
            {/* Background glow effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
                <div className="absolute top-40 right-10 w-96 h-96 bg-accent/10 rounded-full blur-[100px]" />
            </div>

            <div className="container relative grid lg:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col items-start">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium uppercase tracking-wider text-muted-foreground mb-6">
                        <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                        Estoque e Agilidade
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.1]">
                        Sua fonte direta de <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-gradient">
                            Kanaflex, Altri e Bellosa
                        </span>.
                    </h1>

                    <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed">
                        Atendemos <strong>revendas, indústrias e construtoras</strong> no Estado de São Paulo com agilidade comercial e suporte técnico.
                        A solução certa para sua obra ou estoque, direto da fábrica.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a
                            className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-accent to-primary px-8 text-sm font-bold text-background shadow-lg shadow-primary/25 transition-transform hover:-translate-y-1"
                            href="https://wa.me/5517991219196?text=Ol%C3%A1%20Gabriel,%20gostaria%20de%20uma%20cota%C3%A7%C3%A3o%20de%20produtos."
                            target="_blank"
                            rel="noreferrer"
                        >
                            📝 Solicitar Cotação
                        </a>
                        <button
                            className="inline-flex h-12 items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 text-sm font-medium text-foreground transition-colors hover:bg-white/10"
                            onClick={() => scrollToId("marcas")}
                        >
                            📦 Ver Produtos
                        </button>
                    </div>

                    <div className="mt-12 pt-8 border-t border-white/5 w-full flex flex-wrap gap-8 text-sm text-muted-foreground">
                        <div>
                            <span className="block text-xs uppercase tracking-widest mb-1 opacity-50">Distribuição</span>
                            <strong className="text-foreground">Estado de São Paulo</strong>
                        </div>
                        <div>
                            <span className="block text-xs uppercase tracking-widest mb-1 opacity-50">Atendimento</span>
                            <strong className="text-foreground">Técnico e Comercial</strong>
                        </div>
                    </div>
                </div>

                {/* Hero Card */}
                <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-20" />
                    <div className="relative rounded-2xl border border-white/10 bg-card/50 backdrop-blur-sm p-6 sm:p-8 shadow-2xl">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Status Comercial</span>
                                <h3 className="text-2xl font-bold mt-1">Pronto para atender</h3>
                            </div>
                            <span className="px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-medium">
                                Online
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                                <span className="text-xs uppercase tracking-wider text-muted-foreground">Atuação</span>
                                <span className="block text-xl font-bold text-foreground mt-1">Estado de SP</span>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                                <span className="text-xs uppercase tracking-wider text-muted-foreground">Cidades</span>
                                <span className="block text-xl font-bold text-foreground mt-1">Todas</span>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                                <span className="text-xs uppercase tracking-wider text-muted-foreground">Portfólio</span>
                                <span className="block text-xl font-bold text-foreground mt-1">Completo</span>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                                <span className="text-xs uppercase tracking-wider text-muted-foreground">Suporte</span>
                                <span className="block text-xl font-bold text-foreground mt-1">Técnico</span>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Agilidade na resposta</span>
                                <span className="text-foreground font-medium">Imediata</span>
                            </div>
                            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full w-full bg-gradient-to-r from-primary to-accent rounded-full" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
