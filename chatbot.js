// Módulo simples em JavaScript com perguntas programadas e respostas variadas
// Focado em inclusão digital para idosos. Exporta funções para obter respostas

const responses = {
  'como acessar o site gov': [
    'Abra o navegador (Chrome, Edge ou Firefox). Na barra de endereços digite "gov.br" e pressione Enter. Se preferir, peça para alguém digitar para você e enviar o link por mensagem.',
    'Para acessar serviços do governo pelo celular: abra o navegador e entre em "gov.br". Nessa página você encontrará links para serviços como CPF, INSS e outras informações úteis.',
    'No celular, abra o navegador e escreva "gov.br" — se aparecer uma busca, escolha o resultado que começa com "https://www.gov.br".'
  ],

  'como aumentar o brilho do celular': [
    'No Android: deslize para baixo a partir do topo da tela para abrir o painel de atalhos e ajuste o controle de brilho. Você também encontra em Configurações → Tela → Brilho.',
    'No iPhone: abra a Central de Controle (deslize o dedo a partir do canto superior direito ou de baixo, dependendo do modelo) e mova o controle de brilho. Em Ajustes → Tela e Brilho você também pode ajustar.',
    'Se estiver com dificuldade, peça a alguém para mostrar uma vez — depois você consegue repetir o gesto de deslizar e arrastar o controle.'
  ],

  'como usar whatsapp': [
    'Abra o app do WhatsApp, toque no ícone de nova conversa (normalmente no canto inferior direito), escolha um contato e escreva sua mensagem. Para ligar, toque no ícone de telefone dentro da conversa.',
    'Você pode gravar áudios segurando o botão de gravar na conversa. Para vídeo-chamada, toque no ícone de câmera no canto superior.',
    'Se quiser adicionar foto de contato: abra a conversa, toque no nome do contato no topo, depois em editar e adicionar foto.'
  ],

  'como baixar app': [
    'No Android, abra a Play Store, pesquise pelo nome do app e toque em "Instalar". No iPhone, abra a App Store, busque o app e toque em "Obter".',
    'Se não estiver seguro sobre qual app escolher, procure por recomendações de amigos ou peça ajuda — verifique se o desenvolvedor é confiável e se tem boas avaliações.',
    'Ao instalar, aguarde até concluir e abra o app tocando em "Abrir" ou no novo ícone na tela.'
  ],

  'o que é wifi': [
    'Wi‑Fi é uma forma de conectar o celular à internet sem usar o plano de dados. Você precisa do nome da rede (SSID) e da senha. Em Configurações → Wi‑Fi você escolhe a rede e digita a senha.',
    'Se estiver em casa, o roteador fornece o sinal de Wi‑Fi. Procure um adesivo no roteador com o nome da rede e a senha, ou pergunte para quem instalou o serviço.'
  ],

  'como colocar foto de perfil': [
    'Geralmente, no app vá em Perfil ou em suas configurações, toque na sua foto atual ou no avatar e selecione uma foto da galeria ou tire uma nova.',
    'Se o app pedir permissão para acessar suas fotos, confirme para que ele possa escolher a imagem.'
  ],

  'como fazer chamada de vídeo': [
    'Abra a conversa com a pessoa e toque no ícone de câmera para iniciar uma chamada de vídeo. Garanta que a câmera e o microfone estejam liberados nas permissões.',
    'Se o sinal estiver fraco, a qualidade pode cair; tente conectar via Wi‑Fi para melhor estabilidade.'
  ],

  'como proteger senha': [
    'Use senhas fortes, com letras, números e símbolos. Não compartilhe sua senha por mensagem. Se possível, ative a verificação em duas etapas nos serviços importantes.',
    'Anote senhas em um local seguro (um caderno trancado) se tiver dificuldade em memorizar.'
  ],

  
  'como aumentar fonte': [
    'No Android: vá em Configurações → Tela → Tamanho da fonte (ou Acessibilidade) e aumente o tamanho. No iPhone: Ajustes → Tela e Brilho → Tamanho do Texto.',
    'Também é possível aumentar o zoom nas configurações de Acessibilidade para ver elementos maiores na tela.'
  ],
  'como conectar bluetooth': [
    'Ative o Bluetooth em Configurações. Coloque o dispositivo (alto‑falante, fone) em modo de pareamento e selecione o nome na lista de dispositivos disponíveis.',
    'Se não emparelhar, desligue e ligue o Bluetooth e tente novamente.'
  ],
  'como tirar foto': [
    'Abra o app da Câmera e toque no botão grande redondo para tirar a foto. Para selfies, mude para a câmera frontal com o ícone de câmera reversa.',
    'Segure firme o telefone ou apoie em algo para evitar fotos tremidas.'
  ],
  'como aumentar volume': [
    'Use os botões físicos de volume ao lado do celular. Também é possível ajustar em Configurações → Som e vibração.',
    'Se quiser aumentar apenas o volume de mídia (músicas, vídeos), ajuste durante a reprodução.'
  ],
  'como atualizar sistema': [
    'Em Configurações → Sistema → Atualizações, verifique se há atualizações disponíveis e siga as instruções. Mantenha o backup antes de atualizar.',
    'Atualizações ajudam a manter o aparelho seguro e com novos recursos.'
  ],
  'como enviar email': [
    'Abra o app de Email, toque em "Novo" ou no ícone de escrever, digite o destinatário, assunto e mensagem. Toque em Enviar.',
    'Se nunca configurou o email, adicione sua conta nas configurações do app de email.'
  ],
  'como pagar com pix': [
    'Abra o app do seu banco, escolha Pix, e informe o CPF/telefone/QR code do destinatário. Confirme valor e autorize com sua senha ou biometria.',
    'Peça ajuda na primeira vez para entender onde encontrar o QR code e como autorizar o pagamento.'
  ],
  'como ver saldo': [
    'Abra o app do banco e acesse a tela inicial; normalmente o saldo aparece logo no topo. Você também pode usar SMS ou caixa eletrônico.',
    'Se tiver dificuldade, peça para alguém mostrar uma vez onde o saldo aparece.'
  ],
  'como abrir anexo pdf': [
    'Toque no anexo e escolha abrir com um leitor de PDF (geralmente o próprio app mostra a visualização). Se não abrir, instale um app leitor como Adobe Acrobat Reader.',
    'Se o arquivo estiver no WhatsApp, toque e segure para salvar na galeria e depois abra com o leitor.'
  ],
  'como bloquear chamadas': [
    'No histórico de chamadas, toque no número e escolha bloquear/denunciar. Em Configurações de chamadas há opções de bloqueio e identificação de spam.',
    'Seu aparelho e operadora também têm opções para bloquear números.'
  ],
  'como localizar telefone': [
    'No Android use "Encontrar meu dispositivo" (Find My Device). No iPhone use "Buscar" (Find My). Entre com sua conta e localize o aparelho.',
    'Se estiver desligado, veja a última localização conhecida.'
  ],
  'como usar video chamada no whatsapp': [
    'Abra a conversa e toque no ícone de câmera no canto superior direito para iniciar vídeo chamda. Escolha câmera frontal ou traseira se quiser.',
    'Se preferir, use apps como Google Meet ou Zoom para chamadas em grupo.'
  ],
  'como limpar armazenamento': [
    'Apague fotos duplicadas, desinstale apps que não usa, e limpe o cache em Configurações → Armazenamento para liberar espaço.',
    'Faça backup de fotos importantes antes de apagar.'
  ],
  'como usar flash do celular': [
    'Na câmera, toque no ícone do flash e escolha ligar/auto/desligar. Para usar como lanterna, abra a Central de Controle ou procure o app Lanterna.',
    'Cuidado ao apontar para os olhos de alguém.'
  ],
  'como imprimir do celular': [
    'Verifique se sua impressora tem suporte a Wi‑Fi e está na mesma rede. No app ou no menu de impressão escolha a impressora e toque em imprimir.',
    'Algumas impressoras têm apps próprios que ajudam a enviar documentos para impressão.'
  ],
  'duvidas gerais': [
    'Se tiver dúvidas gerais, pergunte com suas palavras: "Como faço X?" — eu te respondo com passos simples e fáceis de seguir.',
    'Posso sugerir vídeos passo a passo ou guias com imagens se preferir instruções visuais.'
  ]
  ,
  'como limpar cache': [
    'No Android: vá em Configurações → Aplicativos, escolha o app e toque em Armazenamento → Limpar cache. No iPhone, geralmente é preciso apagar e reinstalar o app para limpar o cache.',
    'Limpar cache pode ajudar quando o app está lento ou com erros, mas não apaga seus dados pessoais.'
  ],
  'como compartilhar wifi': [
    'Em muitos celulares Android há opção de compartilhar a senha via QR code em Configurações → Wi‑Fi → nome da rede → compartilhar. No iPhone, a partir de outro iPhone ou iPad perto, a tela oferece opção de compartilhar a senha automaticamente.',
    'Se não houver compartilhamento automático, anote a senha e envie por mensagem para a pessoa que vai usar.'
  ],
  'como atualizar app': [
    'Abra a Play Store (Android) ou App Store (iPhone), procure por atualizações na sua lista de apps e toque em Atualizar.',
    'Mantenha seus apps atualizados para ter correções de segurança e novos recursos.'
  ],
  'como ativar dados moveis': [
    'Vá em Configurações → Rede e internet → Dados móveis e ative a chave. Em alguns aparelhos a opção aparece em Conexões → Uso de dados.',
    'Lembre-se que usar dados móveis consome o plano contratado com sua operadora.'
  ],
  'como aumentar contraste': [
    'Em Configurações → Acessibilidade ative modos de alto contraste ou ajuste de cores para melhorar a leitura.',
    'Também é possível ativar temas escuros ou ajustar brilho e tamanho de texto para melhor visibilidade.'
  ],
  'como resetar senha': [
    'Se esqueceu a senha de um serviço, procure a opção "Esqueci minha senha" na tela de login e siga os passos para recuperar via e‑mail ou SMS.',
    'Para o desbloqueio do aparelho, pode ser necessário usar o Google Find My Device (Android) ou o iCloud (iPhone) dependendo do caso.'
  ],
  'como fazer backup de fotos': [
    'Use serviços como Google Fotos ou iCloud para backup automático de fotos. Entre no app e ative o backup em Configurações → Backup e sincronização.',
    'Verifique se há espaço disponível na conta para salvar suas fotos.'
  ]
}

