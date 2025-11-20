
// Mock BNCC Database
const bnccSkills = {
    matematica: {
        '1': ['(EF01MA01) Utilizar números naturais como indicador de quantidade ou de ordem em diferentes situações cotidianas.', '(EF01MA06) Construir fatos básicos da adição e utilizá-los em procedimentos de cálculo para resolver problemas.'],
        '2': ['(EF02MA05) Construir fatos básicos da adição e subtração e utilizá-los no cálculo mental ou escrito.', '(EF02MA06) Resolver e elaborar problemas de adição e de subtração.'],
        '3': ['(EF03MA03) Construir e utilizar fatos básicos da adição e da multiplicação para o cálculo mental ou escrito.', '(EF03MA07) Resolver e elaborar problemas de multiplicação.'],
        '4': ['(EF04MA03) Resolver e elaborar problemas com números naturais envolvendo adição e subtração.', '(EF04MA04) Utilizar as relações entre adição e subtração, bem como entre multiplicação e divisão.'],
        '5': ['(EF05MA07) Resolver e elaborar problemas de adição e subtração com números naturais e com números racionais.', '(EF05MA08) Resolver e elaborar problemas de multiplicação e divisão.'],
        '6': ['(EF06MA03) Resolver e elaborar problemas que envolvam cálculos (mentais ou escritos) com números naturais.', '(EF06MA07) Compreender, comparar e ordenar frações associadas às ideias de partes de inteiros e resultado de divisão.'],
        '7': ['(EF07MA04) Resolver e elaborar problemas que envolvam operações com números inteiros.', '(EF07MA10) Comparar e ordenar números racionais em diferentes contextos.'],
        '8': ['(EF08MA02) Resolver e elaborar problemas usando a relação entre potenciação e radiciação.', '(EF08MA04) Resolver e elaborar problemas, envolvendo cálculo de porcentagens.'],
        '9': ['(EF09MA02) Reconhecer um número irracional como um número real cuja representação decimal é infinita e não periódica.', '(EF09MA06) Compreender as funções como relações de dependência unívoca entre duas variáveis.']
    },
    portuguesa: {
        '1': ['(EF01LP02) Escrever, espontaneamente ou por ditado, palavras e frases de forma alfabética.', '(EF01LP05) Reconhecer o sistema de escrita alfabética como representação dos sons da fala.'],
        '2': ['(EF02LP04) Ler e escrever corretamente palavras com sílabas CV, V, CVC, CCV.', '(EF02LP07) Escrever palavras, frases, textos curtos nas formas imprensa e cursiva.'],
        '3': ['(EF03LP02) Ler e escrever corretamente palavras com sílabas CV, V, CVC, CCV, VC, VV, CVCV.', '(EF03LP05) Identificar o número de sílabas de palavras, classificando-as em monossílabas, dissílabas, trissílabas e polissílabas.'],
        '4': ['(EF35LP03) Identificar a ideia central do texto, demonstrando compreensão global.', '(EF35LP04) Inferir informações implícitas nos textos lidos.'],
        '5': ['(EF35LP07) Utilizar, ao produzir um texto, conhecimentos linguísticos e gramaticais.', '(EF35LP09) Organizar o texto em unidades de sentido, dividindo-o em parágrafos.'],
        '6': ['(EF69LP03) Identificar, em notícias, o fato central, suas principais circunstâncias e eventuais decorrências.', '(EF69LP05) Inferir e justificar, em textos multissemióticos, o efeito de sentido decorrente do uso de recursos gráfico-visuais.'],
        '7': ['(EF69LP44) Inferir a presença de valores sociais, culturais e humanos e de diferentes visões de mundo, em textos literários.', '(EF69LP47) Analisar, em textos narrativos ficcionais, as diferentes formas de composição.'],
        '8': ['(EF69LP56) Fazer uso consciente e reflexivo de regras e normas da norma-padrão em situações de fala e escrita.', '(EF89LP33) Ler, de forma autônoma, e compreender textos de gêneros variados.'],
        '9': ['(EF89LP35) Criar contos ou crônicas, mantendo a estrutura própria desses gêneros.', '(EF09LP04) Escrever textos corretamente, de acordo com a norma-padrão.']
    }
};

