# Lucas · acabamento v03

O projeto usa Remotion 4.0.541, com as dependências fixadas em package.json. A composição LucasCompleto mede 1280 × 720, a 30 fps, com 12.816 quadros e duração de 7min07,2s.

## Abrir

Instale as dependências com npm install nesta pasta e execute npm run studio. A primeira instalação pode precisar de internet para obter os pacotes e o navegador do Remotion. A composição pode ser editada nos arquivos src e timeline.json. Os tempos da timeline estão em quadros a 30 fps.

O desenho de Lucas continua em public/lucas. Os objetos e a mão de escrita são componentes SVG editáveis em src. A escrita progressiva e sua caneta estão em pages.tsx. Os textos externos seguem formulação neutra. As frases escritas no caderno pertencem a Lucas.

## Legendas

captions.json fornece a legenda incorporada. Lucas_legendas_v03.srt foi exportado dos mesmos textos e tempos. Os campos start e end usam segundos. startMs e endMs são as representações em milissegundos. Ao editar manualmente uma legenda, atualize as duas representações e o SRT.

O agrupamento usa o roteiro aprovado e os tempos reconhecidos da gravação existente. legendas_alinhamento.json identifica palavras com tempos aproximados e blocos curtos para eventual conferência por escuta.

## Som

public/narracao_completa.wav e public/trilha_original.wav preservam os arquivos herdados. A mistura de acabamento fica em public/mix_v03.wav, com a voz e a música reunidas após processamento de dinâmica e ajuste de volume medido.

O Studio e a exportação usam mix_v03.wav. A opção usarPistasSeparadas de root.tsx permite editar as duas pistas originais. Uma nova mistura produzida dessa forma precisará de outra medição de volume e true peak.

A mistura foi criada em ponto flutuante, com a música em 0,10, voz no tempo original, prolongamento da trilha e fade de 425,3 a 427,1 segundos. O FFmpeg loudnorm usou I=-14, TP=-1.5 e LRA=11, com as medidas da primeira passagem I=-21.03, TP=-0.59, LRA=5.90, limiar=-32.05, offset=2.09 e modo dinâmico. Uma medição posterior orientou um ajuste final de +1,57 dB no master. O relatório anexo contém as medidas do AAC no MP4.

## Exportar

Com FFmpeg disponível, execute npm run render. O comando preserva uma exportação existente com o nome de saída. O Remotion gera a imagem em alta qualidade. O FFmpeg converte a matriz de BT.601/faixa total do intermediário para BT.709/faixa limitada, gera H.264 yuv420p em CRF 16 e acrescenta áudio AAC a 256 kb/s. O resultado é Lucas_video_completo_v03.mp4.

A última frase permanece legível antes de um fade suave para o papel claro. A imagem tem fade de 426,1 a 427,17 segundos.

## Limitações de revisão

A revisão disponível usa trechos renderizados e quadros do MP4 ao longo do filme, além das medições técnicas. A escuta e a reprodução audiovisual contínuas não foram realizadas. A atuação do personagem ainda depende principalmente das poses existentes. A bolsa no transporte foi corrigida para amarelo, mas conserva o desenho lateral de bolsa de ombro. O modelo difere da mochila representada no quarto.