// Lista de perguntas sugeridas para mostrar na UI (ampliada)
export const suggestedQuestions = [
  'Como acessar o site gov?',
  'Como aumentar o brilho do celular?',
  'Como usar WhatsApp?',
  'Como baixar app?',
  'O que é WiFi?',
  'Como colocar foto de perfil?',
  'Como fazer chamada de vídeo?',
  'Como proteger senha?',
  'Como aumentar fonte?',
  'Como conectar Bluetooth?',
  'Como tirar foto?',
  'Como aumentar volume?',
  'Como atualizar o sistema?',
  'Como enviar email?',
  'Como pagar com Pix?',
  'Como ver saldo?',
  'Como abrir anexo PDF?',
  'Como bloquear chamadas?',
  'Como localizar telefone?',
  'Como imprimir do celular?',
  'Como limpar cache?',
  'Como atualizar app?',
  'Como compartilhar WiFi?',
  'Como ativar dados móveis?',
  'Como aumentar contraste?',
  'Como resetar senha?',
  'Como fazer backup de fotos?'
]

function normalize(text){
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[?!.]/g, '')
    .trim()
}

export function getResponse(text){
  const t = normalize(text)

  // checar correspondências conhecidas
  for(const key in responses){
    if(t.includes(key)){
      const arr = responses[key]
      return arr[Math.floor(Math.random()*arr.length)]
    }
  }

  // palavras-chave comum mapping
  if(t.includes('whatsapp') || t.includes('zap')){
    return responses['como usar whatsapp'][Math.floor(Math.random()*responses['como usar whatsapp'].length)]
  }
  if(t.includes('brilho') || t.includes('luminosidade')){
    return responses['como aumentar o brilho do celular'][Math.floor(Math.random()*responses['como aumentar o brilho do celular'].length)]
  }
  if(t.includes('gov') || t.includes('gov.br') || t.includes('governo')){
    return responses['como acessar o site gov'][Math.floor(Math.random()*responses['como acessar o site gov'].length)]
  }

  // fallback com sugestões úteis
  const fallback = [
    'Posso ajudar com passo a passo. Pergunte algo como: "Como acessar o site gov?" ou "Como aumentar o brilho do celular?"',
    'Desculpe, não entendi bem. Tente perguntar: "Como usar WhatsApp?" ou "Como baixar app?"',
    'Peça por instruções simples, por exemplo: "Como faço uma chamada de vídeo?"'
  ]
  return fallback[Math.floor(Math.random()*fallback.length)]
}
