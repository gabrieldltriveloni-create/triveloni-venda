import { brands } from "@/data/brands";

export default function Brands() {
    return (
        <section id="marcas" className="py-20 border-y border-white/5 bg-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-80" />

            <div className="container relative">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
                    <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Nossas Linhas</div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                            Soluções líderes de mercado <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">para sua empresa</span>.
                        </h2>
                    </div>
                    <p className="text-muted-foreground max-w-md text-sm md:text-base leading-relaxed">
                        Trabalhamos apenas com marcas consolidadas, garantindo qualidade
                        e confiabilidade para sua revenda ou indústria.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {brands.map((brand) => (
                        <div key={brand.name} className="group relative p-6 rounded-2xl border border-white/10 bg-card/50 hover:bg-card/80 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center">
                            <div className={`absolute inset-0 bg-gradient-to-br ${brand.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl`} />

                            <div className="relative z-10 mb-4 h-16 flex items-center justify-center w-full">
                                {brand.logo ? (
                                    <img
                                        src={brand.logo}
                                        alt={`${brand.name} Logo`}
                                        className="max-h-full max-w-[80%] object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                                    />
                                ) : (
                                    <h3 className="text-2xl font-bold text-foreground">{brand.name}</h3>
                                )}
                            </div>

                            <div className="relative z-10">
                                {!brand.logo && <div className="h-0" />}
                                {brand.logo && <h3 className="sr-only">{brand.name}</h3>}
                                <p className="text-sm text-muted-foreground">{brand.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