// Enhanced Strategies based on Content Keywords
const contentStrategies = [
    {
        keywords: ['leitura', 'ler', 'texto', 'interpretação'],
        metodologia: ['Leitura compartilhada e guiada pelo professor.', 'Uso de textos com fontes ampliadas e espaçamento duplo.', 'Marcação de palavras-chave com marca-texto.'],
        avaliacao: ['Reconto oral da história ou texto lido.', 'Identificação de personagens e cenários através de imagens.', 'Respostas a perguntas objetivas sobre o texto.']
    },
    {
        keywords: ['escrita', 'escrever', 'produção', 'redação'],
        metodologia: ['Uso de letras móveis para construção de palavras.', 'Produção textual com apoio de imagens (tiritas, fotos).', 'Escrita colaborativa (professor escriba).'],
        avaliacao: ['Produção de frases curtas com sentido completo.', 'Ditado visual (escrever o nome da imagem).', 'Autoavaliação da escrita com foco na legibilidade.']
    },
    {
        keywords: ['adição', 'soma', 'subtração', 'cálculo', 'números', 'matemática'],
        metodologia: ['Uso de material concreto (Material Dourado, ábaco, tampinhas).', 'Resolução de problemas envolvendo situações de compra e venda.', 'Jogos matemáticos de tabuleiro ou digitais.'],
        avaliacao: ['Resolução de operações simples com apoio concreto.', 'Demonstração do raciocínio utilizado para chegar ao resultado.', 'Participação em jogos matemáticos.']
    },
    {
        keywords: ['geografia', 'mapa', 'paisagem', 'lugar'],
        metodologia: ['Construção de maquetes e representações tridimensionais.', 'Uso de mapas táteis ou com alto contraste.', 'Trabalho de campo ou tour virtual pela escola/bairro.'],
        avaliacao: ['Localização de elementos no mapa ou maquete.', 'Descrição oral das características da paisagem.', 'Relato de experiências vivenciadas no espaço.']
    },
    {
        keywords: ['história', 'tempo', 'passado', 'memória'],
        metodologia: ['Uso de linha do tempo visual e ilustrada.', 'Análise de objetos antigos e fotografias.', 'Entrevistas com familiares ou pessoas da comunidade.'],
        avaliacao: ['Ordenação cronológica de fatos através de imagens.', 'Relato oral sobre a história da família ou escola.', 'Identificação de mudanças e permanências no tempo.']
    },
    {
        keywords: ['ciências', 'corpo', 'animais', 'plantas', 'ambiente'],
        metodologia: ['Experimentos práticos e observação direta.', 'Uso de modelos anatômicos ou representações 3D.', 'Horta escolar ou terrário.'],
        avaliacao: ['Registro das observações através de desenhos ou relatórios simples.', 'Classificação de seres vivos ou objetos.', 'Explicação oral dos fenômenos observados.']
    }
];

