# Ações pendentes

## Ambiente existente

Abra Settings → Codex Cloud → Environments e selecione Videos-stckima. Confira o repositório diogoh98/Videos-stckima e a configuração existente. O catálogo informou runnable false, sem expor a causa nesta sessão.

A branch preparada é migration/audiovisual-cloud-2026-12-04. Inicie o trabalho nela. Se a tarefa abrir em main, execute git fetch origin migration/audiovisual-cloud-2026-12-04 e git switch migration/audiovisual-cloud-2026-12-04.

Use bash scripts/setup.sh como configuração inicial. Se a plataforma permitir salvar uma configuração reutilizável, revise e publique a atualização do ambiente existente. Depois inicie uma tarefa nessa revisão e cole docs/PROMPT_EDITOR.txt, pedindo a execução de docs/TAREFA_CLOUD.md.

A instalação precisa alcançar o GitHub oficial e privado, os registros npm e PyPI, fontes de pacotes Linux, o download oficial do Node e o navegador do Remotion. O armazenamento precisa alcançar os endpoints OAuth e Drive. Se houver bloqueio de domínio, registre o destino exato e ajuste apenas a configuração necessária.

## Drive

Confirme que a conta conectada ao Google Drive e a pasta da migração são um destino autorizado para as mídias e projetos. A revisão automática bloqueou um envio por considerar a confirmação insuficiente. Não houve upload do pacote.

Após essa confirmação, siga ARMAZENAMENTO.md para autenticar o rclone na nuvem. O segredo deve ser inserido no campo de segredos do ambiente. Transfira o pacote Lucas_Projeto_Remotion_v03.zip para o destino confirmado e registre o caminho remoto. O SHA-256 esperado já está no repositório.

Nenhuma credencial precisa ser enviada no chat.
