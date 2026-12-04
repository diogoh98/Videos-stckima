# Produção audiovisual no ambiente existente

Branch de migração para diogoh98/Videos-stckima, ligado ao ambiente Videos-stckima. O ambiente salvo foi identificado, mas a sessão que preparou esta branch não dispõe de um executor Linux conectado a ele. A validação na nuvem permanece pendente.

O snapshot reúne 50 skills, a infraestrutura auxiliar existente, componentes e tempos do Lucas v03 e scripts de configuração, teste e recuperação. Os recursos maiores da skill oficial são restaurados por hash a partir do commit fixado. Dependências instaladas e vídeos de produção ficam fora do Git.

No checkout desta branch em Linux, execute bash scripts/setup.sh e source scripts/activate.sh. Em seguida rode python scripts/cloud-tests.py. A opção --long acrescenta uma prova técnica de 360 segundos em 1920 × 1080. Os resultados ficam em reports/.

docs/TAREFA_CLOUD.md descreve a continuação dos cinco testes. docs/COMPATIBILIDADE.md registra limites. docs/ARMAZENAMENTO.md explica autenticação e recuperação. docs/NOVOS_PROJETOS.md descreve o início de projetos e docs/PROMPT_EDITOR.txt fornece o prompt operacional.

Instruções da plataforma, conectores e ferramentas de geração integradas têm instalação e autorização próprias. Verifique sua disponibilidade no ambiente escolhido.
