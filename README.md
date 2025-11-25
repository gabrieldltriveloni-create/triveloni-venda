# Triveloni Representações - Website

Este é o site oficial da Triveloni Representações, desenvolvido com Next.js e Tailwind CSS.

## Como rodar o projeto

### 1. Desenvolvimento (Local)
Para mexer no site e ver as alterações em tempo real:

```bash
npm run dev
```
Acesse: [http://localhost:3000](http://localhost:3000)

### 2. Produção (Teste Final)
Para ver como o site ficará para o cliente final (mais rápido e otimizado):

```bash
npm run build
npm start
```

## Como editar

- **Marcas**: Edite o arquivo `data/brands.ts` para adicionar/remover marcas ou alterar logos.
- **Textos**: Os textos estão nos arquivos dentro da pasta `components/` (ex: `Hero.tsx`, `Benefits.tsx`).

## Deploy (Colocar na Internet)

A maneira mais fácil é usar a **Vercel**:
1. Crie uma conta em [vercel.com](https://vercel.com).
2. Instale o Vercel CLI: `npm i -g vercel`
3. Rode o comando: `vercel`
