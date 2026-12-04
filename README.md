# Portfólio — Jeconias Rocha

Feito com React + Vite.

## Rodar no seu computador
Precisa do Node.js 18 ou mais novo.

    npm install
    npm run dev        # abre em http://localhost:5173

## O que editar
Tudo o que muda de pessoa para pessoa está em **src/data.js**:
- `profile`: nome, cargo, textos de apresentação
- `contact`: e-mail, WhatsApp e telefone
- `socials`: GitHub, LinkedIn, Instagram, currículo (link vazio = não aparece)
- `projects`, `stats`, `journey`, `skills`: seu conteúdo

Os projetos, números e a trajetória que vêm no arquivo são exemplos fictícios. Troque pelos seus.

Para o currículo em PDF, coloque o arquivo em `public/` e use `"/curriculo.pdf"` no link.

## Publicar
    npm run build      # gera a pasta dist/
Suba o projeto no GitHub e importe na Vercel ou na Netlify. Elas detectam o Vite sozinhas.
