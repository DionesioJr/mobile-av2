# Revisão de MOBILE: 2ª Avaliação

Este projeto é um simulado online para você treinar o conteúdo da 2ª avaliação de MOBILE. Ele funciona direto no navegador, não precisa instalar nada e não exige internet além do carregamento inicial da biblioteca Alpine.js.

## Para que serve

- Treinar com questões de múltipla escolha no estilo da prova.
- Simular a pressão do tempo, com cronômetro de 2 horas.
- Descobrir em quais temas você está mais fraco, por meio do desempenho por tema ao final.
- Estudar com o gabarito comentado, que explica por que cada alternativa está certa ou errada.

## Como usar

1. Baixe ou clone a pasta do projeto.
2. Dê dois cliques no arquivo `index.html`. Ele abrirá no seu navegador.
3. Escolha quantas questões quer responder (10, 20 ou todas as 30) e clique em **Iniciar prova**.
4. Responda, navegue entre as questões e marque as que quiser revisar depois.
5. Clique em **Finalizar prova** para ver sua nota, o desempenho por tema e o gabarito comentado.

Se preferir usar o terminal, também é possível abrir um servidor local dentro da pasta:

```bash
npx serve .
```

Depois acesse o endereço que aparecer na tela (normalmente `http://localhost:3000/index.html`).

## Regras do simulado

- O limite é de **2 horas**. O cronômetro começa quando você clica em iniciar.
- O cronômetro fica amarelo quando faltam 15 minutos e vermelho quando faltam 5 minutos.
- Ao zerar o tempo, a prova é encerrada e corrigida automaticamente.
- Você pode trocar de resposta quantas vezes quiser. Clicar de novo na alternativa já escolhida remove a resposta.
- O gabarito só aparece depois que a prova é finalizada.
- As questões são sorteadas a cada nova prova, então cada tentativa é diferente.

## Atalhos de teclado

| Tecla | O que faz |
| --- | --- |
| A, B, C, D, E | Escolhe a alternativa correspondente |
| Seta para a direita | Vai para a próxima questão |
| Seta para a esquerda | Volta para a questão anterior |
| M | Marca ou desmarca a questão para revisar |

## Conteúdo cobrado

As 30 questões estão distribuídas nestes assuntos:

- **Permissões:** pedido em tempo de execução e tratamento da negativa.
- **Câmera e imagens:** operações assíncronas, URI, cancelamento e qualidade.
- **Notificações:** locais e push, token e caminho da mensagem.
- **Geolocalização:** coordenadas, precisão, bateria e serviço desligado.
- **Banco local (SQLite):** comandos SQL, persistência e parâmetros.
- **Ciclo de vida:** `useEffect`, dependências e limpeza de recursos.

## Como ler o resultado

Ao finalizar, você verá:

- **Nota e porcentagem de acerto**, com a quantidade de acertos, erros e questões em branco.
- **Tempo gasto** e tempo médio por resposta.
- **Desempenho por tema**, com os temas mais fracos listados primeiro. Comece seus estudos por eles.
- **Mapa de questões**, com cada número colorido conforme o resultado. Clique em um número para ir direto ao comentário daquela questão.
- **Gabarito comentado**, com filtros para ver todas, só as erradas, só as em branco ou só as certas.

Uma dica de estudo: depois de ver o gabarito, não leia apenas a alternativa certa. Leia também o comentário e tente explicar com suas palavras por que as outras estavam erradas.

## Como o projeto é organizado

| Arquivo | Função |
| --- | --- |
| `index.html` | Estrutura da página e das três telas (início, prova e resultado) |
| `style.css` | Aparência da página |
| `script.js` | Lógica do simulado: sorteio, cronômetro, correção e atalhos |
| `questoes.js` | Banco de questões |

O projeto usa [Alpine.js](https://alpinejs.dev/), uma biblioteca pequena que atualiza a tela automaticamente quando os dados mudam. Ela é carregada por CDN no próprio HTML.

## Para quem quer ir além: adicionando questões

Abra o arquivo `questoes.js` e acrescente um novo objeto ao final da lista `Q`, seguindo este modelo:

```js
{
  tema: "SQLite: consulta",
  blocos: [
    { t: "p", v: "Enunciado da questão." },
    { t: "code", v: "SELECT * FROM livros" }
  ],
  op: ["Alternativa A", "Alternativa B", "Alternativa C", "Alternativa D", "Alternativa E"],
  r: 2,
  exp: "Explicação que aparece no gabarito comentado."
}
```

Entenda cada campo:

- `tema`: assunto da questão. O texto antes dos dois pontos agrupa o desempenho por tema.
- `blocos`: partes do enunciado. Use `p` para texto, `code` para trechos de código e `ul` para listas.
- `op`: as cinco alternativas, na ordem A a E.
- `r`: posição da alternativa correta, começando em 0 (0 é A, 1 é B, 2 é C, 3 é D e 4 é E).
- `exp`: comentário mostrado no gabarito.

Texto entre crases, como `useEffect`, aparece formatado como código.

## Bons estudos

Faça o simulado mais de uma vez, revise os temas em que errou e só então confira se a nota melhorou.
