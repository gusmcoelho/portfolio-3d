# Portfolio 3D - Gustavo Moreira

Apresentacao interativa em Three.js desenvolvida para desktop e dispositivos moveis (9:16), com narracao em audio sincronizada e navegacao por projetos em cena 3D.

## Tecnologias

- Three.js (UMD 0.146.0)
- HTML5, CSS3 e JavaScript
- Web Audio API e CanvasTexture procedural

## Estrutura

- `index.html`: estrutura da aplicacao e controles de reproducao.
- `styles.css`: layout responsivo para desktop e retrato 9:16.
- `app.js`: cena 3D, animacao em 5 atos, sincronizacao de legendas e modo interativo.
- `assets/`: audio de narracao, timestamps por palavra e midias estaticas.
- `vendor/three.min.js`: biblioteca Three.js empacotada localmente para carregamento direto.

## Execucao local

Sirva a pasta com qualquer servidor HTTP estatico:

```bash
npx serve .
```
