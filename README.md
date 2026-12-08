# Aegis Fracta — Memória das Ruínas

Jogo da memória feito com **HTML5, CSS3 e JavaScript puro** para a Atividade 1 do
Projeto Integrado I (Jogos Digitais). Segue a estrutura do tutorial
[Jogo da Memória, de Marina Ferreira](https://marina-ferreira.github.io/tutorials/js/memory-game.pt-br/)
e foi personalizado com o tema do jogo 3D [Aegis Fracta](https://github.com/OreochromisDem/AegisFracta),
desenvolvido no semestre anterior.

![Partida em andamento](docs/screenshot.jpg)

## Como jogar

Jogue on-line em https://oreochromisdem.github.io/jogo-da-memoria-aegis-fracta/ ou abra o
`index.html` no navegador. Clique em duas cartas por vez: se forem iguais, ficam viradas e
brilham; se forem diferentes, tremem e voltam. Vence quem reunir os seis pares com menos jogadas.

## O que foi personalizado

| Item | Tutorial | Esta versão |
|---|---|---|
| Imagens | logos de frameworks | os modelos 3D do Aegis Fracta renderizados no Blender: a heroína Aiko, o artefato ancestral, a espada e os três guardiões (comum, chefe e atirador), cada um com sua textura e pose de animação do jogo |
| Cores e fundo | azul | o céu do skybox do jogo no topo da página e no verso das cartas, o pilar das ruínas no verso, e uma paleta de pedra escura, dourado e ciano |
| Virar carta | `rotateY(180deg)` | `rotateY` com leve salto (curva `cubic-bezier`) e aumento de 4% |
| Acerto | carta fica virada | brilho dourado pulsante |
| Erro | carta desvira | carta treme e fica com borda vermelha antes de desvirar |
| Embaralhar | `order` aleatório ao carregar | `order` aleatório **animado**: as cartas giram e deslizam até o novo lugar (técnica FLIP com a Web Animations API) |
| Extras | — | placar de jogadas, cronômetro, contador de pares, recorde salvo no navegador (`localStorage`), tela de vitória, botão Embaralhar, layout para celular e respeito a `prefers-reduced-motion` |

## Estrutura

```
index.html   marcação do tabuleiro e do placar
styles.css   aparência, virada 3D e animações
scripts.js   lógica do jogo (flipCard, checkForMatch, disableCards, unflipCards, resetBoard, shuffle)
img/         renders dos modelos, céu, pilar e emblema do verso
```

## Créditos da arte

Modelos, texturas e animações vêm do projeto [Aegis Fracta](https://github.com/OreochromisDem/AegisFracta). O céu é do pacote gratuito *Fantasy Skybox FREE*, usado no mesmo projeto.
