/* ============================================================
   BANCO DE QUESTÕES  (r = índice da alternativa correta: 0=A … 4=E)
   Texto entre `crases` vira código inline.

   Organização:
     01 a 03  Permissões
     04 a 09  Câmera e imagens
     10 a 15  Notificações
     16 a 21  Geolocalização
     22 a 27  Banco local (SQLite)
     28 a 30  Ciclo de vida e useEffect
   ============================================================ */
const Q = [
  /* ===================== Permissões ===================== */
  /* 1 */
  {
    tema: "Permissões: acesso ao microfone",
    blocos: [
      { t: "p", v: "Um aplicativo de diário de obra passará a gravar recados de voz. Quanto ao acesso ao microfone, o procedimento adequado é:" }
    ],
    op: [
      "começar a gravar e avisar o usuário somente depois de o áudio ser salvo.",
      "pedir a permissão em tempo de execução, antes da primeira gravação, e só gravar se ela for concedida.",
      "considerar a permissão concedida, já que o usuário instalou o aplicativo.",
      "pedir ao usuário a senha do aparelho para liberar o microfone.",
      "gravar apenas quando houver conexão com a internet, o que dispensa a permissão."
    ],
    r: 1,
    exp: "Recursos sensíveis, como o microfone, exigem autorização do usuário em tempo de execução. Instalar o aplicativo não concede esse acesso."
  },
  /* 2 */
  {
    tema: "Permissões: acesso negado",
    blocos: [
      { t: "p", v: "O usuário tocou em “Anexar foto” e, na janela do sistema, negou o acesso à câmera. O comportamento mais adequado do aplicativo é:" }
    ],
    op: [
      "encerrar o aplicativo, pois ele não pode funcionar sem a câmera.",
      "abrir a câmera mesmo assim, porque a intenção do usuário ficou clara no toque.",
      "repetir o pedido em um laço até que o usuário aceite.",
      "informar por que o recurso está indisponível e manter o restante do aplicativo funcionando.",
      "apagar os dados locais, para que o pedido volte a ser exibido."
    ],
    r: 3,
    exp: "A negativa deve ser respeitada e tratada: explica-se o impacto, oferece-se um caminho (como liberar nas configurações) e o restante do aplicativo continua utilizável."
  },
  /* 3 */
  {
    tema: "Permissões: resposta do pedido (saída de código)",
    blocos: [
      { t: "p", v: "Considere o trecho abaixo, executado quando o usuário toca em um botão:" },
      { t: "code", v: `async function registrar() {
  const { granted } = await ImagePicker.requestCameraPermissionsAsync();

  if (!granted) {
    console.log("sem acesso");
    return;
  }

  console.log("abrindo");
  await ImagePicker.launchCameraAsync();
}` },
      { t: "p", v: "Se o usuário negar a permissão, o que acontece?" }
    ],
    op: [
      "São exibidos `sem acesso` e `abrindo`, e a câmera é aberta.",
      "É exibido apenas `abrindo`, e a câmera não é aberta.",
      "É exibido apenas `sem acesso`, e a função termina sem abrir a câmera.",
      "Nada é exibido, pois a função fica aguardando uma nova resposta.",
      "É exibido `sem acesso`, e a câmera é aberta em seguida."
    ],
    r: 2,
    exp: "Com `granted` falso, a condição é verdadeira: a mensagem é exibida e o `return` encerra a função antes das linhas seguintes."
  },

  /* ===================== Câmera e imagens ===================== */
  /* 4 */
  {
    tema: "Câmera: resultado da captura",
    blocos: [
      { t: "p", v: "Em um aplicativo de prestação de contas, `resultado` recebe o retorno de uma captura de recibo feita com sucesso. Para exibir a imagem em um componente `Image`, deve-se usar:" }
    ],
    op: [
      "`source={{ uri: resultado.canceled }}`",
      "`source={resultado}`",
      "`source={{ uri: resultado.assets }}`",
      "`source={{ uri: resultado.granted }}`",
      "`source={{ uri: resultado.assets[0].uri }}`"
    ],
    r: 4,
    exp: "O retorno traz a lista `assets`. Cada item tem a propriedade `uri`, o caminho do arquivo no aparelho, que o componente `Image` usa como origem."
  },
  /* 5 */
  {
    tema: "Câmera: escolher da galeria",
    blocos: [
      { t: "p", v: "O usuário já tem no aparelho a foto do documento e não quer fotografá-lo de novo. Com o `expo-image-picker`, a função indicada é:" }
    ],
    op: [
      "`launchImageLibraryAsync`",
      "`launchCameraAsync`",
      "`getCurrentPositionAsync`",
      "`scheduleNotificationAsync`",
      "`requestCameraPermissionsAsync`"
    ],
    r: 0,
    exp: "`launchImageLibraryAsync` abre o seletor de imagens já existentes. `launchCameraAsync` abre a câmera para uma nova captura."
  },
  /* 6 */
  {
    tema: "Câmera: operação assíncrona (saída de código)",
    blocos: [
      { t: "p", v: "Analise a função abaixo:" },
      { t: "code", v: `async function anexar() {
  console.log("A");
  const resultado = await ImagePicker.launchCameraAsync();
  console.log("B");
}

anexar();
console.log("C");` },
      { t: "p", v: "Considerando que o usuário demora alguns segundos para tirar a foto, em que ordem as letras aparecem?" }
    ],
    op: [
      "A, B, C",
      "C, A, B",
      "A, C, B",
      "B, A, C",
      "A, B, e a letra C nunca aparece"
    ],
    r: 2,
    exp: "`A` é exibido, o `await` suspende somente a função `anexar`, o código de fora segue e exibe `C`. Quando a captura termina, a função retoma e exibe `B`."
  },
  /* 7 */
  {
    tema: "Câmera: cancelamento (saída de código)",
    blocos: [
      { t: "p", v: "Em uma tela, o estado `anexos` começa com `0`. Observe o trecho:" },
      { t: "code", v: `const retorno = await ImagePicker.launchImageLibraryAsync();

if (retorno.canceled) {
  console.log("nada escolhido");
  return;
}

setAnexos(anexos + 1);
console.log("anexado");` },
      { t: "p", v: "O usuário abre o seletor, escolhe uma imagem e confirma. Qual é o resultado?" }
    ],
    op: [
      "É exibido `nada escolhido`, e `anexos` continua em 0.",
      "São exibidas as duas mensagens, e `anexos` passa a 1.",
      "É exibido `anexado`, e `anexos` continua em 0 de forma permanente.",
      "É exibido `anexado`, e a atualização de `anexos` para 1 é solicitada.",
      "Nada é exibido, pois o `return` é sempre executado."
    ],
    r: 3,
    exp: "Como a escolha foi confirmada, `canceled` é falso e o bloco do `if` é pulado. `setAnexos(anexos + 1)` solicita a atualização do estado para 1 (aplicada na próxima renderização) e a mensagem `anexado` é exibida."
  },
  /* 8 */
  {
    tema: "Câmera: qualidade da imagem",
    blocos: [
      { t: "p", v: "Um aplicativo envia muitas fotos por rede móvel e os arquivos estão grandes demais. Uma medida adequada na própria captura é:" }
    ],
    op: [
      "informar um valor menor na opção `quality`, avaliando se a imagem continua legível.",
      "retirar o `await` da chamada de captura.",
      "pedir a permissão da câmera duas vezes.",
      "trocar o nome da variável que recebe o resultado.",
      "exibir a foto em um componente `Image` de tamanho menor."
    ],
    r: 0,
    exp: "`quality` (de 0 a 1) controla a compressão e reduz o arquivo. Diminuir apenas o tamanho de exibição não altera o arquivo gerado."
  },
  /* 9 */
  {
    tema: "Câmera: onde guardar a foto",
    blocos: [
      { t: "p", v: "Sobre o tratamento das fotos feitas em um aplicativo, avalie as afirmações a seguir:" },
      { t: "ul", v: [
        "I. É comum gravar no banco local o caminho (URI) do arquivo, e não a imagem inteira.",
        "II. O arquivo recém-capturado pode ficar em área temporária, sendo recomendável copiá-lo para um local permanente se ele precisar ser preservado.",
        "III. Guardar o caminho no banco garante que a imagem seja recuperada mesmo que o arquivo seja apagado do aparelho."
      ]},
      { t: "p", v: "É correto o que se afirma em:" }
    ],
    op: [
      "I, apenas",
      "I e II, apenas",
      "II e III, apenas",
      "III, apenas",
      "I, II e III"
    ],
    r: 1,
    exp: "I e II estão corretas. A III é falsa: o caminho apenas aponta para o arquivo. Se o arquivo for apagado, o registro não consegue reconstruí-lo."
  },

  /* ===================== Notificações ===================== */
  /* 10 */
  {
    tema: "Notificações: identificador do aparelho",
    blocos: [
      { t: "p", v: "Um sistema de clínica precisa avisar um paciente específico, por push, de que sua consulta foi remarcada. Para direcionar a mensagem ao aparelho dele, o servidor utiliza:" }
    ],
    op: [
      "a latitude e a longitude informadas no cadastro.",
      "o modelo e a cor do aparelho.",
      "o caminho da foto de perfil.",
      "o nome da rede Wi-Fi à qual o aparelho costuma se conectar.",
      "o token de push obtido pelo aplicativo naquele aparelho e enviado ao servidor."
    ],
    r: 4,
    exp: "O token identifica a instalação do aplicativo em um aparelho junto ao serviço de notificação. O servidor o armazena e o usa para endereçar as mensagens."
  },
  /* 11 */
  {
    tema: "Notificações: locais e push",
    blocos: [
      { t: "p", v: "Um aplicativo deve lembrar o usuário de beber água às 15h, em um horário que ele mesmo definiu, ainda que o aparelho esteja sem internet. A solução mais adequada é:" }
    ],
    op: [
      "enviar uma notificação push a partir de um servidor no horário escolhido.",
      "manter o aplicativo aberto em primeiro plano até as 15h.",
      "gravar o horário em uma tabela, o que faz o banco emitir o alerta.",
      "agendar uma notificação local no próprio aparelho.",
      "acompanhar a posição do usuário e avisar quando ele se mover."
    ],
    r: 3,
    exp: "A notificação local é agendada e disparada pelo próprio aparelho, sem servidor e sem rede. A push depende de um envio externo."
  },
  /* 12 */
  {
    tema: "Notificações: caminho da mensagem",
    blocos: [
      { t: "p", v: "Qual sequência descreve corretamente o percurso de uma notificação push?" }
    ],
    op: [
      "servidor da aplicação → serviço de notificação da plataforma → aparelho do usuário",
      "aparelho do usuário → banco local → galeria",
      "servidor da aplicação → GPS → aparelho do usuário",
      "aplicativo do remetente → Bluetooth → aplicativo do destinatário",
      "banco local → servidor da aplicação → loja de aplicativos"
    ],
    r: 0,
    exp: "O servidor entrega a mensagem ao serviço da plataforma (como FCM ou APNs), e é este que a encaminha ao aparelho identificado pelo token."
  },
  /* 13 */
  {
    tema: "Notificações: afirmações",
    blocos: [
      { t: "p", v: "Sobre notificações em aplicativos móveis, avalie as afirmações a seguir:" },
      { t: "ul", v: [
        "I. O usuário pode recusar ou desativar as notificações de um aplicativo.",
        "II. Uma notificação push é garantia de entrega imediata, mesmo com o aparelho sem qualquer conexão.",
        "III. Informações importantes devem poder ser consultadas dentro do aplicativo, e não existir apenas na notificação."
      ]},
      { t: "p", v: "É correto o que se afirma em:" }
    ],
    op: [
      "I, apenas",
      "I e II, apenas",
      "I e III, apenas",
      "II e III, apenas",
      "I, II e III"
    ],
    r: 2,
    exp: "I e III estão corretas. A II é falsa: sem conexão a mensagem não chega naquele momento, e a entrega de uma push não é garantida."
  },
  /* 14 */
  {
    tema: "Notificações: asserção e razão",
    blocos: [
      { t: "p", v: "Avalie as asserções a seguir e a relação proposta entre elas." },
      { t: "ul", v: [
        "I. O servidor deve atualizar o token de push armazenado quando o aplicativo informar um token novo.",
        "PORQUE",
        "II. O token pode mudar, como após uma reinstalação, e mensagens enviadas a um token inválido não chegam ao aparelho."
      ]},
      { t: "p", v: "A respeito dessas asserções, assinale a alternativa correta:" }
    ],
    op: [
      "As asserções I e II são verdadeiras, mas a II não é uma justificativa correta da I.",
      "As asserções I e II são verdadeiras, e a II é uma justificativa correta da I.",
      "A asserção I é verdadeira, e a II é falsa.",
      "A asserção I é falsa, e a II é verdadeira.",
      "As asserções I e II são falsas."
    ],
    r: 1,
    exp: "As duas são verdadeiras e a II explica a I: como o token pode deixar de valer, o servidor precisa manter o valor atual."
  },
  /* 15 */
  {
    tema: "Notificações: toque na mensagem",
    blocos: [
      { t: "p", v: "Uma notificação informa que o pedido 87 saiu para entrega. Ao tocar nela, o aplicativo deve abrir diretamente esse pedido. Para isso, é adequado:" }
    ],
    op: [
      "criar um token de push diferente para cada pedido.",
      "gravar o número do pedido no nome do aplicativo.",
      "pedir novamente a permissão de notificação a cada mensagem.",
      "enviar o número do pedido somente no texto do título, para o usuário procurar.",
      "enviar o identificador do pedido nos dados da notificação e, ao tratar o toque, navegar para a tela correspondente."
    ],
    r: 4,
    exp: "A notificação pode carregar dados além do título e do texto. Ao responder ao toque, o aplicativo lê o identificador e navega até a tela certa."
  },

  /* ===================== Geolocalização ===================== */
  /* 16 */
  {
    tema: "Geolocalização: leitura de precisão",
    blocos: [
      { t: "p", v: "Uma leitura de posição retornou `coords.accuracy` igual a `35`. Esse número representa:" }
    ],
    op: [
      "a velocidade do usuário em quilômetros por hora.",
      "a porcentagem de bateria gasta na leitura.",
      "uma estimativa, em metros, da margem de incerteza da posição.",
      "a quantidade de leituras feitas desde a abertura da tela.",
      "a distância, em quilômetros, até o destino."
    ],
    r: 2,
    exp: "`accuracy` indica o raio de incerteza em metros. Quanto menor o número, mais precisa é a leitura."
  },
  /* 17 */
  {
    tema: "Geolocalização: endereço a partir das coordenadas",
    blocos: [
      { t: "p", v: "O aplicativo já obteve latitude e longitude e precisa mostrar o nome da rua ao usuário. Para isso, deve:" }
    ],
    op: [
      "somar a latitude à longitude para obter o código da rua.",
      "fazer a geocodificação reversa, convertendo as coordenadas em endereço.",
      "ler a propriedade `uri` do objeto de localização.",
      "aumentar a precisão até que o nome da rua apareça nas coordenadas.",
      "consultar o token de push do aparelho."
    ],
    r: 1,
    exp: "A leitura de posição traz coordenadas, e não o endereço. A conversão é uma operação separada, como `reverseGeocodeAsync`."
  },
  /* 18 */
  {
    tema: "Geolocalização: posição única ou contínua",
    blocos: [
      { t: "p", v: "Um aplicativo precisa registrar apenas o local em que um chamado foi aberto, no instante em que o usuário toca em “Enviar”. A abordagem mais econômica é:" }
    ],
    op: [
      "iniciar `watchPositionAsync` na abertura do aplicativo e nunca encerrar.",
      "acompanhar a posição em precisão máxima durante todo o dia.",
      "pedir ao usuário que digite latitude e longitude.",
      "fazer uma leitura pontual com `getCurrentPositionAsync` no momento do envio.",
      "ler a posição a cada segundo e guardar todas em uma tabela."
    ],
    r: 3,
    exp: "Quando só importa um instante, uma leitura sob demanda resolve e evita o consumo do acompanhamento contínuo."
  },
  /* 19 */
  {
    tema: "Geolocalização: permissão e serviço",
    blocos: [
      { t: "p", v: "O usuário já concedeu a permissão de localização, mas o GPS (serviço de localização) do aparelho está desligado. Nessa situação, o aplicativo deve:" }
    ],
    op: [
      "verificar se o serviço está ativo e orientar o usuário a ligá-lo, tratando a possibilidade de a leitura falhar.",
      "considerar que a permissão liga o GPS automaticamente e em silêncio.",
      "usar as coordenadas 0 e 0 como se fossem a posição real.",
      "apagar a permissão concedida e encerrar o aplicativo.",
      "obter a posição pela câmera, que dispensa o serviço de localização."
    ],
    r: 0,
    exp: "Permissão e serviço ligado são coisas diferentes. A autorização não substitui o serviço de localização, e o aplicativo deve tratar esse caso."
  },
  /* 20 */
  {
    tema: "Geolocalização: objeto de leitura (saída de código)",
    blocos: [
      { t: "p", v: "Suponha que a leitura de posição tenha devolvido o objeto abaixo:" },
      { t: "code", v: `const posicao = {
  coords: { latitude: -8.0, longitude: -34.9, accuracy: 12 },
  timestamp: 1700000000000
};

const { latitude, accuracy } = posicao.coords;
console.log(latitude, accuracy, posicao.latitude);` },
      { t: "p", v: "Qual é o resultado exibido no console?" }
    ],
    op: [
      "-8 12 -8",
      "-34.9 12 undefined",
      "-8 -34.9 undefined",
      "12 -8 -8",
      "-8 12 undefined"
    ],
    r: 4,
    exp: "As coordenadas ficam dentro de `coords`. `posicao.latitude` não existe no nível de fora, por isso resulta em `undefined`."
  },
  /* 21 */
  {
    tema: "Geolocalização: asserção e razão",
    blocos: [
      { t: "p", v: "Avalie as asserções a seguir e a relação proposta entre elas." },
      { t: "ul", v: [
        "I. Um aplicativo de previsão do tempo por cidade deve solicitar a precisão máxima de localização.",
        "PORQUE",
        "II. Precisões mais altas tendem a exigir mais recursos do aparelho e a consumir mais energia."
      ]},
      { t: "p", v: "A respeito dessas asserções, assinale a alternativa correta:" }
    ],
    op: [
      "As asserções I e II são verdadeiras, e a II é uma justificativa correta da I.",
      "As asserções I e II são verdadeiras, mas a II não é uma justificativa correta da I.",
      "A asserção I é verdadeira, e a II é falsa.",
      "A asserção I é falsa, e a II é verdadeira.",
      "As asserções I e II são falsas."
    ],
    r: 3,
    exp: "A I é falsa: para saber a cidade basta uma precisão baixa. A II é verdadeira, e é justamente um motivo para não pedir mais precisão que o necessário."
  },

  /* ===================== Banco local (SQLite) ===================== */
  /* 22 */
  {
    tema: "SQLite: alterar registro",
    blocos: [
      { t: "p", v: "Em um aplicativo de tarefas, é preciso marcar como concluída somente a tarefa de `id` igual a 7. O comando adequado é:" }
    ],
    op: [
      "`SELECT * FROM tarefas WHERE id = 7`",
      "`INSERT INTO tarefas (id, concluida) VALUES (7, 1)`",
      "`UPDATE tarefas SET concluida = 1 WHERE id = 7`",
      "`UPDATE tarefas SET concluida = 1`",
      "`DELETE FROM tarefas WHERE id = 7`"
    ],
    r: 2,
    exp: "`UPDATE ... SET` altera registros existentes, e o `WHERE` restringe à tarefa 7. Sem o `WHERE`, todas as tarefas seriam alteradas."
  },
  /* 23 */
  {
    tema: "SQLite: ordenar consulta",
    blocos: [
      { t: "p", v: "A tela de histórico deve mostrar as vistorias do setor `'Norte'`, da maior nota para a menor. A consulta correta é:" }
    ],
    op: [
      "`SELECT * FROM vistorias WHERE setor = 'Norte' ORDER BY nota DESC`",
      "`SELECT * FROM vistorias ORDER BY setor = 'Norte'`",
      "`SELECT * FROM vistorias WHERE nota = 'Norte' ORDER BY setor`",
      "`UPDATE vistorias SET setor = 'Norte' ORDER BY nota`",
      "`SELECT * FROM vistorias WHERE setor = 'Norte' ORDER BY nota ASC`"
    ],
    r: 0,
    exp: "`WHERE` filtra o setor e `ORDER BY nota DESC` ordena da maior para a menor. `ASC` faria o contrário."
  },
  /* 24 */
  {
    tema: "SQLite: sequência de comandos (saída)",
    blocos: [
      { t: "p", v: "Os comandos abaixo são executados, nesta ordem, sobre a tabela `tarefas`, inicialmente vazia:" },
      { t: "code", v: `INSERT INTO tarefas (titulo, concluida) VALUES ('Medir', 1);
INSERT INTO tarefas (titulo, concluida) VALUES ('Pintar', 0);
INSERT INTO tarefas (titulo, concluida) VALUES ('Limpar', 1);
INSERT INTO tarefas (titulo, concluida) VALUES ('Lixar', 0);

DELETE FROM tarefas WHERE titulo = 'Medir';

UPDATE tarefas SET concluida = 1 WHERE titulo = 'Lixar';

SELECT COUNT(*) FROM tarefas WHERE concluida = 0;` },
      { t: "p", v: "Qual valor é devolvido pela consulta final?" }
    ],
    op: [
      "0",
      "4",
      "3",
      "2",
      "1"
    ],
    r: 4,
    exp: "Após o `DELETE` restam Pintar (0), Limpar (1) e Lixar (0). O `UPDATE` muda Lixar para 1. Só Pintar continua com `concluida = 0`."
  },
  /* 25 */
  {
    tema: "SQLite: persistência",
    blocos: [
      { t: "p", v: "Os itens de uma lista de compras somem sempre que o aplicativo é fechado, pois ficam apenas em um `useState`. Para que permaneçam no aparelho, deve-se:" }
    ],
    op: [
      "declarar o estado com `const` em vez de `let`.",
      "gravar os itens em um banco local, como o SQLite, e carregá-los ao abrir a tela.",
      "exibir os itens em um componente de lista diferente.",
      "enviar uma notificação ao fechar o aplicativo.",
      "pedir a permissão de localização."
    ],
    r: 1,
    exp: "O estado vive na memória enquanto o componente existe. Para sobreviver ao fechamento, os dados precisam ser persistidos e depois relidos."
  },
  /* 26 */
  {
    tema: "SQLite: parâmetros na consulta",
    blocos: [
      { t: "p", v: "O título digitado pelo usuário precisa ser gravado na tabela `notas` com o `expo-sqlite`. A forma mais segura é:" }
    ],
    op: [
      "juntar o texto digitado diretamente na string do comando SQL.",
      "gravar o texto como nome de uma nova tabela.",
      "executar um `DROP TABLE` antes de cada gravação.",
      "usar `db.runAsync(\"INSERT INTO notas (titulo) VALUES (?)\", [titulo])`.",
      "usar `db.getAllAsync(\"SELECT * FROM notas\")`."
    ],
    r: 3,
    exp: "O marcador `?` passa o valor como parâmetro, separado do comando. Isso evita falhas com aspas e injeção de SQL."
  },
  /* 27 */
  {
    tema: "SQLite: afirmações",
    blocos: [
      { t: "p", v: "Sobre o armazenamento local em aplicativos móveis, avalie as afirmações a seguir:" },
      { t: "ul", v: [
        "I. Um banco SQLite local permite consultar dados mesmo sem conexão com a internet.",
        "II. Todo registro gravado no banco local passa a aparecer automaticamente nos aparelhos dos demais usuários.",
        "III. O comando `CREATE TABLE IF NOT EXISTS` evita erro quando a tabela já foi criada em uma execução anterior."
      ]},
      { t: "p", v: "É correto o que se afirma em:" }
    ],
    op: [
      "I, apenas",
      "I e II, apenas",
      "II e III, apenas",
      "I, II e III",
      "I e III, apenas"
    ],
    r: 4,
    exp: "I e III estão corretas. A II é falsa: o banco local fica no aparelho, e compartilhar dados exige sincronização com um servidor."
  },

  /* ===================== Ciclo de vida e useEffect ===================== */
  /* 28 */
  {
    tema: "useEffect: limpeza de recursos",
    blocos: [
      { t: "p", v: "Um componente inicia um temporizador ao ser montado:" },
      { t: "code", v: `useEffect(() => {
  const id = setInterval(atualizarPainel, 5000);
  // linha que falta
}, []);` },
      { t: "p", v: "Para que o temporizador pare quando o componente for desmontado, a linha que falta é:" }
    ],
    op: [
      "`return () => clearInterval(id);`",
      "`clearInterval(id);`",
      "`return id;`",
      "`return () => setInterval(atualizarPainel, 0);`",
      "`atualizarPainel(null);`"
    ],
    r: 0,
    exp: "A função devolvida pelo efeito é a limpeza, executada na desmontagem. Chamar `clearInterval` direto no corpo cancelaria o temporizador logo após criá-lo."
  },
  /* 29 */
  {
    tema: "useEffect: dependências (saída de código)",
    blocos: [
      { t: "p", v: "Considere o efeito abaixo, em um componente cujo estado `filtro` começa com `\"todos\"`:" },
      { t: "code", v: `useEffect(() => {
  console.log("buscar", filtro);
}, [filtro]);` },
      { t: "p", v: "Após a montagem, o usuário muda o filtro para `\"abertos\"` e depois o componente é renderizado novamente sem que o filtro mude. Quantas vezes a mensagem aparece, fora do modo de verificação estrita?" }
    ],
    op: [
      "Uma",
      "Nenhuma",
      "Duas",
      "Três",
      "Indefinidamente"
    ],
    r: 2,
    exp: "O efeito roda na montagem e quando `filtro` muda. A renderização sem mudança na dependência não o executa de novo: são duas mensagens."
  },
  /* 30 */
  {
    tema: "useEffect: encerrar acompanhamento",
    blocos: [
      { t: "p", v: "Em um aplicativo de corrida, a função `iniciar` guarda em `inscricao` o objeto devolvido por `await Location.watchPositionAsync(...)`. Quando o usuário toca em “Parar”, o acompanhamento é encerrado com:" }
    ],
    op: [
      "`inscricao = Location.Accuracy.Low;`",
      "`setCoordenadas(null);`",
      "`await Location.requestForegroundPermissionsAsync();`",
      "`inscricao.remove();`",
      "`await Location.getCurrentPositionAsync();`"
    ],
    r: 3,
    exp: "`watchPositionAsync` entrega uma inscrição, e `remove()` cancela as atualizações. Limpar o estado da tela não interrompe o rastreamento."
  }
];
