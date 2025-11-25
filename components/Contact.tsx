import ContactForm from "./ContactForm";

export default function Contact() {
    return (
        <section id="contato" className="py-24 border-t border-white/5 bg-gradient-to-b from-background to-card/50">
            <div className="container grid lg:grid-cols-2 gap-16 items-start">
                <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Orçamento</div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
                        Precisa de material? <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Cote agora mesmo</span>.
                    </h2>
                    <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                        Atendemos revendas, construtoras e indústrias com rapidez.
                        Preencha o formulário ou chame no WhatsApp para receber sua cotação.
                    </p>

                    <div className="space-y-8">
                        <div className="p-8 rounded-3xl bg-white/5 border border-white/5 border-dashed">
                            <h3 className="text-lg font-bold mb-4 text-foreground">O que agiliza sua cotação?</h3>
                            <p className="text-muted-foreground leading-relaxed mb-6">
                                Se possível, informe: produto desejado, quantidade aproximada e
                                cidade de entrega. Assim conseguimos te passar preço e prazo
                                na primeira resposta.
                            </p>
                            <div className="flex items-center gap-3 text-sm font-medium text-primary bg-primary/10 p-4 rounded-xl">
                                <span className="text-xl">⚡</span>
                                <span>Resposta rápida em até 24h úteis.</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-card to-background border border-white/5">
                            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                <strong className="text-foreground block mb-1">Preço Competitivo</strong>
                                Condições diretas de fábrica para sua empresa.
                            </p>
                        </div>
                    </div>
                </div>

                <div>
                    <ContactForm />

                    <div className="mt-8 flex justify-center gap-8 text-sm text-muted-foreground">
                        <a href="mailto:gabriel.triveloni@triveloni.com.br" className="hover:text-foreground transition-colors">
                            gabriel.triveloni@triveloni.com.br
                        </a>
                        <span className="w-1 h-1 rounded-full bg-white/10 my-auto" />
                        <a href="https://wa.me/5517991219196" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">
                            (17) 99121-9196
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
