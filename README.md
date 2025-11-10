# E-commerce Monolito (Simples)

Este repo é um esqueleto simples para a atividade: monolito modular para e-commerce.

Como usar (passo a passo simples):

1. Copie `.env.example` para `.env` e ajuste se necessário.
2. Suba o Postgres: `npm run db:up` (requer Docker).
3. Instale dependências: `npm install`.
4. Rode migração: `npm run migrate`.
5. Rode seed: `npm run seed`.
6. Inicie a aplicação: `npm run dev`.
7. Acesse `x` e `http://localhost:3000/v1/catalogo/produtos`.
