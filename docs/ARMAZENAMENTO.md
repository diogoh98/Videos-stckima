# Armazenamento e recuperação

GitHub guarda fontes, configurações e skills. Os projetos ficam em AV_WORK_ROOT no disco temporário da nuvem. O Google Drive recebe os projetos recuperáveis e vídeos.

A revisão automática bloqueou a tentativa de upload por conector. O pacote não foi transferido. A pasta criada pela conexão do aplicativo está em https://drive.google.com/drive/folders/1lJJhwX2jmqRJCqfR8YtnzU9VFHA5qbGX e permanece sem o pacote. É necessário confirmar a conta e o destino antes de repetir o envio.

## Autenticação

No terminal Cloud, execute rclone config. Crie o remoto drive e selecione Google Drive com OAuth gratuito. O escopo drive.file limita o aplicativo aos arquivos que ele criar ou receber explicitamente. Crie um destino pelo próprio aplicativo com rclone mkdir drive:Codex-Audiovisual.

Se a nuvem oferecer navegador, conclua o login nele. Caso contrário, responda n ao login local. O rclone mostrará o comando rclone authorize para executar numa máquina com navegador. Faça login na conta escolhida e copie o resultado diretamente para o terminal remoto. Nunca cole tokens no chat ou no Git.

Confirme a conta e o acesso com rclone about drive: e rclone lsd drive:. O login do conector do aplicativo não fornece automaticamente credenciais ao rclone.

Armazene a configuração em base64 como segredo RCLONE_CONFIG_B64 nas configurações do ambiente existente. Cole o valor somente no campo de segredo. scripts/activate.sh escreve um arquivo transitório com permissões restritas. A configuração pessoal não deve entrar na imagem publicada ou em um commit.

## Transferência

Execute python scripts/archive.py upload CAMINHO_PROJETO --staging AREA_EXPORTACAO --remote drive:Codex-Audiovisual.

O comando cria um ZIP com hashes dos arquivos, envia sob um nome versionado por SHA-256 e baixa o pacote inteiro. Confere o hash externo e cada membro recuperável. O projeto precisa conter artes, gravações, fontes com direitos de distribuição, configurações e código editável. Credenciais e dependências reinstaláveis ficam excluídas.

Use python scripts/archive.py clean CAMINHO_RECIBO --staging AREA_EXPORTACAO para limpar exclusivamente a pasta export-* delimitada no recibo. Antes de apagar, o comando baixa e confere o objeto remoto novamente. O projeto e os originais ficam fora dessa limpeza.

Para recuperar, baixe o objeto indicado no recibo e execute python scripts/archive.py restore projeto.zip DESTINO_NOVO. Abra o projeto restaurado e renderize um trecho antes de aprovar o Teste 5.

O pacote Lucas_Projeto_Remotion_v03.zip está identificado por hash em manifests/lucas-assets.json. Ele contém a gravação e as artes mantidas fora do Git. Transfira-o somente para o destino confirmado. O restore também aceita um arquivo ZIP de diretório exportado, com a opção --external-zip descrita em NOVOS_PROJETOS.md.
