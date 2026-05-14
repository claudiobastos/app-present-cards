# Implantação no Cloudflare Pages

Este projeto é um frontend estático (Vite). Não há backend obrigatório.

## Pré-requisitos

- Conta no Cloudflare
- Repositório Git conectado ao Pages (ou upload manual do diretório `dist`)

## Passos

1. Instale dependências e gere o build localmente (ou em CI):

   ```bash
   make install
   make build
   ```

2. O artefato publicável é a pasta `dist/`, contendo HTML, JS, CSS, `manifest.webmanifest` e o service worker gerado pelo plugin PWA.

3. No painel **Cloudflare Pages**:

   - Crie um novo projeto a partir do repositório.
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** raiz do repositório (ou o subdiretório onde está o `package.json`).

4. Variáveis de ambiente opcionais:

   - `VITE_AI_ENDPOINT`: URL alternativa para o endpoint compatível com OpenAI Chat Completions (padrão: API oficial). Só é necessária se você quiser redirecionar chamadas da camada de IA opcional.

5. Após o deploy, abra a URL fornecida pelo Pages e verifique:

   - carregamento offline (segunda visita com rede desligada);
   - fluxo de impressão (A4 com quatro cartões A6);
   - instalação como PWA no dispositivo móvel.

## Observações

- A camada de IA usa apenas o navegador; chaves não são persistidas pelo app.
- Modelos em Markdown ficam empacotados no bundle; para atualizar conteúdos, faça novo deploy após alterar arquivos em `content/categories/`.
