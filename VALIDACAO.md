# Validação da V3.0 — 26/11/2026

Verificações realizadas na prévia local:

- Sintaxe do JavaScript aprovada por node --check.
- Página principal carregada no navegador e formulário inspecionado visualmente.
- Fluxo do atendimento: solicitar consulta → Pediatria → Manhã → resumo → preencher formulário. Especialidade e período transferidos corretamente.
- Formulário preenchido com nome fictício e confirmação de simulação: resumo exibido corretamente, sem confirmação de consulta real.
- Console sem erros ou avisos registrados durante esse fluxo.
- Viewport de 390 × 844: menu abre e revela os links; não foi detectado transbordamento horizontal pela medida do documento.

Limitações: não foi realizada auditoria completa de acessibilidade, Lighthouse ou medição de Core Web Vitals. Campos obrigatórios usam validação nativa, mas não houve teste exaustivo de entradas inválidas. Não foram exercitados todos os ramos do atendimento nem todos os navegadores. Cabeçalhos de segurança e status da página 404 ainda precisam ser conferidos após publicação. A V3.0 não foi publicada e a V2.0 não foi alterada.
