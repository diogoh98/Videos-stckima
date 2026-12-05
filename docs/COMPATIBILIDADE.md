# Compatibilidade e auditoria

- Ambiente salvo identificado: `Videos-stckima`; repositório privado `diogoh98/Videos-stckima`, branch original `main`. A listagem retornou `runnable: false` para esse ambiente. Causa não identificada. Esta sessão é Windows local, não uma máquina Cloud anexada.
- A skill local `directing-stickman-videos` contém 1.993 arquivos e cerca de 581 MB sem `node_modules`, incluindo amostras, referências, áudio, fontes e executáveis de produção. Seu `SKILL.md` difere da revisão pública `c39778a8cb77a30fe83b57db23711d1ba4850ab8`; não se deve presumir que sejam equivalentes. Snapshot local criado com manifesto SHA-256 por arquivo, sem dependências instaladas. O pacote não inclui outras skills ou projetos do usuário.
- A pasta [Codex Audiovisual - Migração e Projetos](https://drive.google.com/drive/folders/1dFUDsphmhuCJvjVeCYkt5A-uGRyZNL0U) contém os sete volumes v2 e o manifesto v2. Os SHA-256 e tamanhos retornados pelo Drive coincidiram com os locais. O manifesto antigo sem `v2` é de uma tentativa anterior incompleta; não o use. Uma recuperação integral a partir do Drive ainda não foi executada.
- A restauração do snapshot integral foi testada localmente no Windows: 1.993 arquivos conferidos individualmente por SHA-256; tempo medido de 9,95 segundos. Isso não comprova a instalação das dependências nem o funcionamento no Linux.
- A reunião local dos sete volumes verificou cada parte e o SHA-256 completo em 33,24 segundos. A transferência e recuperação a partir do Drive continuam dependentes de verificação separada.
- Componentes locais `avflow.py`, `components.*`, `profiles.json`, `composicao_espacial.py` e testes foram copiados. No `avflow.py`, `STICKMAN_SKILL` prevalece sobre o caminho relativo à raiz deste repositório. Renderizador baseado no `painter` oficial foi adaptado para caminho configurável; compatibilidade Linux integral não foi verificada.
- Teste adicional no Windows: o renderizador adaptado produziu um vídeo B4 vertical de 43,9 s a partir de projeto existente, com áudio e legendas externas, decodificado sem erros pelo próprio script. Foram reaproveitados 6 de 20 planos do cache. Este teste não incluiu revisão criativa ou escuta e não demonstra funcionamento no Linux.
- Dependências identificadas: Node >=20, npm, Python 3, Pillow, FFmpeg/FFprobe, `@napi-rs/canvas`, `sharp` (lock da skill), Remotion/React/Chromium para projetos que os utilizarem. Instalação depende de rede, pacotes nativos e privilégios adequados. Voz, transcrição, geradores de imagens, licenças e ferramentas adicionais dependem da rota e disponibilidade efetiva; não são garantidos pelo setup.
- Outras skills locais relevantes incluem `remotion-*`, `huashu-motion` e `headroom`, além das skills de vídeo disponíveis na instalação do usuário. Não foram todas migradas; obtenha-as de suas fontes autorizadas ou disponibilize snapshots específicos. A instalação do pacote Remotion não instala automaticamente as instruções dessas skills.
- Projetos anteriores e suas artes, narrações e trilhas não foram automaticamente enviados ao GitHub ou ao Drive. As composições corrigidas precisam ser embaladas e transferidas preservando direitos, licenças e arquivos editáveis. A revisão contínua e escuta dos sete Shorts anteriores permaneciam pendentes; os ajustes técnicos não provam aprovação criativa.
- O texto integral fornecido pelo usuário para o agente foi preservado em `docs/INSTRUCOES-USUARIO-ORIGINAIS.txt` e é referenciado por `AGENTS.md` como instrução do usuário. O prompt oculto da plataforma e credenciais não foram exportados; as instruções superiores continuam prevalecendo.
- Windows local: 12 testes unitários passaram; render técnico de 10 s foi executado e decodificado, em 0,678 s de processamento medido, com 118.817 bytes. Não é teste do Code Engine B nem revisão em tempo real. Testes Cloud, B4 completo, seis minutos, restauração real no Cloud e backup rclone/limpeza real ainda pendentes.

## Restauração do snapshot

O snapshot completo local tem SHA-256 `49c55a8592e80ba97407ac7a45f983416321c5fd640367a41c6be01c303342f6` e foi dividido em sete partes de até 90 MB para transferência. Após confirmar que todas as partes e o manifesto v2 estão no Drive, autentique o acesso, baixe os oito arquivos juntos para uma pasta temporária e execute:

```sh
rclone copy 'drive:Codex Audiovisual - Migração e Projetos' /tmp/snapshot --include 'skill-local-20261204.zip.v2.part*'
python3 scripts/reunir_snapshot.py /tmp/snapshot/skill-local-20261204.zip.v2.parts.json /tmp/skill-local.zip --sha256 49c55a8592e80ba97407ac7a45f983416321c5fd640367a41c6be01c303342f6
STICKMAN_SNAPSHOT_ZIP=/tmp/skill-local.zip bash scripts/setup.sh
```

O exemplo pressupõe um remote rclone chamado `drive` já autenticado na conta correta; substitua o nome se necessário. O manifesto identifica as partes por nome; `reunir_snapshot.py` verifica cada SHA-256 e o do arquivo completo. O instalador verifica individualmente os arquivos extraídos e recusa sobrescrever uma skill preexistente. Os hashes não substituem o teste de restauração e de funcionamento no Linux.

