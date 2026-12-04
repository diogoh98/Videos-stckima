# Iniciar na nuvem

No ambiente Videos-stckima existente, selecione o repositório conectado e a branch de migração. Execute bash scripts/setup.sh e source scripts/activate.sh. Confirme o diagnóstico. O processamento fica em AV_WORK_ROOT.

Defina roteiro, narração, estilo, proporção e motor. Localize a rota com python infra/avflow.py official workflow --style B1 --ratio 16:9, substituindo as opções escolhidas. Leia todas as referências obrigatórias. B5, B6 e outros estilos podem exigir rotas diferentes.

Para Remotion, copie templates/lucas-remotion para uma nova pasta de projeto. Restaure public/ do pacote privado ou produza novas mídias pelos meios autorizados. Instale dependências com npm ci. Ajuste timeline.json e captions.json respeitando a gravação. Use renders seletivos por --frames antes de npm run render.

O ZIP herdado do Lucas tem outro formato de empacotamento. Baixe-o pelo remoto confirmado e confira o SHA-256 indicado em manifests/lucas-assets.json. Use python scripts/restore-lucas.py ARQUIVO_ZIP DESTINO_NOVO. Esse comando valida o hash, rejeita caminhos inseguros e copia public/ para o template atual. Os pacotes novos produzidos por archive.py usam o próprio manifesto de recuperação.

No Code Engine B, use o init oficial numa pasta nova e crie desenhos específicos. Preencha o manifesto conforme o contrato, execute validate e preview e revise o MP4 real com som antes das etapas seguintes. Preserve as aprovações reais e as autorizações aplicáveis.

Registre checkpoints e versões. Ao entregar, arquive o projeto completo pelo procedimento de ARMAZENAMENTO.md. Registre URI remoto, hashes e recibo. Teste a restauração antes de limpar a área transitória delimitada.