export const generatePEI = (data) => {
    const { nome, deficiencia, componente, conteudos, ano, escola, atividadesPermanentes, leituraProfessor, textoBiblico } = data;

    const pei = {
        atividadesPermanentes: atividadesPermanentes || "Acolhida, Chamada, Calendário, Leitura, Atividades.",
        leituraProfessor: leituraProfessor || "",
        textoBiblico: textoBiblico || "",
        objetivos: [],
        metas: [],
        habilidades: [],
        metodologia: [],
        estrategias: [],
        avaliacao: []
    };

    // Heuristics based on disability
    const deficienciaLower = deficiencia.toLowerCase();
    const isAutismo = deficienciaLower.includes('autismo') || deficienciaLower.includes('tea');
    const isIntelectual = deficienciaLower.includes('intelectual') || deficienciaLower.includes('di');
    const isVisual = deficienciaLower.includes('visual') || deficienciaLower.includes('cegueira') || deficienciaLower.includes('baixa visão');
    const isAuditiva = deficienciaLower.includes('auditiva') || deficienciaLower.includes('surdez');
    const isTDAH = deficienciaLower.includes('tdah') || deficienciaLower.includes('atenção') || deficienciaLower.includes('hiperatividade');

    // Daily Objectives (Specific to content and discipline)
    pei.objetivos.push(`Compreender os conceitos fundamentais de ${conteudos} no contexto da disciplina de ${componente}, respeitando o ritmo individual.`);
    pei.objetivos.push(`Participar ativamente das atividades propostas sobre ${conteudos}, com as devidas adaptações.`);
    pei.objetivos.push(`Desenvolver a autonomia na realização de tarefas relacionadas a ${conteudos}.`);

    // Goals
    pei.metas.push(`Realizar as atividades de ${conteudos} com mediação reduzida gradualmente.`);
    pei.metas.push(`Demonstrar compreensão de pelo menos 70% dos conceitos essenciais de ${conteudos} trabalhados.`);

    // BNCC Skills Logic
    const componenteKey = componente.toLowerCase().includes('matem') ? 'matematica' :
        componente.toLowerCase().includes('portugu') ? 'portuguesa' : null;

    if (componenteKey && bnccSkills[componenteKey] && bnccSkills[componenteKey][ano]) {
        pei.habilidades = [...bnccSkills[componenteKey][ano]];
    } else {
        // Fallback generic skills if BNCC not found
        pei.habilidades.push(`Desenvolver competências essenciais de ${componente} previstas para o ${ano}º ano.`);
        pei.habilidades.push(`Aplicar conhecimentos de ${conteudos} em situações práticas e do cotidiano.`);
    }

    // Methodology & Evaluation - Content Specific
    let contentMethodologies = [];
    let contentEvaluations = [];

    const conteudosLower = conteudos.toLowerCase();
    contentStrategies.forEach(strategy => {
        if (strategy.keywords.some(k => conteudosLower.includes(k) || componente.toLowerCase().includes(k))) {
            contentMethodologies.push(...strategy.metodologia);
            contentEvaluations.push(...strategy.avaliacao);
        }
    });

    if (contentMethodologies.length > 0) {
        pei.metodologia.push(...contentMethodologies);
    } else {
        // Generic Methodologies if no keyword match
        pei.metodologia.push("Ensino colaborativo com foco na participação ativa.");
        pei.metodologia.push("Uso de recursos multissensoriais (visuais, auditivos, táteis).");
        pei.metodologia.push("Sequência didática estruturada com níveis de dificuldade progressivos.");
    }

    if (contentEvaluations.length > 0) {
        pei.avaliacao.push(...contentEvaluations);
    } else {
        // Generic Evaluation if no keyword match
        pei.avaliacao.push("Avaliação processual baseada na observação diária.");
        pei.avaliacao.push("Análise de portfólio com as atividades realizadas.");
        pei.avaliacao.push("Verificação da compreensão através de atividades orais ou adaptadas.");
    }

    // Strategies & Actions (Specific to disability - Enhanced)
    if (isAutismo) {
        pei.estrategias.push("Implementação de quadros de rotina visual (pictogramas) para antecipação das atividades.");
        pei.estrategias.push("Uso de histórias sociais para explicar regras e situações novas.");
        pei.estrategias.push("Fracionamento de instruções complexas em passos simples e diretos (passo a passo).");
        pei.estrategias.push("Adaptação do ambiente para reduzir estímulos sensoriais distratores (luz, som).");
        pei.estrategias.push("Utilização de hiperfocos (interesses específicos) como alavanca para a aprendizagem.");
    } else if (isIntelectual) {
        pei.estrategias.push("Uso intensivo de material concreto e manipulável para abstração de conceitos.");
        pei.estrategias.push("Repetição sistemática de instruções e conteúdos de formas variadas.");
        pei.estrategias.push("Foco no ensino de habilidades funcionais e de vida diária.");
        pei.estrategias.push("Simplificação de textos e enunciados (Linguagem Simples).");
        pei.estrategias.push("Uso de pistas visuais para auxiliar na memória e organização.");
    } else if (isVisual) {
        pei.estrategias.push("Disponibilização de materiais em Braille, fonte ampliada ou alto contraste.");
        pei.estrategias.push("Audiodescrição detalhada de imagens, vídeos e do ambiente escolar.");
        pei.estrategias.push("Uso de tecnologia assistiva (leitores de tela, lupas eletrônicas).");
        pei.estrategias.push("Organização fixa do mobiliário para garantir a mobilidade segura.");
        pei.estrategias.push("Permissão para gravar as aulas para revisão posterior.");
    } else if (isAuditiva) {
        pei.estrategias.push("Garantia de intérprete de LIBRAS em sala de aula, se usuário da língua.");
        pei.estrategias.push("Uso predominante de recursos visuais (vídeos legendados, esquemas, mapas mentais).");
        pei.estrategias.push("Posicionamento do aluno na primeira fila para facilitar a leitura labial.");
        pei.estrategias.push("Verificação constante se o aluno compreendeu a instrução dada.");
    } else if (isTDAH) {
        pei.estrategias.push("Assento preferencial longe de portas e janelas (foco atencional).");
        pei.estrategias.push("Permissão para pausas curtas e movimentação controlada.");
        pei.estrategias.push("Uso de organizadores gráficos e checklists para tarefas.");
        pei.estrategias.push("Segmentação de tarefas longas em etapas menores com prazos parciais.");
    } else {
        // Generic strategies
        pei.estrategias.push("Adaptação curricular de pequeno porte (tempo, formato, suporte).");
        pei.estrategias.push("Mediação sistemática do professor e incentivo à tutoria de pares.");
        pei.estrategias.push("Flexibilização dos instrumentos avaliativos (oral, escrito, prático).");
    }

    // Deduplicate arrays
    pei.metodologia = [...new Set(pei.metodologia)];
    pei.estrategias = [...new Set(pei.estrategias)];
    pei.avaliacao = [...new Set(pei.avaliacao)];

    return pei;
};
