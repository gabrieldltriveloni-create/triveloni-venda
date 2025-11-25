export default function Benefits() {
    return (
        <section id="beneficios" className="py-24 relative">
            <div className="container">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
                    <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Diferenciais</div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                            Por que comprar com a <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Triveloni Representações</span>?
                        </h2>
                    </div>
                    <p className="text-muted-foreground max-w-md text-sm md:text-base leading-relaxed">
                        Mais do que vender produtos, entregamos a solução técnica correta
                        para sua necessidade, com agilidade e acompanhamento até a entrega.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <article className="group p-8 rounded-3xl bg-card border border-white/5 hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-foreground">Suporte Técnico</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                            Não sabe qual mangueira ou bomba especificar? Nós ajudamos você
                            a escolher o produto exato para sua aplicação, evitando erros de compra.
                        </p>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                Especificação técnica
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                Visitas em obra/indústria
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                Treinamento de equipe
                            </li>
                        </ul>
                    </article>

                    <article className="group p-8 rounded-3xl bg-card border border-white/5 hover:border-accent/30 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/10">
                        <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-foreground">Agilidade Comercial</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                            Cotações rápidas e negociação direta com a fábrica. Entendemos
                            a urgência da sua obra ou da sua reposição de estoque.
                        </p>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                Orçamentos rápidos
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                Acompanhamento de pedidos
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                Prazos confiáveis
                            </li>
                        </ul>
                    </article>

                    <article className="group p-8 rounded-3xl bg-card border border-white/5 hover:border-blue-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-foreground">Mix de Produtos</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                            Acesso às melhores marcas do mercado em um só lugar. Kanaflex,
                            Altri e Bellosa para completar seu portfólio ou resolver seu problema.
                        </p>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                Produtos originais
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                Garantia de fábrica
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                Soluções complementares
                            </li>
                        </ul>
                    </article>
                </div>
            </div>
        </section>
    );
}
