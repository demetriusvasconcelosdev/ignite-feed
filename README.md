# Ignite Feed

Publish feedback on a feed and applaud or remove comments.

## Run locally

Install Node 24.18+ and run `npm install`, `npm run dev` or `npm run build` for a type-checked production bundle.

A single example post with comments persisted in browser storage.

## Project structure

`src/domain/feedback.ts` owns the model rules. The React screen lives in `src/ui` and the entry point mounts it. Browser integration lives in `src/infrastructure`. The application defines a storage port and validates restored state. React hooks in `src/ui` bind it to the browser adapter.

## Verification

Run `npm test` and `npm run build` with Node 24.18 or newer.

<!-- fluxo -->
## Fluxo da aplicação

Escreva um comentário na publicação e clique em **Publicar**. Um clique em **Aplaudir** incrementa o contador desse comentário.

**1. Publicação e campo de resposta**

![Publicação e campo de resposta](docs/fluxo/1.png)

**2. Comentário publicado com um aplauso**

![Comentário publicado com um aplauso](docs/fluxo/2.png)
<!-- /fluxo -->
