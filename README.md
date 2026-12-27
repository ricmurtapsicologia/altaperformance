# Performance Sustentável · v2.0

Plataforma educacional estática de Richelmy Murta Pinto, Psicólogo (CRP 04/54.383, conforme página profissional Guia de Apoio à Saúde Mental).

## Escopo
Seis jornadas, 18 módulos de psicoeducação e oito ferramentas de reflexão. Não realiza diagnóstico, tratamento nem rastreamento psicométrico. Não há cadastro, formulário externo, coleta de relatos por URL, analytics próprio, nem backend. O usuário pode salvar **somente** IDs dos módulos explorados e a preferência de salvamento localmente. Conteúdos de ferramentas são descartados ao sair.

## Arquitetura
- `index.html`: estrutura semântica, metadados e conteúdo institucional.
- `assets/style.css`: design system mobile-first, responsividade e estados de foco.
- `assets/content.js`: catálogo de módulos e ferramentas, fontes por módulo.
- `assets/app.js`: fluxo da jornada, exercícios, diálogo e estado local.
- `assets/*.webp`: imagens editoriais originais geradas digitalmente e otimizadas; não são retratos do autor ou de pacientes.
- `tests/`: verificação estática e testes end-to-end em Chromium.
- `.github/workflows/quality.yml`: testes automatizados e Lighthouse.

## Rodar localmente
```sh
npm install
npm run check
npx playwright install --with-deps chromium
npm test
python3 -m http.server 8080
```

## Governança / rollback
Baseline: commit `89998eac81dd1c2c4013410a56e0fdcf94b514b8`, branch `backup/pre-premium-2026-12-27`. Versão candidata na branch `feature/premium-2.0`. Para rollback após publicação, reverter o merge por commit de reversão, não reescrever histórico. O áudio `Panico.mp3` permanece preservado como legado e não é utilizado no runtime. O formulário original não foi apagado; foi removido do fluxo proposto. A desativação e a gestão de respostas históricas do formulário exigem decisão específica de governança.

## Homologação
A liberação técnica exige teste de layout/teclado, fluxos, privacidade, regressão e Lighthouse. A revisão final de conteúdo pelo profissional responsável é necessária antes de homologação definitiva. Não há validação psicométrica alegada. Referências clínicas no site e no catálogo; conformidade jurídica não certificada.
