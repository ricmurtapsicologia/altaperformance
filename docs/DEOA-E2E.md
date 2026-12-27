# DEOA E2E — Performance Sustentável v2.0
Data: 27/12/2026. Baseline: 89998eac81dd1c2c4013410a56e0fdcf94b514b8.

## AS-IS e TO-BE
| Achado | Resposta implementada |
|---|---|
| Formulário identificável e adaptação de instrumento não verificada | Auto-observação voluntária, não diagnóstica, sem score nem envio |
| Mensagem livre transmitida em URL | Contato profissional direto sem parâmetros de relato |
| Metadados incorretos | URL canônica, título, descrição, OG e imagem própria |
| Splash obrigatória e menus redundantes | Entrada direta, navegação única adaptativa |
| Imagens remotas | Sete ativos editoriais locais WebP; sem hotlink |
| Monólito | Separação HTML/CSS/catálogo JS/motor JS |
| Sem continuidade | Progresso opcional exclusivamente local |
| Sem currículo | 6 jornadas interligadas, 18 módulos, práticas 8 ferramentas |
| Legado de áudio não certificado | Mantido fora do runtime |
| Acessibilidade/UX | Diálogo nativo, foco visível, Escape, redução de movimento, skip link, layout adaptativo |
| Governança | Backup de branch, candidato independente, testes versionados |

## Referências e escopo
OMS (2020), Doing What Matters in Times of Stress; NICE CG113; CCI Resources (worry, perfectionism, assertiveness, sleep, procrastination); Código de Ética Profissional, Resolução CFP 09/2024, LGPD (dados sensíveis). Os textos são sínteses originais, não transcrição de escalas ou manuais. A revisão foi editorial e conceitual com fontes, não uma certificação por profissional independente. Revisão/autorização do responsável clínico permanece gate de homologação definitiva.

## Privacidade
A plataforma não transmite exercícios. Os IDs de módulos são gravados apenas sob consentimento de preferência local; resposta, nome, telefone, sintomas e relatos não são armazenados. Não há integração com prontuários, publicidade ou páginas da clínica. A hospedagem possui seus próprios logs. Nenhum histórico do antigo Google Forms foi acessado ou alterado.

## Critérios de liberação
- Verificação estática de catálogo e integridade de assets.
- E2E: seis breakpoints, menu, módulos, progresso opt-in, oito ferramentas, descarte de dados e ausência de requisições externas no runtime.
- Lighthouse mobile alvo ≥95 por categoria; resultados reais devem ser reportados. WCAG 2.2 AA requer auditoria manual e automatizada; não presumir certificação.
- Teste pós-publicação da URL e links.
- Revisão final de conteúdo pelo responsável, antes de homologação definitiva.

## Evidência de regressão
Execução de referência: https://github.com/ricmurtapsicologia/altaperformance/actions/runs/52059369438 — 22 verificações E2E aprovadas, Lighthouse mobile 100 em Performance, Accessibility, Best Practices e SEO; LCP laboratório 1,9 s, CLS 0, TBT 0 ms. npm install reportou zero vulnerabilidades conhecidas para aquela resolução de dependências. Capturas desktop/móvel revisadas: ajuste final de enquadramento das capas e grade do laboratório, sujeito à reexecução de todos os gates no commit final. Os resultados de laboratório não equivalem a certificação WCAG ou métricas de campo.
