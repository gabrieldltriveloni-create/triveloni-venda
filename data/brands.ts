export interface Brand {
    name: string;
    description: string;
    color: string;
    logo?: string;
}

export const brands: Brand[] = [
    {
        name: "Kanaflex",
        description: "Mangueiras, dutos e soluções em PVC",
        color: "from-primary/10",
        logo: "/kanaflex-logo.jpg",
    },
    {
        name: "Altri",
        description: "Bombas e soluções em bombeamento",
        color: "from-accent/10",
        logo: "/altri-logo.jpg",
    },
    {
        name: "Bellosa",
        description: "Abraçadeiras para linhas técnicas",
        color: "from-blue-500/10",
        logo: "/bellosa-logo.jpg",
    },
];
