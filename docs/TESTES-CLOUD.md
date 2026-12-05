# Tarefa de validação no ambiente Cloud existente

Execute neste ambiente, após restaurar a instalação autorizada, com rede e sem serviços pagos:

1. Registre versão, estado e duração reais de `.venv/bin/python scripts/diagnostico.py`, `node --version`, `ffmpeg -version`, `ffprobe -version`, `python3 --version`, `chromium --version`, `node .agents/skills/directing-stickman-videos/scripts/autopilot.mjs doctor` e dos testes Python (`python3 -m unittest discover -s tests -v`; `python3 -m unittest discover -s infra -p 'test_*.py' -v`). Rode as rotas oficiais de estilo/razão e registre incompatibilidades.
2. Rode `.venv/bin/python scripts/teste_10s.py renders/teste-infra-10s.mp4`; inspecione que há movimento, áudio e legendas. Este é teste técnico genérico.
3. Produza um **novo** Short B4 de até 40 s, 1080×1920, 30 fps, com narração autorizada, legendas, música licenciada, som e cenas próprias. Siga as referências e validações oficiais; inspecione efetivamente o vídeo e o som quando os meios permitirem. Na ausência de fonte de voz ou arte autorizada, registre bloqueio; não substitua por imagem estática fingindo aprovação.
4. Execute um projeto horizontal de até seis minutos, 1920×1080, 30 fps, com conteúdo e áudio autorizados. Registre limites de tempo, memória, espaço, custo e renderização; não o declare aprovado sem revisão real. Um teste artificial curto não prova viabilidade de seis minutos.
5. Configure rclone/Drive, faça backup de projeto editável e produto, execute `verify`, restaure em pasta separada e confira conteúdo, hashes e dependências. Exercite limpeza exclusivamente em `.av-tmp` de projeto de teste após verificação remota. Nunca teste exclusão nos projetos do usuário.

Em relatório, separe instalação, saída técnica, inspeção visual, escuta, direitos e aprovação do usuário. Registre tempos e armazenamento apenas se medidos. Se bloqueado, preserve os resultados e explique a causa. Não acione GitHub Actions ou Codespaces pago sem verificar disponibilidade e custos.

## Prompt para a primeira tarefa Cloud

> Use este repositório e o ambiente existente para concluir `docs/TESTES-CLOUD.md`. Restaure a skill a partir do snapshot verificado no Drive quando disponível; leia seu SKILL.md e as referências da rota. Use Code Engine B; não use Model Engine A. Preserve a qualidade, os roteiros e os originais. Use ferramentas locais e sem APIs pagas. Salve projetos editáveis e resultados no Drive autorizado. Não declare revisão ou escuta que não realizou. Registre tempos, custos e limitações reais e não apague material de origem.
