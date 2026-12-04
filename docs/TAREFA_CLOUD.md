# Continuação no ambiente Videos-stckima

Use o ambiente existente, o repositório diogoh98/Videos-stckima e a branch migration/audiovisual-cloud-2026-12-04. Preserve main.

1. Confirme as configurações e o checkout. Se estiver em modo de configuração, salve e publique a revisão no ambiente existente após revisar branch, rede e segredos. Inicie uma tarefa dessa revisão publicada para testar.
2. Leia AGENTS.md e COMPATIBILIDADE.md. Execute bash scripts/setup.sh e source scripts/activate.sh. Registre versões, duração, disco e cada erro real.
3. Execute python scripts/cloud-tests.py. Reproduza o Smoke10 com áudio e legendas. Ele é um diagnóstico de renderização. Registre observações reais.
4. Restaure o pacote autorizado do Lucas, conferindo o hash de manifests/lucas-assets.json. O Drive e sua autenticação precisam de confirmação. Preserve a voz e evite chamadas pagas.
5. No Teste 3, produza um Short de até 40 segundos em 1080 × 1920, 30 fps, no Code Engine B. Use B1 e a abertura do Lucas, encerrando a narração numa pausa completa. Consulte workflow e referências obrigatórias de 9:16. Componha nativamente, com arte específica, estados, som e legendas. Rode validate e preview. Passe --short-project CAMINHO/project.json para registrar o teste. Revise e corrija o MP4 real.
6. Execute python scripts/cloud-tests.py --long para medir a carga de 360 segundos, 1920 × 1080, 30 fps. Depois valide uma produção narrativa de até seis minutos. O Lucas pode servir como regressão, num trecho completo de até seis minutos em 1×, com composição nativa e proporções conferidas. A prova de carga isolada não aprova essa produção. Registre tempos, recursos observáveis e revisão.
7. No Teste 5, autentique o Drive confirmado, arquive um projeto, baixe, confira hashes e restaure em outra pasta. Abra e renderize um trecho restaurado. Execute a limpeza delimitada e confirme a recuperação.
8. Consolide reports/cloud-validation.json e a revisão criativa. Marque cada teste como aprovado, falhou ou pendente, com evidência. Escuta indisponível permanece pendente.

Não declare a migração concluída com base na instalação. Se o Cloud impedir os renders, registre o erro e investigue Codespaces ou Actions com a franquia gratuita confirmada. Não ative cobrança nem crie outro repositório.
