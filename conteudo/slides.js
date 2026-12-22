// Capítulos da apostila, na ordem em que aparecem no índice.
const chapters = [
  { id: "inicio", title: "Primeiros passos", description: "Como usar a apostila e encontrar qualquer tela do EVO." },
  { id: "recepcao", title: "Recepção e atendimento", description: "Cadastro, aula experimental, suspensão, renovação e contratos recorrentes." },
  { id: "listas", title: "Listas de clientes", description: "Segmentações salvas para encontrar e contatar o grupo certo." },
  { id: "dashboard", title: "Dashboard e gráficos", description: "Os indicadores da academia: o que cada um mostra e o que fazer com ele." },
  { id: "crescer", title: "Reter e atrair clientes", description: "Ferramentas para perceber quem está sumindo, manter contato e premiar." },
  { id: "operacao", title: "Operação da academia", description: "Catraca, prescrição e impressão de treinos." },
  { id: "gestao", title: "Administração e gestão", description: "Metas, resultados comerciais, descontos e estoque." },
  { id: "financeiro", title: "Financeiro", description: "Caixa, inadimplência e resultado do mês." },
  { id: "rotina", title: "Rotina da equipe", description: "O que conferir por dia, semana, mês e trimestre." }
];

const slides = [
  {
    "title": "TREINAMENTO: PASSO A PASSO EVO",
    "section": "Boas-vindas",
    "description": "A apostila visual dos processos do Studio ECO Saúde & Fitness.",
    "images": [],
    "type": "cover"
  },

  // ───────────── Primeiros passos ─────────────
  {
    "title": "COMO USAR ESTA APOSTILA",
    "chapter": "inicio",
    "section": "Comece por aqui",
    "type": "lesson",
    "goal": "Cada lição ensina uma tarefa do EVO e pode ser consultada sozinha, na hora da dúvida.",
    "terms": [
      ["Caminho", "Os botões verdes abaixo do título mostram onde clicar no menu do EVO, na ordem."],
      ["Para que serve", "Explica quando usar a função e o que ela resolve no dia a dia."],
      ["Passo a passo", "Siga os números na ordem. As fotos mostram a tela correspondente."],
      ["Retângulo vermelho", "Nas fotos, marca o ponto exato para clicar ou observar."],
      ["Fique atento", "Cuidados que evitam erro ou retrabalho."],
      ["Ampliar", "Clique em qualquer foto para vê-la maior."]
    ],
    "tip": "Abra o Índice, no alto da tela, para ir direto a uma lição. No computador, as setas do teclado também mudam de página."
  },
  {
    "title": "ENCONTRAR QUALQUER TELA DO EVO",
    "chapter": "inicio",
    "section": "Navegação",
    "type": "lesson",
    "path": ["Menu lateral", "Pesquisar no menu"],
    "goal": "O menu do EVO tem dezenas de telas. A pesquisa evita procurar uma a uma.",
    "steps": [
      "Clique na seta **›**, no rodapé do menu lateral, para abrir o menu com os nomes.",
      "No alto do menu, digite o nome da tela em **Pesquisar no menu**. Exemplo: “crescimento”.",
      "Clique no resultado para abrir a tela.",
      "Para achar uma pessoa, use a outra busca, na barra preta do topo: nome, e-mail ou CPF."
    ],
    "warning": "Se aparecer “Você não tem permissão para acessar esta tela”, peça a liberação ao responsável. As permissões ficam em Administrativo → Permissões."
  },

  // ───────────── Recepção e atendimento ─────────────
  {
    "title": "CRIAR ACESSO AO APP EVO",
    "chapter": "recepcao",
    "section": "Cadastro",
    "type": "lesson",
    "path": ["Perfil do cliente", "Cadastro", "Dados pessoais"],
    "goal": "Libera o aplicativo para o aluno. O acesso depende de um cadastro completo e correto.",
    "steps": [
      "No perfil do cliente, abra **Cadastro → Dados pessoais**.",
      "Confirme com ele nome, sobrenome, data de nascimento, CPF, e-mail e telefone.",
      "Com os dados corretos, vá até **Área do aluno**.",
      "Clique em **Criar acesso**."
    ],
    "warning": "Sem nome, data de nascimento e e-mail preenchidos, o acesso não é ativado. Peça que o aluno soletre o e-mail.",
    "images": ["images/acesso-app/dados-pessoais.webp", "images/acesso-app/criar-acesso.webp"],
    "imageLabels": ["Conferir dados pessoais", "Criar acesso"]
  },
  {
    "title": "AULA EXPERIMENTAL • CRIAR",
    "chapter": "recepcao",
    "section": "Clientes",
    "type": "lesson",
    "path": ["Clientes", "Nova venda", "Serviços", "Aula Experimental"],
    "goal": "Registra a visita de quem ainda está conhecendo a academia. Também vale para não clientes, porque mantém o contato salvo para um retorno.",
    "steps": [
      "Abra o perfil da pessoa e clique em **Nova venda**.",
      "Selecione a aba **Serviços**.",
      "Em “Pesquise o serviço”, escolha **AULA EXPERIMENTAL** e confira a quantidade.",
      "Adicione o item e conclua a venda."
    ],
    "tip": "Registre toda visita, mesmo sem matrícula. É esse registro que alimenta o gráfico de visitantes x conversões do Dashboard.",
    "images": ["images/slide-16/pagina-29-1.jpg", "images/slide-16/pagina-30-2.jpg"],
    "imageLabels": ["Clicar em Nova venda", "Escolher o serviço"]
  },
  {
    "title": "AULA EXPERIMENTAL • AGENDAR E ACOMPANHAR",
    "chapter": "recepcao",
    "section": "Clientes",
    "type": "lesson",
    "path": ["Perfil do cliente", "Atividades", "Agendar"],
    "goal": "Coloca a aula na Grade, para o professor saber que a pessoa vem, e permite conferir se ela compareceu e se matriculou.",
    "steps": [
      "No perfil, abra **Atividades** e clique no ícone de **olho** da aula experimental.",
      "Clique em **Agendar** e escolha o horário.",
      "Confira a aula na **Grade**.",
      "Acompanhe tudo em **Gerencial → Aulas Experimentais**: agendadas, presenças e novos contratos."
    ],
    "tip": "Entre em contato logo depois da aula: a experiência ainda está fresca na memória da pessoa.",
    "images": ["images/slide-17/pagina-31-1.jpg", "images/slide-17/pagina-32-2.jpg", "images/slide-17/pagina-33-3.jpg"],
    "imageLabels": ["Abrir a atividade", "Agendar", "Painel de aulas experimentais"]
  },
  {
    "title": "SUSPENSÃO DE CONTRATO • LOCALIZAR",
    "chapter": "recepcao",
    "section": "Contratos",
    "type": "lesson",
    "path": ["Perfil do aluno", "Contratos", "Detalhes"],
    "goal": "Pausa o contrato de quem vai viajar, está doente ou precisa parar por um tempo, sem precisar cancelar.",
    "steps": [
      "No perfil do aluno, clique na aba **Contratos**.",
      "Confira se o contrato está com o status **Ativo**.",
      "Na coluna Ações, clique no ícone de **olho** para abrir os detalhes."
    ],
    "tip": "Oferecer a suspensão é uma boa alternativa quando o aluno pede cancelamento por motivo passageiro.",
    "images": ["images/slide-03/pagina-3-1.png", "images/slide-03/pagina-4-2.png"],
    "imageLabels": ["Abrir Contratos", "Abrir detalhes"]
  },
  {
    "title": "SUSPENSÃO DE CONTRATO • CONFIRMAR",
    "chapter": "recepcao",
    "section": "Contratos",
    "type": "lesson",
    "path": ["Detalhes do contrato", "Suspensões", "Suspender"],
    "steps": [
      "Na aba **Suspensões**, veja quantos dias e vezes o contrato ainda permite.",
      "Clique em **Suspender**.",
      "Escolha **Determinado**, com data de volta, ou **Indeterminado**.",
      "Informe o motivo e o período. Havendo atestado, marque **Suspensão por afastamento médico**.",
      "Confira o total de dias e clique em **Confirmar**."
    ],
    "warning": "“Consumir dias da suspensão” desconta do limite de dias do contrato. Confira essa opção antes de confirmar.",
    "images": ["images/slide-04/pagina-5-1.png", "images/slide-04/pagina-6-2.png"],
    "imageLabels": ["Clicar em Suspender", "Preencher e confirmar"]
  },
  {
    "title": "RENOVAÇÃO ANTECIPADA",
    "chapter": "recepcao",
    "section": "Contratos",
    "type": "lesson",
    "path": ["Contratos", "Detalhes", "Mais opções", "Renovar antecipadamente"],
    "goal": "Para o aluno que quer pagar antes do vencimento. O novo contrato fica em fila e só começa quando o atual vencer.",
    "steps": [
      "No perfil, abra **Contratos** e clique no ícone de **olho**.",
      "Confirme que o plano é **mensal**.",
      "Clique em **Mais opções**, no canto direito.",
      "Escolha **Renovar antecipadamente** e conclua."
    ],
    "tip": "Avise o aluno que o novo período só começa a contar no fim do contrato atual.",
    "images": ["images/slide-29/pagina-46-1.jpg", "images/slide-29/pagina-47-2.jpg"],
    "imageLabels": ["Abrir o contrato", "Renovar antecipadamente"]
  },
  {
    "title": "CONTRATOS VENCENDO NESTE MÊS",
    "chapter": "recepcao",
    "section": "Renovação e Rematrícula",
    "type": "lesson",
    "path": ["Gerencial", "Renovação e Rematrícula", "Vencendo este mês"],
    "goal": "É a lista de trabalho da renovação: mostra quem vence no mês, o valor e se já renovou.",
    "steps": [
      "Abra o modelo **Vencendo este mês**.",
      "Veja os totais do topo: a renovar e já renovados.",
      "Na coluna **Status**, procure os **Não renovados**.",
      "Fale primeiro com quem vence antes.",
      "Para ver só os pendentes, use o modelo **Não renovados no mês**."
    ],
    "terms": [
      ["Renovado automático", "O sistema renovou sozinho."],
      ["Renovado manual", "A equipe fez a renovação."],
      ["Não renovado", "Precisa de contato."]
    ],
    "images": ["images/slide-13/vencendo-este-mes.webp"],
    "imageLabels": ["Lista do mês"]
  },
  {
    "title": "CONTRATOS RECORRENTES • INICIAR DESCONTO",
    "chapter": "recepcao",
    "section": "Contratos",
    "type": "lesson",
    "path": ["Contrato do aluno", "Renovação automática", "Novo desconto"],
    "goal": "Mantém o valor combinado com o aluno nas cobranças automáticas. O desconto precisa ser cadastrado dentro do próprio contrato.",
    "steps": [
      "No perfil do aluno, abra o **contrato recorrente**.",
      "Clique na aba **Renovação automática**.",
      "Confira o valor da mensalidade e o dia da cobrança.",
      "Clique em **Novo desconto**."
    ],
    "warning": "Cadastre o desconto sempre nesta aba, dentro do contrato recorrente, para ele valer nas próximas cobranças.",
    "images": ["images/contratos-recorrentes/01-contrato.png", "images/contratos-recorrentes/02-renovacao-automatica.png"],
    "imageLabels": ["Abrir contrato", "Renovação automática"]
  },
  {
    "title": "CONTRATOS RECORRENTES • CADASTRAR E FINALIZAR",
    "chapter": "recepcao",
    "section": "Contratos",
    "type": "lesson",
    "path": ["Renovação automática", "Novo desconto", "Salvar"],
    "steps": [
      "Selecione sempre **Valor (R$)** e informe o valor do desconto.",
      "Escreva o **motivo** e escolha o tipo **Indeterminado**.",
      "Em **Mês inicial**, coloque o próximo mês. Em outubro, por exemplo, comece em novembro.",
      "Clique em **Salvar**.",
      "Quando o desconto não valer mais, deslize o Histórico de descontos para a direita e clique em **Finalizar**."
    ],
    "tip": "O valor é aplicado automaticamente às próximas cobranças, inclusive ao saldo devedor.",
    "images": ["images/contratos-recorrentes/03-novo-desconto.png", "images/contratos-recorrentes/04-finalizar.png"],
    "imageLabels": ["Cadastrar desconto", "Finalizar desconto"],
    "imageRow": true
  },

  // ───────────── Listas de clientes ─────────────
  {
    "title": "SEGMENTAÇÃO: CRIAR SUAS LISTAS",
    "chapter": "listas",
    "section": "CRM 2.0",
    "type": "lesson",
    "path": ["CRM 2.0", "Segmentação", "+ Filtro", "Salvar segmentação"],
    "goal": "Separa os clientes por característica e salva a lista, que fica pronta para consultar ou enviar mensagem. As próximas lições usam listas já salvas.",
    "steps": [
      "Abra **CRM 2.0 → Segmentação**.",
      "Clique em **+ Filtro** e escolha as condições, como status ou vencimento.",
      "Confira a quantidade de resultados.",
      "Clique em **Salvar segmentação** e dê um nome claro.",
      "Use a **estrela** para deixar a lista em Favoritos, no topo."
    ],
    "tip": "Para falar com o grupo, marque os clientes na lista e clique em Enviar mensagem, no fim da página. É preciso ter a permissão de comunicação em massa.",
    "images": ["images/slide-06/pagina-8-1.png"],
    "imageLabels": ["Exemplo de lista salva"]
  },
  {
    "title": "LISTA DE ATIVOS",
    "chapter": "listas",
    "section": "CRM 2.0",
    "type": "lesson",
    "path": ["CRM 2.0", "Segmentação", "Clientes ativos"],
    "goal": "Mostra quem tem contrato ativo hoje. É a base para avisos gerais e para conferir o total de alunos.",
    "steps": [
      "Abra **CRM 2.0 → Segmentação**.",
      "Clique em **Clientes ativos**. O número ao lado é o total.",
      "Use **+ Filtro** para refinar, por exemplo, por contrato.",
      "Clique no nome para abrir o perfil do aluno."
    ],
    "tip": "O total daqui pode ser diferente do Dashboard. Lá, o número de ativos não conta VIP nem suspensos.",
    "images": ["images/slide-10/pagina-12-1.jpg"],
    "imageLabels": ["Clientes ativos"]
  },
  {
    "title": "LISTA DE INATIVOS (MORTO)",
    "chapter": "listas",
    "section": "CRM 2.0",
    "type": "lesson",
    "path": ["CRM 2.0", "Segmentação", "Salvos", "Inativos"],
    "goal": "Reúne ex-alunos. Eles já conhecem a academia, por isso são bons contatos para campanhas de retorno.",
    "steps": [
      "Abra **CRM 2.0 → Segmentação**.",
      "Em **Salvos**, clique em **Inativos**.",
      "Confira a listagem e abra o perfil de quem deseja contatar.",
      "Antes de ligar, veja o histórico para saber por que a pessoa saiu."
    ],
    "tip": "Comece pelos que saíram há pouco tempo.",
    "images": ["images/slide-08/pagina-10-1.png"],
    "imageLabels": ["Filtro Inativos"]
  },
  {
    "title": "LISTA DE SUSPENSÕES",
    "chapter": "listas",
    "section": "CRM 2.0",
    "type": "lesson",
    "path": ["CRM 2.0", "Segmentação", "Salvos", "Suspenso"],
    "goal": "Exibe todos os alunos com contrato suspenso, para a equipe acompanhar a volta de cada um.",
    "steps": [
      "Abra **CRM 2.0 → Segmentação**.",
      "Em **Salvos**, clique em **Suspenso**.",
      "Abra o perfil para conferir o período e o motivo da suspensão."
    ],
    "tip": "Mande uma mensagem perto da data de retorno. Suspensões sem data de volta merecem contato regular.",
    "images": ["images/slide-06/pagina-8-1.png"],
    "imageLabels": ["Filtro Suspenso"]
  },
  {
    "title": "LISTA DE VENCIMENTO DO CONTRATO",
    "chapter": "listas",
    "section": "CRM 2.0",
    "type": "lesson",
    "path": ["CRM 2.0", "Segmentação", "Vencimento contrato"],
    "goal": "Localiza contratos próximos do vencimento, para falar com o aluno antes que o acesso termine.",
    "steps": [
      "Abra **CRM 2.0 → Segmentação**.",
      "Clique em **Vencimento contrato**, em Favoritos ou em Salvos.",
      "Confira o filtro de período, como **Este mês**.",
      "Veja a data na coluna de vencimento e contate os mais próximos."
    ],
    "tip": "Use esta lista para contatar os alunos. Para acompanhar valores e status, use Gerencial → Renovação e Rematrícula.",
    "images": ["images/slide-12/pagina-14-1.jpg"],
    "imageLabels": ["Filtro Vencimento contrato"]
  },
  {
    "title": "ALUNOS COM PERSONAL TRAINER",
    "chapter": "listas",
    "section": "CRM 2.0",
    "type": "lesson",
    "path": ["CRM 2.0", "Segmentação", "Salvos", "Personal trainer"],
    "goal": "Consulta os alunos que têm acompanhamento de personal.",
    "steps": [
      "Abra **CRM 2.0 → Segmentação**.",
      "Em **Salvos**, clique em **Personal trainer**.",
      "Confira o contrato de cada aluno na listagem."
    ],
    "images": ["images/slide-14/pagina-16-1.jpg"],
    "imageLabels": ["Filtro Personal trainer"]
  },

  // ───────────── Dashboard e gráficos ─────────────
  {
    "title": "DASHBOARD • CLIENTES",
    "chapter": "dashboard",
    "section": "Dashboard",
    "type": "lesson",
    "path": ["Dashboard", "Clientes"],
    "goal": "É o retrato da base de alunos em uma tela só: quantos são, quantos devem e quantos estão saindo.",
    "steps": [
      "Clique em **Dashboard** no menu lateral.",
      "Fique na aba **Clientes** e escolha a data, no canto direito.",
      "Passe o mouse no **?** de cada cartão para ver o cálculo.",
      "Clique em **Detalhes** para abrir e baixar a lista de nomes."
    ],
    "terms": [
      ["Setas e cores", "Comparam com o período anterior, não com a meta. Verde é melhora; vermelho é piora."]
    ],
    "tip": "Comece o dia por Inadimplentes → Detalhes. A lista já sai pronta para a cobrança.",
    "images": ["images/dashboard/clientes.webp"],
    "imageLabels": ["Dashboard, aba Clientes"]
  },
  {
    "title": "O QUE SIGNIFICA CADA NÚMERO DE CLIENTES",
    "chapter": "dashboard",
    "section": "Dashboard · Clientes",
    "type": "lesson",
    "terms": [
      ["Ativos", "Têm contrato ativo. Não conta VIP, suspensos nem trancados."],
      ["Adimplentes", "Ativos sem nenhuma pendência financeira."],
      ["Inadimplentes", "Ativos com saldo devedor ou boleto vencido."],
      ["Agregadores", "Ativos que vêm por parceiros, como Wellhub e TotalPass."],
      ["Suspensos", "Contratos pausados, com ou sem data de volta."],
      ["VIP e Personal", "Ativos com contrato VIP ou da categoria personal."],
      ["Evasão (churn)", "Cancelados mais não renovados, divididos pelos ativos do fim do período anterior. Quanto menor, melhor."],
      ["Tempo médio de vida", "Por quantos meses, em média, se espera que um cliente fique. Quanto maior, melhor."]
    ],
    "tip": "Exemplo de evasão: se o mês anterior terminou com 300 ativos e 30 saíram, a evasão é de 30 ÷ 300 = 10%."
  },
  {
    "title": "GRÁFICOS DE ACESSOS E RENOVAÇÕES",
    "chapter": "dashboard",
    "section": "Dashboard · Clientes",
    "type": "lesson",
    "path": ["Dashboard", "Clientes", "Role até o fim da página"],
    "goal": "Mostram o movimento do dia e se as renovações estão acompanhando os vencimentos.",
    "terms": [
      ["Acessos do dia", "O eixo de baixo é a hora. Compare o total de clientes de hoje com a média de acessos."],
      ["Renovações", "Verde é o que vence no mês; roxo é o que já renovou. A distância entre as barras é quem ainda falta."],
      ["Contratos cancelados", "O círculo divide os cancelamentos por motivo."]
    ],
    "tip": "Os próximos meses só têm a barra verde. Use isso para saber quantos contratos vão exigir contato.",
    "warning": "Registre o motivo certo em cada cancelamento. Se tudo entrar como “Outros”, o gráfico não ensina nada.",
    "images": ["images/dashboard/renovacoes.webp", "images/dashboard/acessos.webp"],
    "imageLabels": ["Renovações por mês", "Acessos por hora"]
  },
  {
    "title": "DASHBOARD • VENDAS",
    "chapter": "dashboard",
    "section": "Dashboard",
    "type": "lesson",
    "path": ["Dashboard", "Vendas"],
    "goal": "Mostra quanto a academia vendeu, por qual canal e a que valor médio.",
    "steps": [
      "No Dashboard, clique na aba **Vendas** e escolha a data.",
      "Ligue **Apenas vendas recebidas** para contar só o que já foi pago.",
      "Role a página até os gráficos e alterne entre **Dia** e **Mês**."
    ],
    "terms": [
      ["Contratos vendidos", "Total de planos vendidos."],
      ["Mensalidade média", "Valor dos contratos dividido pelos meses de vigência."],
      ["Tempo médio de contrato", "Duração média dos planos vendidos, em meses."],
      ["Manual, recorrente e online", "Venda feita na recepção, gerada pelo sistema ou feita pelo próprio cliente."]
    ],
    "images": ["images/dashboard/vendas.webp"],
    "imageLabels": ["Dashboard, aba Vendas"]
  },
  {
    "title": "GRÁFICOS DE VENDAS E CONVERSÕES",
    "chapter": "dashboard",
    "section": "Dashboard · Vendas",
    "type": "lesson",
    "path": ["Dashboard", "Vendas", "Role até o fim da página"],
    "goal": "Respondem a duas perguntas: estamos vendendo mais ou menos? Quem visita está virando aluno?",
    "terms": [
      ["Total de vendas", "Contratos, serviços e produtos. Não entram renovações de contratos recorrentes nem de mensais com renovação automática."],
      ["Visitantes x conversões", "Verde é quem visitou; laranja é quem comprou. Barras parecidas indicam bom atendimento comercial."]
    ],
    "tip": "Poucos visitantes pedem divulgação. Muitos visitantes e poucas conversões pedem revisão do atendimento e do retorno.",
    "warning": "O mês atual ainda está em andamento. Não o compare com um mês fechado.",
    "images": ["images/dashboard/total-vendas.webp", "images/dashboard/conversoes.webp"],
    "imageLabels": ["Total de vendas", "Visitantes x conversões"]
  },
  {
    "title": "DASHBOARD • FINANCEIRO",
    "chapter": "dashboard",
    "section": "Dashboard",
    "type": "lesson",
    "path": ["Dashboard", "Financeiro"],
    "goal": "Compara o que entrou com o que saiu e mostra se cada aluno paga o próprio custo.",
    "terms": [
      ["Inadimplência", "Soma dos saldos devedores e boletos vencidos."],
      ["Contas a pagar vencidas", "Total das contas da academia que passaram do vencimento."],
      ["Custo por cliente", "Pagamentos do mês divididos pelos clientes ativos. Usa o último mês fechado."],
      ["Ticket médio", "Recebimentos de vendas do mês anterior divididos pelos clientes ativos."],
      ["Recebimentos e gastos", "Entradas e saídas dia a dia, conforme os lançamentos."]
    ],
    "tip": "Compare ticket médio com custo por cliente. Se o custo for maior, cada aluno está custando mais do que paga.",
    "warning": "Os números dependem dos lançamentos em Contas a Pagar e a Receber.",
    "images": ["images/dashboard/financeiro.webp"],
    "imageLabels": ["Dashboard, aba Financeiro"]
  },
  {
    "title": "MAPA DE HORÁRIOS DE PICO",
    "chapter": "dashboard",
    "section": "Gerencial",
    "type": "lesson",
    "path": ["Gerencial", "Controle de Entradas", "Dashboard"],
    "goal": "Mostra os horários mais cheios de cada dia da semana. Ajuda a montar a escala e a escolher a hora da limpeza e da manutenção.",
    "steps": [
      "Abra **Gerencial → Controle de Entradas**.",
      "Escolha o **período**. Um mês inteiro mostra melhor o padrão do que uma semana.",
      "Em **Fluxo de entradas**, leia os dias na vertical e as horas na horizontal.",
      "Passe o mouse em um quadrado para ver o número de entradas."
    ],
    "terms": [
      ["Quadrado escuro", "Horário cheio: reforce a equipe."],
      ["Quadrado claro", "Horário vazio: bom para aula nova, limpeza ou promoção."]
    ],
    "images": ["images/dashboard/horarios.webp"],
    "imageLabels": ["Fluxo de entradas"]
  },

  // ───────────── Reter e atrair clientes ─────────────
  {
    "title": "CRESCIMENTO: QUEM ENTRA E QUEM SAI",
    "chapter": "crescer",
    "section": "Gerencial",
    "type": "lesson",
    "path": ["Gerencial", "Crescimento"],
    "goal": "Conta, mês a mês, quantos clientes entraram e saíram, e mostra se a academia está crescendo de verdade.",
    "steps": [
      "Abra a tela e escolha o **período**. Só aparecem meses já fechados.",
      "Clique em **Aplicar** para atualizar.",
      "Compare **Total de entradas** com **Total de saídas**.",
      "Clique em um número da tabela para ver os nomes."
    ],
    "terms": [
      ["Novos", "Compraram contrato pela primeira vez."],
      ["Retornos", "Perderam o prazo de renovação e voltaram a comprar."],
      ["Desistências", "Não renovaram dentro do prazo."]
    ],
    "tip": "Clique nas desistências do último mês e use a lista para uma campanha de retorno.",
    "images": ["images/gestao/crescimento.webp"],
    "imageLabels": ["Tela Crescimento"]
  },
  {
    "title": "RISCO DE ABANDONO",
    "chapter": "crescer",
    "section": "Gerencial",
    "type": "lesson",
    "path": ["Gerencial", "Risco de abandono"],
    "goal": "Lista alunos que estão vindo pouco, para a equipe agir antes do cancelamento.",
    "steps": [
      "Abra **Gerencial → Risco de abandono**.",
      "Olhe a **última presença** e a **quantidade de dias ausente**.",
      "Clique em **Exportar** para gerar a planilha e dividir os contatos entre os consultores.",
      "Fale com o aluno: pergunte como ele está antes de oferecer algo."
    ],
    "warning": "Guie-se pelos dias de ausência, não pela nota. A tela não explica a escala, e alunos sumidos há meses aparecem com nota 0.",
    "tip": "A frequência mínima esperada é definida em Configurações → Avançado → Outros.",
    "images": ["images/gestao/risco-de-abandono.webp"],
    "imageLabels": ["Alunos em risco"]
  },
  {
    "title": "AUTOMAÇÃO DE MENSAGENS",
    "chapter": "crescer",
    "section": "CRM 2.0",
    "type": "lesson",
    "path": ["CRM 2.0", "Automação", "Nova automação"],
    "goal": "Envia mensagens sozinha quando algo acontece com o cliente, como um aniversário ou um plano perto de vencer.",
    "steps": [
      "Antes, deixe prontos o **segmento** (quem recebe) e o **template** (o texto).",
      "Clique em **Nova automação** e dê um nome.",
      "Escolha a **regra de disparo** e o **segmento**.",
      "Configure a ação: e-mail, SMS, ligação ou outro canal disponível.",
      "Clique em **Salvar** para revisar depois, ou em **Salvar e ativar** para começar."
    ],
    "warning": "Uma automação ativa envia mensagens reais. Os envios saem em lotes às 5h, 13h e 21h. WhatsApp exige a integração com o ChatFusion ativa, e SMS exige pacote contratado.",
    "images": ["images/relacionamento/automacao.webp"],
    "imageLabels": ["Tela Automação"]
  },
  {
    "title": "QUAIS AUTOMAÇÕES CRIAR PRIMEIRO",
    "chapter": "crescer",
    "section": "CRM 2.0 · Automação",
    "type": "lesson",
    "goal": "Sugestões de regras que cobrem a jornada do aluno, da visita à renovação.",
    "terms": [
      ["Aula experimental realizada", "Depois da aula: agradeça e convide para a matrícula."],
      ["Matrícula", "No dia ou depois: dê as boas-vindas e explique o aplicativo."],
      ["Sem presença", "Após alguns dias sem vir: pergunte se está tudo bem e convide a voltar."],
      ["Vencimento do plano", "Antes do fim: lembre da data e ofereça a renovação."],
      ["Cobrança recusada", "Depois da falha: avise e oriente a atualizar o pagamento."],
      ["Aniversário do cliente", "No dia: envie uma mensagem simples de parabéns."]
    ],
    "tip": "Comece com uma ou duas regras, confira o Histórico e só depois ative as outras.",
    "warning": "Mensagens financeiras vão para o responsável financeiro do cliente. Sem contato válido, podem não ser enviadas."
  },
  {
    "title": "CLUBE DE RECOMPENSAS",
    "chapter": "crescer",
    "section": "CRM 2.0",
    "type": "lesson",
    "path": ["CRM 2.0", "Clube de recompensas"],
    "goal": "Dá pontos, chamados FitCoins, quando o aluno faz algo que ajuda a academia. Os pontos são trocados por prêmios.",
    "steps": [
      "Defina os prêmios e quantos pontos cada um vai custar.",
      "Cadastre-os na aba **Recompensas**.",
      "Em **Regras de pontuação**, clique na regra e informe os pontos.",
      "Ligue a **chave** da regra para ela começar a valer.",
      "Acompanhe ganhos e trocas em **Movimentações**."
    ],
    "tip": "Premie o que você quer ver mais: presença na semana, renovação antecipada ou compra de produtos.",
    "warning": "A função está em fase Beta. Faça as contas do custo dos prêmios antes de divulgar.",
    "images": ["images/relacionamento/clube-de-recompensas.webp"],
    "imageLabels": ["Regras de pontuação"]
  },
  {
    "title": "MAPA DE ONDE MORAM OS CLIENTES",
    "chapter": "crescer",
    "section": "Gerencial",
    "type": "lesson",
    "path": ["Gerencial", "Geolocalização"],
    "goal": "Mostra as regiões com mais alunos. Ajuda a decidir onde panfletar, anunciar e buscar parcerias.",
    "steps": [
      "Marque **Ativos**, **Inativos** ou os dois.",
      "Clique em **Pesquisar**.",
      "Aproxime o mapa: o círculo com número se divide em grupos menores.",
      "Compare o mapa dos ativos com o dos inativos."
    ],
    "warning": "O mapa usa o endereço do cadastro. Sem endereço, o cliente não aparece corretamente, então preencha esse campo na matrícula.",
    "images": ["images/gestao/geolocalizacao.webp"],
    "imageLabels": ["Mapa de clientes"]
  },

  // ───────────── Operação da academia ─────────────
  {
    "title": "DASHBOARD DA CATRACA",
    "chapter": "operacao",
    "section": "Gerencial",
    "type": "lesson",
    "path": ["Gerencial", "Controle de Entradas"],
    "goal": "Consulta quem entrou, quem saiu, quem foi bloqueado e com que frequência cada cliente vem.",
    "steps": [
      "Escolha o **período** e o tipo de pessoa em “Entrou como”.",
      "Veja o resumo: **Entradas**, **Entradas manuais** e **Bloqueados**.",
      "Para achar uma pessoa ou um horário, abra **Entradas e saídas**.",
      "Para ver quantas vezes o aluno veio, abra **Frequência**."
    ],
    "terms": [
      ["Bloqueados", "Tentativas de entrada negadas. Confira o perfil do aluno para entender o motivo."],
      ["Entradas manuais", "Liberadas pela equipe. Muitas podem indicar problema na catraca ou no cadastro."]
    ],
    "images": ["images/slide-19/pagina-35-1.jpg"],
    "imageLabels": ["Controle de entradas"]
  },
  {
    "title": "PRESCRIÇÃO DE TREINOS",
    "chapter": "operacao",
    "section": "Treinos",
    "type": "lesson",
    "path": ["Treinos", "Prescrição de Treinos"],
    "goal": "Monta e acompanha o treino de cada aluno.",
    "steps": [
      "Abra a tela e pesquise o **aluno** por nome, ID ou e-mail.",
      "Em **Planejamento de treino**, informe o nome do treino.",
      "Indique a **frequência semanal** e o **total de semanas**.",
      "Confira a data de início e o vencimento previsto.",
      "Anote **restrições e dores crônicas** antes de montar os exercícios."
    ],
    "tip": "Use o filtro de vencimento de treinos para saber quem precisa de um treino novo.",
    "images": ["images/slide-33/pagina-51-1.jpg"],
    "imageLabels": ["Planejamento de treino"]
  },
  {
    "title": "IMPRESSÃO DE TREINOS • FORMATO",
    "chapter": "operacao",
    "section": "Treinos",
    "type": "lesson",
    "path": ["Configurações", "Autoatendimento", "Impressão de treino"],
    "goal": "Ajusta o treino impresso à largura do papel da impressora.",
    "steps": [
      "Vá até a seção **Layout da impressão**.",
      "Em **Layout para impressão**, escolha o modelo da largura do seu papel. A foto mostra o Layout 4 (7,6 cm).",
      "Confira a prévia, se disponível.",
      "Salve ou confirme a alteração, se solicitado.",
      "Faça uma **impressão de teste** e verifique informações, linhas e grades."
    ],
    "warning": "Mude só o layout. As outras caixas desta tela alteram o funcionamento do totem.",
    "images": ["images/impressao-de-treinos/formato.webp"],
    "imageLabels": ["Layout da impressão"]
  },

  // ───────────── Administração e gestão ─────────────
  {
    "title": "METAS DA ACADEMIA",
    "chapter": "gestao",
    "section": "Administrativo",
    "type": "lesson",
    "path": ["Administrativo", "Metas", "Empresa"],
    "goal": "Define onde a academia quer chegar. Sem metas, o Dashboard mostra “Meta: 0” e os gráficos ficam sem referência.",
    "steps": [
      "Abra **Metas** e, na primeira vez, clique em **Começar**.",
      "Escolha o item em uma das categorias: clientes, vendas ou financeiro.",
      "Clique no **lápis**, preencha os meses e depois em **Salvar**.",
      "Repita para os outros itens.",
      "Acompanhe o resultado no **Dashboard**."
    ],
    "tip": "Comece por três metas: clientes ativos, contratos vendidos e total de vendas. No ano seguinte, use Replicar para copiar as metas.",
    "warning": "É preciso ter as permissões “Metas - acessar” e “Metas - editar”.",
    "images": ["images/gestao/metas.webp"],
    "imageLabels": ["Tela Metas"]
  },
  {
    "title": "GESTOR: VENDA, RENOVAÇÃO E VISITA",
    "chapter": "gestao",
    "section": "Gerencial",
    "type": "lesson",
    "path": ["Gerencial", "Gestor"],
    "goal": "Reúne em uma página vendas, visitas, renovações, cancelamentos e fluxo de caixa. É uma boa tela para a reunião da equipe.",
    "steps": [
      "Escolha **Mês**, **Semana** ou **Dia** e a data.",
      "Em **Vendas**, veja a evolução dos últimos meses.",
      "Em **Visitas x Conversões**, veja quantos visitantes compraram.",
      "Em **Contratos mais vendidos**, identifique os planos preferidos.",
      "Em **Renovações**, confira a vencer, renovadas e atrasadas."
    ],
    "tip": "Clique no ? de cada quadro para entender o cálculo.",
    "images": ["images/slide-21/pagina-37-1.jpg"],
    "imageLabels": ["Resultados do Gestor"]
  },
  {
    "title": "VENDAS E DESCONTOS",
    "chapter": "gestao",
    "section": "Gerencial",
    "type": "lesson",
    "path": ["Gerencial", "Coord. de Vendas ou Desconto/Créditos"],
    "goal": "Mostra o resultado das vendas da recepção e quanto está sendo dado de desconto.",
    "steps": [
      "Em **Coord. de Vendas**, confira faturamento, número de contratos e renovações.",
      "Em **Desconto/Créditos**, abra a aba **Descontos** e escolha o período.",
      "Compare **valor original**, **valor do desconto** e **valor final** de cada cliente.",
      "Veja quem solicitou e quem aprovou."
    ],
    "tip": "Revise os descontos do mês e finalize, no contrato, os que não valem mais.",
    "images": ["images/slide-25/pagina-41-1.jpg", "images/slide-25/pagina-42-2.jpg"],
    "imageLabels": ["Coord. de Vendas", "Desconto/Créditos"]
  },
  {
    "title": "ESTOQUE • CADASTRAR PRODUTO",
    "chapter": "gestao",
    "section": "Administrativo",
    "type": "lesson",
    "path": ["Administrativo", "Produtos", "Dados"],
    "goal": "Deixa o produto disponível para a venda na recepção, com preço e quantidade corretos.",
    "steps": [
      "Selecione o produto na lista ou clique em **Novo**.",
      "Preencha a descrição e o **preço de venda**.",
      "Informe a **quantidade mínima**, que serve de alerta para repor.",
      "Se for para vender, marque **Produto para venda**.",
      "Clique em **Salvar**."
    ],
    "warning": "Procure o item na lista antes de clicar em Novo, para não cadastrar em duplicidade.",
    "images": ["images/estoque/dados-produto.webp"],
    "imageLabels": ["Dados do produto"]
  },
  {
    "title": "ESTOQUE • ENTRADA E SAÍDA",
    "chapter": "gestao",
    "section": "Administrativo",
    "type": "lesson",
    "path": ["Administrativo", "Produtos", "Lançar entrada/saída"],
    "goal": "Mantém o estoque do sistema igual ao da prateleira.",
    "steps": [
      "Selecione o produto e abra **Lançar entrada/saída**.",
      "Chegou mercadoria: marque **Entrada**, informe o preço unitário de venda, a quantidade e a data.",
      "Uma saída não teve baixa automática: marque **Saída** e registre manualmente.",
      "Clique em **Confirmar**."
    ],
    "warning": "Antes de confirmar, confira o histórico logo abaixo, para não lançar a mesma movimentação duas vezes.",
    "images": ["images/estoque/entrada-saida.webp"],
    "imageLabels": ["Lançar movimentação"]
  },
  {
    "title": "ESTOQUE • ACOMPANHAR",
    "chapter": "gestao",
    "section": "Gerencial",
    "type": "lesson",
    "path": ["Gerencial", "Produtos", "Estoque"],
    "goal": "Mostra o saldo de todos os produtos e avisa o que está acabando.",
    "steps": [
      "Abra **Gerencial → Produtos** e clique na aba **Estoque**.",
      "Veja o cartão **Estoque baixo**.",
      "Compare **Estoque atual** com **Estoque mínimo** de cada item.",
      "Em **Resumo das vendas**, veja o que mais sai."
    ],
    "tip": "Conte a prateleira uma vez por mês e corrija as diferenças com um lançamento manual.",
    "images": ["images/slide-31/pagina-49-1.jpg"],
    "imageLabels": ["Aba Estoque"]
  },

  // ───────────── Financeiro ─────────────
  {
    "title": "COMO USAR O CAIXA",
    "chapter": "financeiro",
    "section": "Financeiro",
    "type": "lesson",
    "path": ["Financeiro", "Caixa"],
    "goal": "Registra o dinheiro que entra e sai da recepção, para conferir tudo no fim do dia.",
    "steps": [
      "Abra **Financeiro → Caixa**.",
      "Clique em **Abrir caixa**, no canto direito, para começar.",
      "Registre as movimentações na hora em que acontecem.",
      "Use os filtros de data e colaborador para consultar caixas anteriores."
    ],
    "warning": "Para saídas de materiais da recepção, utilize o usuário da Recepção no EVO.",
    "images": ["images/slide-27/pagina-44-1.jpg"],
    "imageLabels": ["Tela Caixa"]
  },
  {
    "title": "INADIMPLÊNCIA",
    "chapter": "financeiro",
    "section": "Gerencial",
    "type": "lesson",
    "path": ["Gerencial", "Inadimplência"],
    "goal": "Mostra quem está com valor em aberto, há quantos dias e quanto já foi recuperado.",
    "steps": [
      "Escolha o período em **Data de vencimento**.",
      "Veja no topo o **valor em aberto** e o **valor recuperado**.",
      "Na coluna **Dias de atraso**, comece pelos atrasos menores.",
      "Clique no nome para abrir o perfil e combinar o pagamento."
    ],
    "warning": "Este relatório funcionará por completo depois que todos os clientes passarem para o plano mensal (Cópia).",
    "tip": "Fale em particular e com respeito. Muitas vezes é só um cartão vencido.",
    "images": ["images/slide-23/pagina-39-1.jpg"],
    "imageLabels": ["Cobranças em aberto"]
  },
  {
    "title": "DRE: O RESULTADO DO MÊS",
    "chapter": "financeiro",
    "section": "Gerencial",
    "type": "lesson",
    "path": ["Gerencial", "DRE"],
    "goal": "Organiza receitas e despesas para responder: a academia teve lucro ou prejuízo no período?",
    "steps": [
      "Escolha o **período** e confira o **tipo de data**.",
      "Clique em **Expandir** para ver o que compõe cada linha.",
      "Leia de cima para baixo: das receitas até o resultado.",
      "Se houver aviso amarelo, clique em **Ver detalhes** e classifique os itens.",
      "Use o ícone de **download** para baixar o relatório."
    ],
    "terms": [
      ["Competência", "Considera o mês a que o valor se refere, mesmo que seja pago em outra data."]
    ],
    "warning": "Itens sem classificação ficam fora das linhas do DRE. Resolva o aviso amarelo antes de confiar no resultado.",
    "images": ["images/gestao/dre.webp"],
    "imageLabels": ["Tela DRE"]
  },
  // ───────────── Rotina da equipe ─────────────
  {
    "title": "ROTINA DE ACOMPANHAMENTO",
    "chapter": "rotina",
    "section": "Para fechar",
    "type": "lesson",
    "goal": "Uma sugestão de rotina que junta tudo o que você viu. Ajuste à realidade da equipe.",
    "terms": [
      ["Todo dia", "Abrir o caixa. Ver Inadimplentes no Dashboard. Conferir as aulas experimentais."],
      ["Toda semana", "Contatar os não renovados e quem está em Risco de abandono. Conferir os bloqueados na catraca."],
      ["Todo mês", "Ver Crescimento, DRE e metas. Revisar descontos. Contar o estoque."],
      ["A cada três meses", "Rever horários de pico, escala, mapa de clientes e automações."]
    ],
    "tip": "Defina um responsável para cada item. Tarefa sem dono costuma ser esquecida."
  },
  {
    "title": "OBRIGADO PELA ATENÇÃO DE TODOS",
    "section": "Encerramento",
    "description": "“A eficiência é fazer melhor aquilo que já estamos fazendo.” — Peter Drucker",
    "images": [],
    "type": "end"
  }
];
