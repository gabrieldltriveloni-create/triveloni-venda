'use client';

import { useState } from 'react';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        interest: 'Kanaflex',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const text = `Ol%C3%A1%20Gabriel,%20meu%20nome%20%C3%A9%20*${encodeURIComponent(formData.name)}*%20da%20empresa%20*${encodeURIComponent(formData.company)}*.\n\nTenho%20interesse%20em%20*${encodeURIComponent(formData.interest)}*.\n\n${encodeURIComponent(formData.message)}`;

        window.open(`https://wa.me/5517991219196?text=${text}`, '_blank');
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 p-6 rounded-3xl bg-card border border-white/10 shadow-2xl">
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Fale com um especialista
            </h3>

            <div className="space-y-1">
                <label htmlFor="name" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Nome</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground/50"
                    placeholder="Seu nome"
                />
            </div>

            <div className="space-y-1">
                <label htmlFor="company" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Empresa</label>
                <input
                    type="text"
                    id="company"
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground/50"
                    placeholder="Nome da sua empresa"
                />
            </div>

            <div className="space-y-1">
                <label htmlFor="interest" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Interesse principal</label>
                <div className="relative">
                    <select
                        id="interest"
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground appearance-none cursor-pointer"
                    >
                        <option value="Kanaflex">Kanaflex (Mangueiras/Dutos)</option>
                        <option value="Altri">Altri (Bombeamento)</option>
                        <option value="Bellosa">Bellosa (Abraçadeiras)</option>
                        <option value="Outros">Outros assuntos</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    </div>
                </div>
            </div>

            <div className="space-y-1">
                <label htmlFor="message" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Mensagem (Opcional)</label>
                <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground/50 resize-none"
                    placeholder="Como podemos ajudar?"
                />
            </div>

            <button
                type="submit"
                className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-primary to-accent text-background font-bold uppercase tracking-wider hover:shadow-lg hover:shadow-primary/25 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
                <span>Iniciar conversa no WhatsApp</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            </button>

            <p className="text-xs text-center text-muted-foreground mt-4">
                Ao clicar, você será redirecionado para o WhatsApp.
            </p>
        </form>
    );
}
