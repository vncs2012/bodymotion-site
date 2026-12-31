# Bodymotion | Dependências do site, etapa 2 de BM-004

25/12/2026 · Node 24.18.0 · Verificação local sem publicação

## Resultado

O primeiro lote já havia atualizado Vite para 7.3.8 e `@vitejs/plugin-react` para 5.2.0. Neste lote a auditoria completa caiu de 16 avisos (6 altos, 9 moderados e 1 baixo) para zero. A auditoria de produção permaneceu zerada. As versões efetivas constam em `package-lock.json`.

| Pacote | Antes do lote | Depois |
|---|---:|---:|
| `@sentry/vite-plugin` | 5.3.0 | 11.29.0 |
| `@sentry/bundler-plugins` | cadeia 5.x | 11.29.0 |
| `postcss-selector-parser` | 6.1.2 | 6.1.6 |
| `semver` | 6.3.1 | 6.3.2 |
| `browserslist` | 4.28.1 | 4.30.0 |
| `nanoid` | 3.3.11 | 3.3.20 |
| `picomatch` | 2.3.1 e 4.0.3 | 2.3.2 e 4.0.7 |
| `postcss` | 8.5.6 | 8.5.35 |
| `rollup` | 4.57.1 | 4.71.1 |
| `source-map-js` | 1.2.1 | 1.3.0 |
| `yaml` | 2.8.2 | 2.9.1 |

## Integração Rustrak

A atualização do plugin passou primeiro por um teste em cópia isolada. A configuração em `scripts/sentry-plugin-options.js` mantém a URL do Rustrak, a organização, o projeto, a leitura do token pelo ambiente e a telemetria desativada. A nova opção `sourcemaps.delete` remove os mapas gerados. A opção `release.setCommits` foi desativada para evitar a associação automática do histórico de commits. A criação e finalização de versões e o registro de deploy continuam desativados.

O teste `scripts/sentry-plugin-options.test.mjs` verifica a configuração e instancia o plugin sem executar os passos de envio. O build local do site foi executado sem credenciais. Em um ensaio separado com Vite e o mesmo plugin, um arquivo de exemplo passou por envio a um servidor simulado em loopback e remoção do mapa local. O recebimento pelo serviço real continua pendente de homologação.

## Verificações

- A instalação offline de 157 pacotes com `npm ci --ignore-scripts --offline --no-audit --maxsockets=2` passou.
- `npm audit` e `npm audit --omit=dev` retornaram zero avisos na cópia isolada e no worktree final.
- `npm test` passou nos três arquivos de teste. A execução com `node --test --test-isolation=none` confirmou 12 casos de cadastro, privacidade e configuração do Sentry.
- `npm run build` gerou o cliente, o pacote SSR e as páginas pré-renderizadas.
- A verificação dos tipos das opções, `npm ls` e `git diff --check` passaram.
