# Produção audiovisual no Codex Cloud

Migração em andamento. O repositório contém ferramentas e orientações; o funcionamento no Cloud, a qualidade criativa e a recuperação integral **ainda precisam ser testados lá**. Projetos de vídeo, cache, áudios e segredos não pertencem ao GitHub.

## Preparar o ambiente existente

1. Inicie uma tarefa no ambiente existente `Videos-stckima` e selecione a branch desta migração. Caso apareça indisponível, verifique em **Configurações → Codex Cloud → Ambientes** antes de tentar abrir a tarefa; não crie outro ambiente por padrão.
2. Restaure preferencialmente o retrato da instalação local mantido no Drive; instruções e verificações em `docs/COMPATIBILIDADE.md`. Informe o arquivo reunido em `STICKMAN_SNAPSHOT_ZIP`.
3. Com Node >=20, Python 3 e FFmpeg já instalados: `STICKMAN_SNAPSHOT_ZIP=/caminho/snapshot.zip bash scripts/setup.sh`. Caso os pacotes do sistema não existam e o ambiente autorize sudo, acrescente `--system`; Node >=20 deve ser provido pelo ambiente. Sem o snapshot, o script instala uma revisão pública fixada, que difere da instalação local e requer comparação.
4. Execute `.venv/bin/python scripts/diagnostico.py` e `python3 infra/avflow.py official workflow --style B4 --ratio 9:16`. Leia `SKILL.md` e todas as referências da rota. A pasta `.agents/skills/` é criada pelo setup; iniciar uma nova tarefa pode ser necessário para descoberta automática da skill.
5. Execute os testes em `docs/TESTES-CLOUD.md` antes de considerar a migração concluída. A verificação de 10 segundos pode ser feita com `.venv/bin/python scripts/teste_10s.py renders/teste-infra-10s.mp4`.

Para um projeto de vídeo já compatível com o Code Engine B, o renderizador experimental portátil executa `node scripts/renderizar-correcao.mjs projeto/project.json renders/primeira-versao projeto/mixagem.m4a`. Usa o renderer oficial e preserva as entradas; não equivale à aceitação de estilo. Manifestações antigas podem ter caminhos Windows ou dependências não migradas: verifique e adapte antes de renderizar.

## Armazenamento

GitHub: código e configurações. Projetos, narrações, assets, fontes, música e vídeos devem ficar no Drive autorizado, com projeto editável e licenças; cache e frames são temporários. Configure `rclone` fora do Git, sem salvar credenciais no repositório. O conector do Drive desta sessão não autentica automaticamente o `rclone` no Cloud.

```sh
rclone config                                  # autenticação interativa
python3 scripts/armazenamento.py backup projects/meu-video drive:Videos-Codex/meu-video
python3 scripts/armazenamento.py verify projects/meu-video drive:Videos-Codex/meu-video
```

`backup` faz cópia imutável e conferência por download; registra hashes locais e só emite recibo após confirmação. `verify` repete a comparação remota. Restaure os arquivos em outra pasta usando `rclone copy` e só então execute `cleanup projects/meu-video drive:Videos-Codex/meu-video --restored /caminho/copia-restaurada --yes`. A limpeza confirma novamente o Drive, compara os hashes da cópia recuperada e remove **apenas** `projects/meu-video/.av-tmp` quando nela existir o marcador `.audiovisual-temporary`; nunca apaga o projeto. Não armazene fonte única em `.av-tmp`. O script não pode garantir que mídia, licenças ou dependências foram todas incluídas na pasta: confira o projeto editável antes de descartar qualquer fonte insubstituível.

Os testes, resultados e pendências estão em `docs/COMPATIBILIDADE.md` e `docs/TESTES-CLOUD.md`. Credenciais, dados de clientes, ativos sem direito e vídeos pesados nunca devem entrar no Git.

