export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="py-12 border-t border-white/5 bg-background text-sm text-muted-foreground">
            <div className="container flex flex-col md:flex-row justify-between items-center gap-4">
                <span>
                    © {year} Triveloni Representações. Todos os direitos reservados.
                </span>
                <div className="flex items-center gap-6">
                    <span className="hover:text-foreground transition-colors cursor-default">Agro</span>
                    <span className="w-1 h-1 rounded-full bg-white/10" />
                    <span className="hover:text-foreground transition-colors cursor-default">Indústria</span>
                    <span className="w-1 h-1 rounded-full bg-white/10" />
                    <span className="hover:text-foreground transition-colors cursor-default">Revendas</span>
                </div>
            </div>
        </footer>
    );
}
