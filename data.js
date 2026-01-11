const SUBJECTS = [
  {
    id: 'matematica',
    name: 'Matemática',
    icon: '📐',
    description: '10 questões selecionadas para o seu nível escolar.',
    questions: [
      { id: 1, text: 'Qual o resultado de 25% de 200?', options: ['25', '50', '75', '100'], correctAnswer: 1 },
      { id: 2, text: 'Resolva: 3x + 5 = 20. Qual o valor de x?', options: ['3', '5', '7', '15'], correctAnswer: 1 },
      { id: 3, text: 'O que é um número primo?', options: ['Número par', 'Número divisível por 2', 'Número divisível apenas por 1 e por ele mesmo', 'Número negativo'], correctAnswer: 2 },
      { id: 4, text: 'Quantos lados tem um heptágono?', options: ['5', '6', '7', '8'], correctAnswer: 2 },
      { id: 5, text: 'Qual o valor de pi (π) aproximado?', options: ['3,14', '2,15', '4,20', '3,50'], correctAnswer: 0 },
      { id: 6, text: 'O que é um triângulo isósceles?', options: ['Lados iguais', 'Dois lados iguais', 'Lados diferentes', 'Nenhum lado'], correctAnswer: 1 },
      { id: 7, text: 'Qual a raiz quadrada de 144?', options: ['10', '11', '12', '14'], correctAnswer: 2 },
      { id: 8, text: 'Como se calcula a área de um retângulo?', options: ['Lado + Lado', 'Base x Altura', 'Base / Altura', 'Lado x 4'], correctAnswer: 1 },
      { id: 9, text: 'Qual o MMC de 4 e 6?', options: ['12', '24', '10', '2'], correctAnswer: 0 },
      { id: 10, text: 'O que é uma dízima periódica?', options: ['Número inteiro', 'Número que se repete infinitamente', 'Número zero', 'Número romano'], correctAnswer: 1 },
    ]
  },
  {
    id: 'portugues',
    name: 'Português',
    icon: '📚',
    description: '10 questões selecionadas para o seu nível escolar.',
    questions: [
      { id: 1, text: 'Qual o coletivo de "peixes"?', options: ['Alcatéia', 'Cardume', 'Enxame', 'Frota'], correctAnswer: 1 },
      { id: 2, text: 'Qual a figura de linguagem em "O jardim sorriu"?', options: ['Metáfora', 'Personificação', 'Hipérbole', 'Ironia'], correctAnswer: 1 },
      { id: 3, text: 'A palavra "água" é um:', options: ['Monossílabo', 'Dissílabo', 'Trissílabo', 'Polissílabo'], correctAnswer: 1 },
      { id: 4, text: 'Qual o plural de "mão"?', options: ['Mãos', 'Mões', 'Mães', 'Mãozes'], correctAnswer: 0 },
      { id: 5, text: 'O que é um adjetivo?', options: ['Ação', 'Nome', 'Qualidade', 'Lugar'], correctAnswer: 2 },
      { id: 6, text: 'Qual frase está correta?', options: ['Fui no cinema', 'Fui ao cinema', 'Fui para cinema', 'Fui o cinema'], correctAnswer: 1 },
      { id: 7, text: 'O que é um hiato?', options: ['Encontro de vogais em sílabas diferentes', 'Encontro de consoantes', 'Sílaba tônica', 'Ponto final'], correctAnswer: 0 },
      { id: 8, text: 'Sinônimo de "alegre":', options: ['Triste', 'Contente', 'Bravo', 'Cansado'], correctAnswer: 1 },
      { id: 9, text: 'Qual o antônimo de "rápido"?', options: ['Ligeiro', 'Devagar', 'Forte', 'Alto'], correctAnswer: 1 },
      { id: 10, text: 'A palavra "futebol" é de origem:', options: ['Francesa', 'Inglesa', 'Indígena', 'Alemã'], correctAnswer: 1 },
    ]
  },
  {
    id: 'ciencias',
    name: 'Ciências',
    icon: '🔬',
    description: '10 questões selecionadas para o seu nível escolar.',
    questions: [
      { id: 1, text: 'Qual o maior órgão do corpo humano?', options: ['Coração', 'Fígado', 'Pele', 'Pulmão'], correctAnswer: 2 },
      { id: 2, text: 'O que as plantas produzem na fotossíntese?', options: ['Oxigênio e Glicose', 'Gás Carbônico', 'Nitrogênio', 'Apenas Água'], correctAnswer: 0 },
      { id: 3, text: 'Qual planeta é conhecido como o "Planeta Vermelho"?', options: ['Júpiter', 'Vênus', 'Marte', 'Saturno'], correctAnswer: 2 },
      { id: 4, text: 'Qual o estado físico do gelo?', options: ['Líquido', 'Sólido', 'Gasoso', 'Plasma'], correctAnswer: 1 },
      { id: 5, text: 'Quantos ossos tem um adulto médio?', options: ['105', '206', '300', '412'], correctAnswer: 1 },
      { id: 6, text: 'O que é a atmosfera?', options: ['Camada de terra', 'Camada de água', 'Camada de gases', 'Núcleo da Terra'], correctAnswer: 2 },
      { id: 7, text: 'O que estuda a botânica?', options: ['Animais', 'Plantas', 'Rochas', 'Estrelas'], correctAnswer: 1 },
      { id: 8, text: 'Qual a principal fonte de energia da Terra?', options: ['Vento', 'Sol', 'Petróleo', 'Carvão'], correctAnswer: 1 },
      { id: 9, text: 'O que é uma célula?', options: ['Unidade básica da vida', 'Um vírus', 'Uma bactéria grande', 'Um osso pequeno'], correctAnswer: 0 },
      { id: 10, text: 'A água ferve a quantos graus Celsius (ao nível do mar)?', options: ['50°C', '90°C', '100°C', '200°C'], correctAnswer: 2 },
    ]
  },
  {
    id: 'historia',
    name: 'História',
    icon: '🏛️',
    description: '10 questões selecionadas para o seu nível escolar.',
    questions: [
      { id: 1, text: 'Em que ano o Brasil foi "descoberto" pelos portugueses?', options: ['1492', '1500', '1822', '1889'], correctAnswer: 1 },
      { id: 2, text: 'Quem foi o primeiro presidente do Brasil?', options: ['Getúlio Vargas', 'Deodoro da Fonseca', 'Dom Pedro II', 'Tancredo Neves'], correctAnswer: 1 },
      { id: 3, text: 'Onde surgiu a Democracia?', options: ['Roma', 'Grécia (Atenas)', 'Egito', 'China'], correctAnswer: 1 },
      { id: 4, text: 'Qual foi o principal motivo da Revolução Francesa?', options: ['Religião', 'Desigualdade social e econômica', 'Futebol', 'Invasão estrangeira'], correctAnswer: 1 },
      { id: 5, text: 'Quem descobriu a América?', options: ['Pedro Álvares Cabral', 'Cristóvão Colombo', 'Marco Polo', 'Vasco da Gama'], correctAnswer: 1 },
      { id: 6, text: 'O que foi o Quilombo dos Palmares?', options: ['Uma fazenda', 'Uma resistência de escravizados', 'Um navio', 'Uma cidade portuguesa'], correctAnswer: 1 },
      { id: 7, text: 'Qual civilização construiu as pirâmides de Gizé?', options: ['Incas', 'Astecas', 'Egípcios', 'Maias'], correctAnswer: 2 },
      { id: 8, text: 'O que foi a Revolução Industrial?', options: ['Mudança na política', 'Transição para novos processos de manufatura', 'Guerra civil', 'Festa popular'], correctAnswer: 1 },
      { id: 9, text: 'Em que período viveu o Homem das Cavernas?', options: ['Idade Média', 'Pré-História', 'Idade Moderna', 'Futuro'], correctAnswer: 1 },
      { id: 10, text: 'Quem proclamou a independência do Brasil?', options: ['Dom João VI', 'Dom Pedro I', 'Tiradentes', 'Zumbi dos Palmares'], correctAnswer: 1 },
    ]
  },
  {
    id: 'geografia',
    name: 'Geografia',
    icon: '🌍',
    description: '10 questões selecionadas para o seu nível escolar.',
    questions: [
      { id: 1, text: 'Qual o maior continente do mundo?', options: ['África', 'América', 'Ásia', 'Europa'], correctAnswer: 2 },
      { id: 2, text: 'Qual a capital do Brasil?', options: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'], correctAnswer: 2 },
      { id: 3, text: 'O que é o efeito estufa?', options: ['Aumento do nível do mar', 'Aquecimento da Terra por gases', 'Plantio de árvores', 'Um tipo de vento'], correctAnswer: 1 },
      { id: 4, text: 'Em qual oceano fica o Brasil?', options: ['Pacífico', 'Índico', 'Atlântico', 'Ártico'], correctAnswer: 2 },
      { id: 5, text: 'O que estuda a demografia?', options: ['Clima', 'População', 'Rochas', 'Rios'], correctAnswer: 1 },
      { id: 6, text: 'Qual o maior país do mundo em território?', options: ['China', 'Canadá', 'Rússia', 'Brasil'], correctAnswer: 2 },
      { id: 7, text: 'O que é um bioma?', options: ['Um mapa', 'Conjunto de ecossistemas com características semelhantes', 'Um rio grande', 'Uma montanha'], correctAnswer: 1 },
      { id: 8, text: 'Qual a linha que divide a Terra em Norte e Sul?', options: ['Meridiano de Greenwich', 'Linha do Equador', 'Trópico de Câncer', 'Trópico de Capricórnio'], correctAnswer: 1 },
      { id: 9, text: 'O que é êxodo rural?', options: ['Saída da cidade para o campo', 'Saída do campo para a cidade', 'Viagem de férias', 'Mudança de país'], correctAnswer: 1 },
      { id: 10, text: 'Qual o rio mais extenso do mundo?', options: ['Nilo', 'Amazonas', 'Mississipi', 'Ganges'], correctAnswer: 1 },
    ]
  }
];
