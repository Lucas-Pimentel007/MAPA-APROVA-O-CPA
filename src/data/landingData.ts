export interface BenefitBlock {
  title: string;
  description: string;
}

export interface BonusItem {
  label: string;
  title: string;
  description: string;
  footer: string;
  imageKey: "bonus01" | "bonus02" | "bonus03" | "bonus04" | "bonus05" | "bonus06";
}

export interface AccessStep {
  title: string;
  description: string;
  imageKey: "iconeCompra" | "iconeEmail" | "iconeMaterial";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHAT_YOU_FIND_BLOCKS: BenefitBlock[] = [
  {
    title: "Assuntos organizados para facilitar seus estudos",
    description:
      "Estude os quatro módulos da Nova CPA em uma sequência estruturada, sem precisar procurar informações em diversos materiais espalhados.",
  },
  {
    title: "Explicações que você compreende de verdade",
    description:
      "Conceitos financeiros apresentados por meio de ilustrações, tabelas, comparativos e esquemas que facilitam a compreensão.",
  },
  {
    title: "Exemplos resolvidos na prática",
    description:
      "Veja como os conceitos são aplicados em situações financeiras, cálculos e questões relacionadas ao mercado.",
  },
  {
    title: "Questões autorais com respostas comentadas",
    description:
      "Teste seus conhecimentos durante os estudos e compreenda o raciocínio por trás das respostas.",
  },
  {
    title: "Visualize o conteúdo de uma nova maneira",
    description:
      "Utilize fichas objetivas para revisar conceitos, comparar produtos financeiros e reforçar sua memorização antes da prova.",
  },
];

export const TARGET_AUDIENCE_CARDS: string[] = [
  "Compreender os conteúdos da Nova CPA sem depender exclusivamente de apostilas extensas e explicações complicadas.",
  "Organizar uma rotina de estudos mais objetiva, com conteúdos separados por temas e módulos.",
  "Revisar produtos de investimento, conceitos financeiros, regras e situações práticas com mais facilidade.",
  "Chegar à prova com uma preparação mais estruturada e maior familiaridade com os assuntos da certificação.",
];

export const DELIVERABLE_TOPICS: string[] = [
  "Sistema Financeiro Nacional",
  "Órgãos normativos e supervisores",
  "Instituições financeiras e operadores",
  "Política monetária e política fiscal",
  "Selic, CDI, Taxa DI e inflação",
  "ANBIMA e autorregulação",
  "Risco, retorno e liquidez",
  "Produtos de renda fixa",
  "Tesouro Direto e títulos públicos",
  "CDB, RDB, LCI, LCA e LCD",
  "Debêntures, CRI e CRA",
  "FGC, FGCoop e risco de crédito",
  "Marcação a mercado",
  "Tributação dos investimentos",
  "Ações e mercado de capitais",
  "Fundos de investimento e COE",
  "Previdência privada: PGBL e VGBL",
  "Crédito, financiamento e consórcio",
  "Planejamento financeiro pessoal",
  "Perfis de investidores e suitability",
  "Ética, LGPD, sigilo bancário e PLD/FTP",
  "ESG e investimentos sustentáveis",
  "Blockchain e ativos digitais",
  "Open Finance, inteligência artificial e fintechs",
];

export const BONUS_ITEMS: BonusItem[] = [
  {
    label: "BÔNUS 01",
    title: "150 Questões Comentadas — Nova CPA",
    description:
      "Pratique seus conhecimentos com 150 questões comentadas e compreenda o raciocínio das respostas para identificar suas dificuldades durante a preparação.",
    footer: "INCLUSO NO PLANO COMPLETO",
    imageKey: "bonus01",
  },
  {
    label: "BÔNUS 02",
    title: "Manual de Fórmulas e Cálculos Financeiros",
    description:
      "Consulte fórmulas essenciais, exemplos resolvidos e cálculos financeiros de maneira prática, sem precisar decorar informações desconectadas.",
    footer: "INCLUSO NO PLANO COMPLETO",
    imageKey: "bonus02",
  },
  {
    label: "BÔNUS 03",
    title: "Guia Antipegadinhas da Nova CPA",
    description:
      "Aprenda a diferenciar conceitos semelhantes, identificar alternativas enganosas e evitar erros de interpretação durante a prova.",
    footer: "INCLUSO NO PLANO COMPLETO",
    imageKey: "bonus03",
  },
  {
    label: "BÔNUS 04",
    title: "Plano Estratégico de Estudos de 30 Dias",
    description:
      "Siga um cronograma diário para estudar as 60 fichas visuais, organizar suas revisões e manter a constância na preparação.",
    footer: "INCLUSO NO PLANO COMPLETO",
    imageKey: "bonus04",
  },
  {
    label: "BÔNUS 05",
    title: "Dicionário Descomplicado do Mercado Financeiro",
    description:
      "Consulte os principais termos, siglas e conceitos financeiros com explicações simples para facilitar sua compreensão durante os estudos.",
    footer: "INCLUSO NO PLANO COMPLETO",
    imageKey: "bonus05",
  },
  {
    label: "BÔNUS 06",
    title: "Revisão Expressa — Reta Final da Aprovação",
    description:
      "Organize suas últimas revisões com checklists, orientações de estudo, conceitos importantes e estratégias para o dia da prova.",
    footer: "INCLUSO NO PLANO COMPLETO",
    imageKey: "bonus06",
  },
];

export const BASIC_PLAN_BENEFITS: string[] = [
  "60 fichas visuais de estudo",
  "Conteúdos organizados em quatro módulos",
  "Exemplos práticos e questões autorais",
  "Material em PDF A4",
  "Acesso imediato",
];

export const COMPLETE_PLAN_BENEFITS: string[] = [
  "60 Fichas Visuais da Nova CPA",
  "Conteúdos organizados em quatro módulos",
  "Exemplos práticos e questões comentadas",
  "150 Questões Comentadas",
  "Manual de Fórmulas e Cálculos Financeiros",
  "Guia Antipegadinhas da Nova CPA",
  "Plano Estratégico de Estudos de 30 Dias",
  "Dicionário Descomplicado do Mercado Financeiro",
  "Revisão Expressa — Reta Final da Aprovação",
  "Material em PDF A4",
  "Acesso imediato",
];

export const POPUP_BENEFITS: string[] = [
  "60 Fichas Visuais da Nova CPA",
  "150 Questões Comentadas",
  "Manual de Fórmulas e Cálculos Financeiros",
  "Guia Antipegadinhas da Nova CPA",
  "Plano Estratégico de Estudos de 30 Dias",
  "Dicionário Descomplicado do Mercado Financeiro",
  "Revisão Expressa — Reta Final da Aprovação",
];

export const ACCESS_STEPS: AccessStep[] = [
  {
    title: "REALIZE SUA COMPRA",
    description:
      "Escolha o plano que deseja e finalize seu pagamento através do checkout seguro.",
    imageKey: "iconeCompra",
  },
  {
    title: "RECEBA SEU ACESSO",
    description:
      "Após a confirmação do pagamento, você receberá as instruções de acesso ao material pelo e-mail cadastrado.",
    imageKey: "iconeEmail",
  },
  {
    title: "COMECE A ESTUDAR",
    description:
      "Acesse suas fichas visuais, consulte os conteúdos pelo celular ou computador e imprima os materiais se desejar.",
    imageKey: "iconeMaterial",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "O que é o Mapa da Aprovação — Nova CPA?",
    answer:
      "É um material preparatório independente composto por 60 fichas visuais que apresentam conceitos, produtos financeiros, exemplos práticos, comparações e questões autorais para auxiliar seus estudos.",
  },
  {
    question: "O material foi desenvolvido para a Nova CPA?",
    answer:
      "Sim. O material foi organizado considerando os quatro módulos da nova certificação CPA da ANBIMA, incluindo conteúdos de estrutura financeira, investimentos, relacionamento com clientes e inovação.",
  },
  {
    question: "Como vou receber o material após a compra?",
    answer:
      "Após a confirmação do pagamento, você receberá pelo e-mail cadastrado as instruções para acessar seus materiais digitais.",
  },
  {
    question: "O material é físico ou digital?",
    answer:
      "Todo o conteúdo é digital, disponibilizado em PDF. Nenhum material físico será enviado pelos Correios.",
  },
  {
    question: "Posso estudar pelo celular?",
    answer:
      "Sim. Você pode consultar o material pelo celular, tablet ou computador, utilizando um leitor de PDF.",
  },
  {
    question: "Posso imprimir as fichas de estudo?",
    answer:
      "Sim. As fichas foram desenvolvidas em formato A4 vertical, permitindo a impressão para uso pessoal durante sua preparação.",
  },
  {
    question: "Preciso ter conhecimento prévio sobre o mercado financeiro?",
    answer:
      "Não é necessário possuir experiência profissional no mercado financeiro para utilizar o material. As explicações foram organizadas para facilitar a compreensão e a revisão dos conceitos.",
  },
  {
    question: "O material possui questões para praticar?",
    answer:
      "Sim. As fichas incluem questões autorais e respostas comentadas. No Plano Completo, você também recebe o bônus adicional de 150 questões comentadas.",
  },
  {
    question: "Qual é a diferença entre o Plano Básico e o Plano Completo?",
    answer:
      "O Plano Básico inclui as 60 fichas visuais. O Plano Completo inclui as mesmas fichas e mais seis bônus exclusivos para complementar sua preparação.",
  },
  {
    question: "Por quanto tempo terei acesso ao material?",
    answer:
      "Após receber o acesso, você poderá baixar os arquivos em PDF e mantê-los em seus dispositivos para consultas futuras.",
  },
  {
    question: "A compra é segura?",
    answer:
      "Sim. O pagamento é processado por uma plataforma de checkout seguro. O acesso é disponibilizado após a confirmação do pagamento.",
  },
  {
    question: "O material garante minha aprovação na Nova CPA?",
    answer:
      "O material foi desenvolvido para auxiliar na preparação, compreensão e revisão dos conteúdos. A aprovação depende do desempenho individual e da dedicação aos estudos. Não existe garantia de aprovação na certificação.",
  },
  {
    question: "E se eu não gostar do material?",
    answer:
      "Você poderá solicitar o reembolso dentro do prazo de garantia de 7 dias, conforme as condições informadas na oferta.",
  },
];
