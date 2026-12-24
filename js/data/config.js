// --- CONFIGURAÇÃO DISCORD (PREENCHA AQUI) ---
const DISCORD_CONFIG = {
    clientId: '1271506937111904286', // Substitua pelo ID do seu App Discord
    guildId: '831867588656758804',   // ID do Servidor Discord
    roleId: '1335940980628521000',     // ID do Cargo necessário
    // ── redirect_uri do Discord ──────────────────────────────────────────────
    // Era `origin + pathname`: a URL EXATA em que o jogador estava quando clicou em
    // entrar. O Discord só aceita URIs cadastradas no portal, e esta mesma tela tem
    // mais de um endereço:
    //   https://ficha-hx-h5e.vercel.app/            → o vercel.json reescreve para
    //                                                 /HxH5e.html, mas a barra de
    //                                                 endereço continua em "/"
    //   https://ficha-hx-h5e.vercel.app/HxH5e.html  → quem abre o link direto
    // Quem caía no caminho não cadastrado levava "redirect_uri de OAuth2 inválido".
    // Como o caminho dependia de COMO a pessoa chegou no site, o erro parecia
    // aleatório: o mesmo jogador entrava hoje e falhava amanhã.
    //
    // Agora o caminho é sempre "/", que é a entrada canônica (o vercel.json já a
    // reescreve para HxH5e.html, e só o HxH5e.html carrega o auth.js, que é quem lê
    // o token do hash na volta). A ORIGEM continua dinâmica, para o app seguir
    // funcionando em localhost e nos previews da Vercel.
    redirectUri: window.location.origin + '/'
};

// Lista de IDs de usuários que pagaram (Acesso liberado sem cargo)
const PAID_USERS = [
    "831128693313110076",
    "1463667613338046535"
];

// IDs Discord dos administradores do sistema
const ADMIN_USERS = [
    "833442072174264351",
    "513323323355037717"
];

// --- CONFIGURAÇÃO GOOGLE ---
const GOOGLE_CONFIG = {
    clientId: '440879807821-j3fik1fmkreqnbpmovo4vgm0p1v3seu5.apps.googleusercontent.com'
};

// Emails Google autorizados (equivalente ao PAID_USERS para login via Google)
const PAID_GOOGLE_EMAILS = [
    // Adicione os emails autorizados aqui, ex: "usuario@gmail.com"
];

// --- DADOS DO SISTEMA ---
const ITEM_DB = {
    armas: {
        simples_corpo_a_corpo: [
            { nome: "Adaga", custo: 10, dano: "1d4", tipo_dano: "Corte", peso: 0.5, tags: ["Acuidade", "Arremesso (6m/18m)"], detalhe: "Lâmina versátil para combate ou arremesso." },
            { nome: "Azagaia", custo: 25, dano: "1d6", tipo_dano: "Perfuração", peso: 1.0, tags: ["Arremesso (6m/18m)"], detalhe: "Uma lança curta projetada para ser lançada." },
            { nome: "Cajado / Bastão", custo: 5, dano: "1d6", tipo_dano: "Impacto", peso: 1.0, tags: ["Versátil (1d8)", "Finta"], detalhe: "Pode ser usado com uma ou duas mãos." },
            { nome: "Clava Grande", custo: 150, dano: "1d8", tipo_dano: "Impacto", peso: 2.0, tags: ["Pesada", "Duas Mãos"], detalhe: "Uma arma bruta que exige força e ambas as mãos." },
            { nome: "Foice Curta", custo: 30, dano: "1d4", tipo_dano: "Corte", peso: 1.0, tags: ["Leve", "Crítico 20/x3"], detalhe: "Eficiente em causar cortes profundos e críticos." },
            { nome: "Lança", custo: 120, dano: "1d6", tipo_dano: "Perfuração", peso: 1.0, tags: ["Versátil (1d8)", "Arremesso (9m/36m)"], detalhe: "Arma de haste clássica para estocar ou arremessar." },
            { nome: "Maça", custo: 120, dano: "1d6", tipo_dano: "Impacto", peso: 1.0, tags: ["Bloqueio"], detalhe: "Arma contundente que auxilia na defesa." },
            { nome: "Machadinha", custo: 20, dano: "1d6", tipo_dano: "Corte", peso: 0.5, tags: ["Leve", "Arremesso (6m/18m)"], detalhe: "Machado pequeno e equilibrado." },
            { nome: "Martelo Leve", custo: 10, dano: "1d4", tipo_dano: "Impacto", peso: 0.5, tags: ["Leve", "Arremesso (6m/18m)"], detalhe: "Ferramenta de impacto fácil de manusear." },
            { nome: "Porrete Pogamoggan", custo: 80, dano: "1d4", tipo_dano: "Impacto", peso: 0.5, tags: ["Leve", "Versátil (1d6)", "Bloqueio"], detalhe: "Bastão reforçado para defesa e ataque." }
        ],
        simples_distancia: [
            { nome: "Agulha Senbon (1)", custo: 30, dano: "1d4", tipo_dano: "Perfuração", peso: 0.1, tags: ["Arremesso (9m/18m)", "Ataque Múltiplo", "Munição"], detalhe: "Pequenos projéteis precisos e leves." },
            { nome: "Arco Curto", custo: 60, dano: "1d6", tipo_dano: "Perfuração", peso: 1.0, tags: ["Munição (6m/18m)", "Duas Mãos"], detalhe: "Arco compacto para disparos rápidos." },
            { nome: "Corrente Pesada", custo: 60, dano: "1d8", tipo_dano: "Impacto", peso: 1.0, tags: ["Alcance (3m)", "Agarrar", "Tropeçar", "Duas Mãos", "Pesada"], detalhe: "Utilizada para controle de área e imobilização." },
            { nome: "Dardo / Zarabatana", custo: 20, dano: "1d4", tipo_dano: "Perfuração", peso: 0.5, tags: ["Arremesso (6m/12m)", "Duas Mãos", "Munição"], detalhe: "Armas silenciosas para aplicação de toxinas." },
            { nome: "Funda / Estilingue", custo: 20, dano: "1d4", tipo_dano: "Impacto", peso: 0.3, tags: ["Arremesso (6m/18m)", "Duas Mãos", "Munição"], detalhe: "Usa pedras ou esferas como munição." },
            { nome: "Rede", custo: 30, dano: "-", tipo_dano: "Sem dano", peso: 1.0, tags: ["Alcance (3m)", "Agarrar/Prender", "Duas Mãos"], detalhe: "Projetada apenas para incapacitar o oponente." },
            { nome: "Shuriken", custo: 30, dano: "1d4", tipo_dano: "Corte", peso: 0.1, tags: ["Arremesso (6m/18m)", "Ataque Múltiplo"], detalhe: "Estrelas de arremesso para ataques em sequência." }
        ],
        marciais_corpo_a_corpo: [
            { nome: "Alabarda", custo: 400, dano: "1d12", tipo_dano: "Corte", peso: 1.5, tags: ["Alcance", "Duas Mãos", "Pesada"] },
            { nome: "Bastão de 3 partes", custo: 300, dano: "1d8", tipo_dano: "Impacto", peso: 1.0, tags: ["Bloqueio", "Derrubar", "Finta"] },
            { nome: "Bumerangue", custo: 150, dano: "1d6", tipo_dano: "Impacto", peso: 0.5, tags: ["Arremesso (6m/18m)", "Finta", "Leve", "Retorno"] },
            { nome: "Chakram", custo: 150, dano: "1d6", tipo_dano: "Corte", peso: 1.0, tags: ["Arremesso (6m/18m)", "Finta", "Leve", "Retorno"] },
            { nome: "Chicote", custo: 120, dano: "1d4", tipo_dano: "Corte", peso: 0.5, tags: ["Acuidade", "Alcance", "Desarmar"] },
            { nome: "Cimitarra", custo: 120, dano: "1d6", tipo_dano: "Corte", peso: 1.0, tags: ["Acuidade", "Leve"] },
            { nome: "Espada Curta", custo: 120, dano: "1d6", tipo_dano: "Corte", peso: 1.0, tags: ["Leve"] },
            { nome: "Espada Exótica (Katana)", custo: 180, dano: "1d8", tipo_dano: "Corte", peso: 1.0, tags: ["Acuidade"] },
            { nome: "Espada Grande", custo: 450, dano: "2d6", tipo_dano: "Corte", peso: 1.5, tags: ["Bloqueio", "Duas Mãos", "Pesada"] },
            { nome: "Espada Longa", custo: 150, dano: "1d8", tipo_dano: "Corte", peso: 1.0, tags: ["Versátil (1d10)"] },
            { nome: "Foice com Corrente", custo: 250, dano: "2d4", tipo_dano: "Corte", peso: 1.0, tags: ["Agarrar", "Alcance", "Duas Mãos", "Finta"] },
            { nome: "Foice", custo: 350, dano: "2d4", tipo_dano: "Corte", peso: 1.0, tags: ["Alcance", "Duas Mãos", "Crítico 20/x3", "Pesada"] },
            { nome: "Florete/Rapieira", custo: 180, dano: "1d8", tipo_dano: "Perfuração", peso: 1.0, tags: ["Acuidade"] },
            { nome: "Garra de Ferro", custo: 180, dano: "1d6", tipo_dano: "Corte", peso: 1.0, tags: ["Acuidade", "Crítico"] },
            { nome: "Glaive", custo: 280, dano: "1d10", tipo_dano: "Corte", peso: 1.5, tags: ["Alcance", "Duas Mãos", "Pesada"] },
            { nome: "Jitte", custo: 120, dano: "1d6", tipo_dano: "Perfuração", peso: 1.0, tags: ["Bloqueio", "Leve"] },
            { nome: "Lança de Montaria", custo: 500, dano: "1d12", tipo_dano: "Perfuração", peso: 1.5, tags: ["Alcance", "Especial (estocada)", "Duas Mãos", "Pesada"] },
            { nome: "Linha de Batalha", custo: 5, dano: "1d4", tipo_dano: "Corte", peso: 0.1, tags: ["Alcance", "Agarrar", "Tropeçar", "Duas Mãos"] },
            { nome: "Maça Estrela", custo: 250, dano: "1d8", tipo_dano: "Impacto", peso: 1.0, tags: ["Bloqueio", "Crítico 20/x3"] },
            { nome: "Machado", custo: 150, dano: "1d8", tipo_dano: "Corte", peso: 1.0, tags: ["Versátil (1d10)"] },
            { nome: "Machado Grande", custo: 450, dano: "1d12", tipo_dano: "Corte", peso: 1.5, tags: ["Bloqueio", "Duas Mãos", "Pesada"] },
            { nome: "Mangual", custo: 220, dano: "1d8", tipo_dano: "Impacto", peso: 1.0, tags: ["Desarmar", "Duas Mãos", "Especial (+1 em ataque)"] },
            { nome: "Manopla de Combate", custo: 350, dano: "+1 ataque Desarmado", tipo_dano: "Impacto", peso: 1.0, tags: ["Bloqueio", "Leve"] },
            { nome: "Marreta", custo: 450, dano: "2d6", tipo_dano: "Impacto", peso: 1.5, tags: ["Bloqueio", "Duas Mãos", "Pesada"] },
            { nome: "Martelo de Guerra", custo: 150, dano: "1d8", tipo_dano: "Impacto", peso: 1.0, tags: ["Versátil (1d10)"] },
            { nome: "Nunchaku", custo: 120, dano: "1d6", tipo_dano: "Impacto", peso: 1.0, tags: ["Desarmar", "Leve"] },
            { nome: "Picareta de Guerra", custo: 150, dano: "1d8", tipo_dano: "Perfuração", peso: 1.0, tags: ["Duas Mãos"] },
            { nome: "Soqueira com Lâminas", custo: 120, dano: "1d6", tipo_dano: "Corte", peso: 0.5, tags: ["Acuidade", "Leve"] },
            { nome: "Tonfá", custo: 120, dano: "1d6", tipo_dano: "Impacto", peso: 1.0, tags: ["Bloqueio", "Leve"] },
            { nome: "Tridente", custo: 350, dano: "1d10", tipo_dano: "Perfuração", peso: 1.5, tags: ["Duas Mãos", "Pesada"] }
        ],
        marciais_distancia: [
            { nome: "Arco Longo", custo: 250, dano: "1d8", tipo_dano: "Perfuração", peso: 1.0, tags: ["Duas Mãos", "Munição (32m/96m)"], detalhe: "Arco de grande porte com longo alcance." },
            { nome: "Besta de Mão", custo: 200, dano: "1d6", tipo_dano: "Perfuração", peso: 1.0, tags: ["Munição (9m/18m)", "Recarregar"], detalhe: "Compacta, pode ser usada com uma mão, mas exige recarga." },
            { nome: "Besta Pesada", custo: 250, dano: "1d10", tipo_dano: "Perfuração", peso: 1.0, tags: ["Munição (18m/32m)", "Duas Mãos"], detalhe: "Disparo potente que exige ambas as mãos." },
            { nome: "Fuma-Shuriken", custo: 200, dano: "1d8", tipo_dano: "Corte", peso: 1.0, tags: ["Arremesso (6m/18m)", "Retorno", "Oculto"], detalhe: "Shuriken gigante dobrável, difícil de detectar antes do uso." },
            { nome: "Monster Chakram", custo: 250, dano: "1d10", tipo_dano: "Corte", peso: 2.0, tags: ["Arremesso (6m/18m)", "Retorno", "Duas Mãos"], detalhe: "Versão massiva do chakram para danos elevados." }
        ],
        cientificas_simples: [
            { nome: "Bola de gude explosiva (5)", custo: 300, dano: "2d4 cada", tipo_dano: "Explosão", peso: 0.5, tags: ["Arremesso (12m)", "Ataque Múltiplo"], detalhe: "Explode ao tocar em qualquer superfície depois de lançada." },
            { nome: "Mosquete", custo: 3000, dano: "1d12", tipo_dano: "Balístico", peso: 1.0, tags: ["Balística", "Duas Mãos", "Munição (32m/96m)", "Recarregar"], area: "12m Linha", detalhe: "Arma de fogo longa de cano liso. Requer munição de cartucho." },
            { nome: "Motosserra", custo: 5000, dano: "2d6", tipo_dano: "Corte", peso: 2.0, tags: ["Crítico 20/x3", "Pesada"], teste_resistencia: "TR CON CD 15", condicao: "Sangramento Leve (2d4)", detalhe: "Ferramenta motorizada adaptada para combate. Requer combustível." },
            { nome: "Pistola", custo: 2000, dano: "1d10", tipo_dano: "Balístico", peso: 1.0, tags: ["Balística", "Munição (18m/32m)"], area: "Linha", detalhe: "Arma de fogo padrão para defesa pessoal." },
            { nome: "Spray de pimenta (10)", custo: 100, dano: "0", tipo_dano: "Químico", peso: 0.5, tags: ["Ataque Múltiplo", "Persistência"], teste_resistencia: "TR CON CD 16", area: "1,5m Linha", condicao: "Cego", detalhe: "Item portátil com propriedade de dispersão que causa irritação severa aos olhos." },
            { nome: "Tazer (3 Cargas)", custo: 1000, dano: "0", tipo_dano: "Elétrico", peso: 0.5, tags: ["Ataque Múltiplo", "Persistência"], teste_resistencia: "TR CON CD 12", condicao: "Atordoado", detalhe: "Dispositivo de imobilização por choque elétrico." }
        ],
        cientificas_complexas: [
            { nome: "Dinamite (1 banana)", custo: 1000, dano: "2d8 + 8", tipo_dano: "Explosão", peso: 1.0, tags: ["Arma de Cerco", "Detonador"], teste_resistencia: "TR DES CD 17", area: "4,5m Raio", detalhe: "Dano dobrado em estruturas." },
            { nome: "Espingarda", custo: 10000, dano: "4d6", tipo_dano: "Balístico", peso: 1.0, tags: ["Balística", "Duas Mãos", "Munição (6m/18m)", "Recarregar"], area: "12m Linha", detalhe: "Arma de cano longo com alto poder de parada." },
            { nome: "Dispositivo de PEM (3 usos)", custo: 500, dano: "1d6", tipo_dano: "Eletromagnético", peso: 0.5, tags: ["Detonador"], area: "6m Raio", detalhe: "Pulso Eletromagnético para desfazer equipamentos eletrônicos." },
            { nome: "Fuzil de Assalto", custo: 185000, dano: "2d10", tipo_dano: "Balístico", peso: 1.0, tags: ["Balística", "Crítico", "Duas Mãos", "Rajada: 10", "Munição"], teste_resistencia: "TR CON CD 15", area: "9m Cone", condicao: "Sangramento", detalhe: "Permite disparos em área gastando 10 unidades de munição." },
            { nome: "Granada Comum", custo: 500, dano: "2d6 + 5", tipo_dano: "Explosão", peso: 0.5, tags: ["Arremesso (12m)"], teste_resistencia: "TR DES CD 15", area: "3m Raio", condicao: "Caído", detalhe: "Explode ao tocar em superfícies." },
            { nome: "Granada Gás Lacrimogêneo", custo: 400, dano: "1d4", tipo_dano: "Químico", peso: 0.5, tags: ["Arremesso (12m)", "Dispersão", "Leve"], teste_resistencia: "TR CON CD 12", area: "9m Raio", condicao: "Cego e Envenenado", detalhe: "Cria nuvem de gás que persiste." },
            { nome: "Granada de Fumaça", custo: 150, dano: "0", tipo_dano: "Sem dano", peso: 0.5, tags: ["Arremesso (9m/18m)", "Cobertura", "Leve"], area: "4,5m Raio", condicao: "Cego", detalhe: "Gera cobertura pesada." },
            { nome: "Granada de Luz/Som", custo: 200, dano: "0", tipo_dano: "Sensorial", peso: 0.5, tags: ["Arremesso (9m/18m)", "Persistência"], teste_resistencia: "TR CON CD 18", area: "3m Raio", condicao: "Cego ou Surdo", detalhe: "Atordoante." },
            { nome: "Lança Chamas", custo: 20000, dano: "3d6", tipo_dano: "Fogo", peso: 2.0, tags: ["Duas Mãos", "Dispersão", "Munição", "Pesada"], teste_resistencia: "TR CON CD 15", area: "4,5m Cone", condicao: "Queimado", detalhe: "Projeta fogo em cone." },
            { nome: "Molotov", custo: 100, dano: "1d6", tipo_dano: "Fogo", peso: 0.2, tags: ["Arremesso (18m)"], area: "3m Raio", condicao: "Queimado", detalhe: "Artefato incendiário simples." }
        ],
        cientificas_especiais: [
            { nome: "Bazuca (6 munições)", custo: 250000, dano: "2d10 + 15", tipo_dano: "Explosão", peso: 4.0, tags: ["Arma de Cerco", "Duas Mãos", "Munição", "Pesada", "Recarregar"], teste_resistencia: "TR DES CD 25", area: "4,5m Raio", condicao: "Atordoado, Caído", detalhe: "Armamento pesado capaz de destruir estruturas." },
            { nome: "Fuzil de Precisão", custo: 200000, dano: "2d10", tipo_dano: "Balístico", peso: 1.0, tags: ["Balística", "Crítico", "Distância Mínima 15m", "Duas Mãos", "Crítico 20/x4", "Munição", "Recarregar"], area: "200m Linha", condicao: "Sangramento Médio", detalhe: "Arma de altíssimo alcance e precisão para snipers." },
            { nome: "Metralhadora", custo: 200000, dano: "2d12", tipo_dano: "Balístico", peso: 1.0, tags: ["Balística", "Duas Mãos", "Especial (Rajada: 15)", "Crítico 20/x3", "Munição"], teste_resistencia: "TR CON CD 15", area: "12m Cone", condicao: "Sangramento Médio", detalhe: "Arma de disparo rápido." }
        ],
        cerco: [
            { nome: "Balestra Fixa", tipo: "Objeto Grande", custo: 2500, ca: 15, pv: 30, peso: 5.0, tags: ["Arma de Cerco", "Projétil", "Recarregar"], detalhe: "Balestra maciça que dispara setas pesadas." },
            { nome: "Canhão", tipo: "Objeto Grande", custo: 12000, ca: 15, pv: 75, peso: 15.0, tags: ["Arma de Cerco", "Explosivo", "Recarregar", "Pesada"], detalhe: "Usa pólvora para impulsionar bolas de ferro." },
            { nome: "Torreta", tipo: "Objeto Grande", custo: 34000, ca: 15, pv: 75, peso: 12.0, tags: ["Arma de Cerco", "Balística", "Rajada", "Fixa"], detalhe: "Metralhadora de veículo." },
            { nome: "Tanque de Guerra", tipo: "Veículo Grande", custo: 7000000, ca: 12, pv: 500, peso: 12000.0, tags: ["Arma de Cerco", "Blindado", "Móvel", "Complexo"], detalhe: "Veículo de combate completo." }
        ]
    },
    armaduras: {
        leves: [
            { nome: "Casaco Reforçado", custo: 130, ca: "11 + DES", peso: 0, tags: ["Resistência Balística"], detalhe: "Ocupa +0,5 de espaço adicional." },
            { nome: "Jaqueta de Couro", custo: 300, ca: "11 + DES", peso: 0, tags: ["Resistência Balística"], detalhe: "Ocupa +0,5 de espaço adicional." },
            { nome: "Camisa Embutida", custo: 50, ca: "11 + DES", peso: 0, tags: ["Resistência Balística"], detalhe: "Proteção discreta." },
            { nome: "Colete Fino de Kevlar", custo: 350, ca: "12 + DES", peso: 0.3, tags: ["Resistência Balística"], detalhe: "Leve e eficiente contra disparos de baixo calibre." },
            { nome: "Colete Oculto", custo: 500, ca: "12 + DES", peso: 0.5, tags: ["Resistência Balística"], detalhe: "Projetado para não ser notado." },
            { nome: "Escudo Comum", custo: 60, ca: "+1", peso: 1.0, tags: ["Resistência Balística"], detalhe: "Aumenta a CA enquanto empunhado." }
        ],
        medias: [
            { nome: "Colete Oculto Maior", custo: 560, ca: "13 + DES (max. 2)", peso: 1.0, tags: ["RD 1 (Cort/Perf)", "Resistência Balística"], detalhe: "Oferece redução de dano física." },
            { nome: "Colete Padrão Kevlar", custo: 1200, ca: "14 + DES (max. 3)", peso: 0, tags: ["Resistência Balística"], detalhe: "Ocupa +1 de espaço." },
            { nome: "Peitoral Adamantina", custo: 180000, ca: "14 + DES (max. 3)", peso: 0, tags: ["Resistência Crítico", "Resistência Balística"], detalhe: "Anula efeito extra de críticos." },
            { nome: "Colete Tático", custo: 1500, ca: "15 + DES (max. 2)", peso: 0, tags: ["Resistência Balística", "Desv. Furtividade"], detalhe: "Ocupa +0,5 de espaço." },
            { nome: "Escudo Tático", custo: 300, ca: "+3", peso: 1.5, tags: ["Resistência Balística"], detalhe: "Proteção robusta." }
        ],
        pesadas: [
            { nome: "Colete Resposta Rápida", custo: 1000, ca: "16", peso: 1.0, requisito: "FOR 14", tags: ["RD 3 (Físico/Balístico)", "Desv. Furtividade"], detalhe: "Proteção integral." },
            { nome: "Farda de Combate", custo: 2000, ca: "17", peso: 1.0, requisito: "FOR 14", tags: ["RD 3 (Físico/Balístico)", "Desv. Furtividade"], detalhe: "Uniforme reforçado." },
            { nome: "Farda Op. Especiais", custo: 3500, ca: "18", peso: 1.5, requisito: "FOR 14", tags: ["RD 5 (Físico/Balístico)", "Desv. Furtividade"], detalhe: "Máxima proteção física." },
            { nome: "Armadura Adamantina", custo: 200000, ca: "17", peso: 1.0, requisito: "FOR 16", tags: ["Resistência Crítico", "Desv. Furtividade"], detalhe: "Extremamente pesada." },
            { nome: "Escudo Torre Tático", custo: 580, ca: "+5", peso: 3.0, requisito: "FOR 14", tags: [], detalhe: "Cobertura quase total." }
        ]
    },
    municoes: [
        { nome: "Flecha (20)", quantidade: 20, compativel: ["Arco"], peso: 1.0, custo: 50, detalhe: "Munição padrão para arcos." },
        { nome: "Projétil Bazuca", quantidade: 1, compativel: ["Bazuca"], peso: 0.5, custo: 1500, detalhe: "Munição explosiva." },
        { nome: "Cartucho Grosso (4)", quantidade: 4, compativel: ["Espingarda", "Mosquete"], peso: 0.5, custo: 50, detalhe: "Cartuchos de grosso calibre." },
        { nome: "Cartucho Fuzil (30)", quantidade: 30, compativel: ["Fuzil de Assalto"], peso: 1.0, custo: 200, detalhe: "Pente padrão." },
        { nome: "Cartucho Precisão (6)", quantidade: 6, compativel: ["Fuzil de Precisão"], peso: 1.0, custo: 100, detalhe: "Alta precisão." },
        { nome: "Cartucho Metralhadora (45)", quantidade: 45, compativel: ["Metralhadora"], peso: 1.5, custo: 300, detalhe: "Cinto de munição." },
        { nome: "Cartucho Pistola (12)", quantidade: 12, compativel: ["Pistola"], peso: 0.5, custo: 100, detalhe: "Pente padrão." },
        { nome: "Combustível", quantidade: 1, compativel: ["Motosserra", "Lança Chamas"], peso: 1.0, custo: 50, detalhe: "Galão para ferramentas motorizadas." }
    ],
    itens_medicos: [
        { nome: "Kit Antídoto", custo: 50, peso: 0.5, usos: 3, tags: ["Ingestão", "Cura"], detalhe: "Injetores para neutralizar venenos." },
        { nome: "Kit Médico", custo: 500, peso: 0.8, usos: 5, tags: ["Cura", "Estabilizar"], detalhe: "Estabiliza criatura com 0 PV sem teste." },
        { nome: "Máscara de Gás", custo: 350, peso: 0.5, usos: 15, tags: ["Ferramenta"], detalhe: "Sobreviver em ambientes com gases." },
        { nome: "Pílula Hemoglobina", custo: 5, peso: 0, exaustao: "40%", tags: ["Ingestão", "Cura"], efeito: "Cura 2d4 + CON PV" },
        { nome: "Pílula Paracetamol", custo: 10, peso: 0, exaustao: "50%", tags: ["Ingestão", "Cura"], efeito: "Cura 2d6 + CON PV" },
        { nome: "Pílula Morfina", custo: 100, peso: 0, exaustao: "60%", tags: ["Ingestão", "Cura"], efeito: "Cura 2d8 + CON PV" },
        { nome: "Respirador Aquático", custo: 350, peso: 2.0, tags: ["Ferramenta"], detalhe: "Respirar sob a água por até 1 hora." }
    ],
    kits: [
        { nome: "Kit de Armas", custo: 120, peso: 1.5, usos: 5, tags: ["Ferramenta", "Artesanal"], detalhe: "Para preparar armadilhas ou armas mundanas." },
        { nome: "Kit de Caça e Rastreio", custo: 150, peso: 1.5, usos: 5, tags: ["Ferramenta", "Rastrear"], detalhe: "Prepara armadilhas e persegue criaturas." },
        { nome: "Kit de Cozinha", custo: 80, peso: 1.0, usos: 5, tags: ["Ferramenta"], detalhe: "Preparar comida e identificar venenos." },
        { nome: "Kit de Disfarce", custo: 50, peso: 0.5, usos: 10, tags: ["Ferramenta"], detalhe: "Mudar aparência física." },
        { nome: "Kit de Falsificação", custo: 30, peso: 0.5, usos: 10, tags: ["Ferramenta"], detalhe: "Criar falsificações de documentos." },
        { nome: "Kit Forense", custo: 500, peso: 1.0, usos: 5, tags: ["Ferramenta", "Investigação"], detalhe: "Coletar evidências (DNA, resquícios)." },
        { nome: "Kit de Hacker", custo: 800, peso: 1.5, usos: 10, tags: ["Ferramenta", "Tecnologia"], detalhe: "Roteador 5g e cabos para invadir sistemas." },
        { nome: "Kit Ferramentas Ofício", custo: 50, peso: 1.5, usos: 3, tags: ["Ferramenta"], detalhe: "Tipo específico definido pelo mestre." }
    ],
    equipamentos_gerais: {
        comunicacao: [
            { nome: "Ponto de Rádio", custo: 150, peso: 0, tags: ["Comunicação", "Vestir"], detalhe: "Transmissor com receptor auditivo." },
            { nome: "Celular", custo: 1500, peso: 0.1, tags: ["Comunicação", "Conexão"], detalhe: "GPS e satélite. Acessa portal Hunter." },
            { nome: "Pen-Drive", custo: 60, peso: 0, tags: ["Armazenamento"], detalhe: "Armazenamento via USB." },
            { nome: "Câmera", custo: 600, peso: 0.5, tags: ["Armazenamento"], detalhe: "Gravação visual." },
            { nome: "Computador", custo: 3000, peso: 1.0, tags: ["Armazenamento", "Comunicação"], detalhe: "Portátil para pesquisa." }
        ],
        utilitarios: [
            { nome: "Relógio Bússola", custo: 50, peso: 0.1, tags: ["Ferramentas"] },
            { nome: "Corda (10m)", custo: 25, peso: 0.5, tags: ["Ferramentas"] },
            { nome: "Haste Luminosa (par)", custo: 35, peso: 0.2, tags: ["Ferramentas"] },
            { nome: "Gancho Escalada (par)", custo: 50, peso: 0.5, tags: ["Ferramentas"] },
            { nome: "Gerador Calor", custo: 200, peso: 1.0, tags: ["Ferramentas"] },
            { nome: "Binóculos", custo: 45, peso: 0.5, tags: ["Ferramentas"] },
            { nome: "Espelho de mão", custo: 10, peso: 0.1, tags: ["Ferramentas"] },
            { nome: "Barraca (2 pessoas)", custo: 500, peso: 2.0, tags: ["Ferramentas"] },
            { nome: "Algema", custo: 100, peso: 0.5, tags: ["Ferramentas"] }
        ],
        expansao_carga: [
            { nome: "Mochila", custo: 120, espaco_gerado: 1.5, tags: ["Ferramentas"] },
            { nome: "Mala de Roupas", custo: 120, espaco_gerado: 2.0, tags: ["Desv. Furtividade", "Ferramentas"] },
            { nome: "Mala de Viagem", custo: 120, espaco_gerado: 2.5, tags: ["Desv. Furtividade", "Ferramentas"] },
            { nome: "Bracelete acoplar", custo: 120, espaco_gerado: 1.0, tags: ["Desv. Furtividade", "Ferramentas"] },
            { nome: "Pochete", custo: 120, espaco_gerado: 0.7, tags: ["Ferramentas"] },
            { nome: "Cartucheira", custo: 120, espaco_gerado: 0.7, tags: ["Ferramentas"] },
            { nome: "Garrafa Térmica", custo: 120, peso: 0.5, tags: ["Ferramentas"] }
        ]
    }
};

const SYSTEM_DB = {
    classes: [
        { id: 'INTENSIFICAÇÃO', color: '#00ff9d', label: 'INTENSIFICAÇÃO', angle: 270, desc: 'Aura expressa maior poder, cura e resistência' },
        { id: 'TRANSMUTAÇÃO', color: '#d946ef', label: 'TRANSMUTAÇÃO', angle: 330, desc: 'Aura assume outra(s) propriedades(s)' },
        { id: 'MATERIALIZAÇÃO', color: '#ff0055', label: 'MATERIALIZAÇÃO', angle: 30, desc: 'Aura cria e altera matéria física' },
        { id: 'ESPECIALIZAÇÃO', color: '#00f0ff', label: 'ESPECIALIZAÇÃO', angle: 90, desc: 'Aura se apresenta de maneira inovadora' },
        { id: 'MANIPULAÇÃO', color: '#9ca3af', label: 'MANIPULAÇÃO', angle: 150, desc: 'Aura manipula objetos, matéria ou seres vivos' },
        { id: 'EMISSÃO', color: '#ffe600', label: 'EMISSÃO', angle: 210, desc: 'Aura se mantém forte fora do corpo e em longas distâncias' }
    ],
    xpTable: [50, 150, 350, 500, 800, 1000, 1500, 2500, 3200, 4000, 5000, 6500],
    racas: [
        // Humanos e Tribos
        { nome: "Humano Comum", descricao: "Raça mais comum no mundo.", aumento_atributo: { "FOR": 1, "DES": 1, "CON": 1, "INT": 1, "SAB": 1, "PRE": 1 }, fonte: "[3, 4]", categoria: "Humanos e Tribos" },
        { nome: "Fanalis", descricao: "Composição física descomunal.", aumento_atributo: { "FOR": 4, "CON": 2, "DES": -2, "INT": -2, "SAB": -2, "PRE": -2 }, opcoes_caracteristica: [
            { nome: 'Instinto Predatório', efeito: "Quando um inimigo o atinge com um ataque corpo a corpo, você pode usar sua reação para atacar desarmado ou com arma leve corpo a corpo imediatamente contra o agressor, com os benefícios de um contra-ataque (mas não os malefícios). 1x/dia; ao final da rodada, ganha 1 de exaustão. Não funciona se o oponente estiver furtivo." },
            { nome: 'Fúria Muscular', efeito: 'Quando seu PV cai abaixo de 20%, entra em vigor explosivo por 1 minuto: +2 em jogadas de ataque corpo a corpo e +1d6 de dano adicional em ataques físicos. Após o efeito, ganha 1 nível de exaustão.' },
            { nome: 'Pele de Ferro', efeito: 'Uma vez por dia, como reação, reduz à metade o dano de um ataque corpo a corpo que o acertaria.' },
        ], fonte: "[3, 4]", categoria: "Humanos e Tribos" },
        { nome: "Gyudondond", descricao: "Homens Flauta.", aumento_atributo: "Distribua 3 pontos em qualquer atributo", opcoes_caracteristica: [
            { nome: 'Alarido de Guerra', efeito: 'Membros da Tribo Gyudondond podem utilizar Intimidação como ação de movimento ao performar uma dança, desde que sua aura esteja ativa (qualquer Princípio ou Técnica de NEN, exceto Zetsu). Efeito adicional: se falhar a Intimidação, o alvo ainda sofre -1 em seu próximo teste de concentração, percepção ou intuição (por distração sonora). Limite: 1 vez por turno.' },
            { nome: 'Harmonia de Aura', efeito: 'Ação de movimento. A vibração sonora dos tubos corporais ajuda o fluxo da aura. Enquanto o Gyudondond estiver emitindo sons ritmados (passivamente ou propositalmente), recebe +1 em testes de concentração em seus Hatsus. Perde o bônus se estiver em silêncio absoluto, surdo ou impedido de se mover.' },
            { nome: 'Sonoridade Instintiva', efeito: 'Possui sensibilidade especial a sons e vibrações: detecta movimentações próximas (até 5m) mesmo sem visão, ao sentir vibrações no ar ou no solo. Testes de Percepção baseados em audição e toque recebem +2. Em contrapartida, ataques sonoros (ou ruídos intensos) causam +2 de dano contra ele, por hipersensibilidade auditiva.' },
        ], fonte: "[3, 4]", categoria: "Humanos e Tribos" },
        { nome: "Imuchack", descricao: "Guerreiros gélidos.", aumento_atributo: { "FOR": 2, "CON": 1, "INT": -2 }, opcoes_caracteristica: [
            { nome: 'Resistência Glacial', efeito: 'Reduz todo o dano de frio ou gelo em 50% (inclusive dano de aura elemental). Nenhum teste de Resistência Física sofre penalidade por frio. Pode manter Ten ativo por +2 turnos adicionais em ambientes gelados naturais.' },
            { nome: 'Caça Aquática', efeito: "Nada sem penalidade de movimento dentro d'água e prende a respiração por Minutos = 1 + (CON × 2)." },
            { nome: 'Ritual de Maturidade', efeito: '+1 ponto permanente em FOR ou CON.' },
        ], fonte: "[3, 4]", categoria: "Humanos e Tribos" },
        // Clãs Especiais
        { nome: "Kurta", descricao: "Olhos Escarlates.", aumento_atributo: { "INT_ou_SAB": 2 }, caracteristicas: [
            { nome: 'Mudança Escarlate', efeito: '+1 em todos os atributos enquanto os olhos estiverem vermelhos. Testes de Intimidação, Intuição e Concentração têm vantagem. Ao conhecer NEN, ativa consumindo 10% de aura. Duração: rodadas iguais ao bônus de Sabedoria (mín. 1). Pode ser usado um número de vezes por dia igual à proficiência. Após a ativação, sofre 1 nível de Exaustão pelo esforço físico e mental.' },
            { nome: 'Caça Fascinante', efeito: 'Você pode ser procurado e caçado, caso descubram seus olhos e sua origem.' },
            { nome: 'Sofrimento Profundo', efeito: 'Seus olhos se tornam escarlates após um estresse mental extenuante: estar com menos de 20% de vida; sofrer dano psíquico além da metade da vida; estar Amedrontado/Assustado/Aterrorizado por quem já lhe causou +25% de dano; ou ver amigos próximos morrendo.' },
        ], fonte: "[5, 6]", categoria: "Clãs Especiais" },
        // Formigas Quimera
        {
            nome: "Formiga Quimera",
            descricao: "Sem Antecedentes. Ver Regra.",
            aumento_atributo: "Nenhum",
            fagogenese_options: ["Ave", "Mamífero", "Réptil/Anfíbio", "Aquático", "Inseto/Insectóide", "Bestas Mágicas"],
            caracteristicas: [
                { nome: "Arma natural", efeito: "Dano variado baseado na anatomia.", opcoes: ["Bico", "Cauda", "Chifres", "Espinhos", "Garras", "Presas (Mordida)", "Ferrão (Picada)", "Tentáculos/Cipós"] },
                { nome: "Corpo Adaptável", efeito: "Mudança corporal dramática ou adaptação ambiental.", opcoes: ["Metamorfose (Lagarta->Borboleta)", "Constituição Respiratória (Aéreo)", "Constituição Respiratória (Aquático)", "Corpo Mole (Resistência Impacto)"] },
                { nome: "Criatura de Cerco", efeito: "Dano crítico em construções e Constructos." },
                { nome: "Destreza animal", efeito: "Vantagem em testes de resistência de Destreza." },
                { nome: "Escudo Natural/Carapaça", efeito: "Resistência a tipos específicos de dano físico.", opcoes: ["Resistência a Corte", "Resistência a Perfuração", "Resistência a Impacto"] },
                { nome: "Evasão", efeito: "Manobra de fuga que adiciona +2 na Reação de Esquiva.", opcoes: ["Aérea", "Aquática", "Terrestre"] },
                { nome: "Investida", efeito: "Dano extra com movimento." },
                { nome: "Rasante", efeito: "Manobra de ataque aéreo sem receber AdO." },
                { nome: "Regeneração", efeito: "Recuperação gradual de Vida." },
                { nome: "Telepatia", efeito: "Comunicação entre espécies.", opcoes: ["Ativa (Inferior)", "Passiva (Superior)"] },
                { nome: "Tração Animal", efeito: "Capacidade de carga aumentada e/ou salto dobrado." },
                { nome: "Veneno/Peçonha", efeito: "Aplica veneno. Imune ao próprio veneno." }
            ],
            fonte: "[1, 2]",
            categoria: "Formigas Quimera"
        },
        // Modificados e Fantasia
        { nome: "Wormorfos", descricao: "Povo verme.", aumento_atributo: "Nenhum", caracteristicas: [
            { nome: 'Ecolocalização', efeito: 'Possui ecolocalização de 5m, não precisando depender dos sentidos de visão e audição quando submerso no solo.' },
            { nome: 'Deslocamento Subterrâneo', efeito: '9m comum e 4,5m subterrâneo.' },
        ], opcoes_caracteristica: [
            { nome: 'Corpo Malemolente', efeito: 'Resistência a dano de impacto/concussão (corpo menos rígido, adapta-se e "engloba" o impacto). Em contrapartida, sofre 1/4 (25%, arredondado para cima) a mais de dano perfurante ou cortante, por ter estrutura mais vulnerável a penetrações.' },
            { nome: 'Enterrada', efeito: 'Além de se submergir, pode puxar inimigos para o solo: usa "Agarrão/Puxão" contra a CA do alvo no lugar de um Teste Contestado. Em caso de sucesso, pode gastar a Ação Bônus para submergir puxando o alvo para o solo, aplicando as condições "Caído" e "Imóvel".' },
        ], fonte: "[5, 6]", categoria: "Modificados e Fantasia" },
        { nome: "Elfos e Meio-Elfos", descricao: "Herança feérica.", aumento_atributo: "Escolha +2", caracteristicas: [
            { nome: 'Visão na Penumbra', efeito: 'Enxerga na penumbra a até 18m no escuro. Sua percepção capta o fluxo vital de plantas e animais, permitindo detectar seres vivos mesmo através de folhagens densas, desde que não estejam ocultos por Zetsu.' },
        ], opcoes_caracteristica: [
            { nome: 'Pulsar Verde', efeito: 'Durante descansos ou meditações em ambientes naturais, recupera +1 ponto adicional de exaustão e reduz pela metade os efeitos de exaustão por clima, fome ou sede. Uma vez por combate, ganha +1 em qualquer teste de Resistência ou Reflexo até o final do turno.' },
            { nome: 'Fluxo Harmônico', efeito: 'Vantagem em testes de Percepção, Furtividade e Sobrevivência em ambientes naturais. Pode neutralizar/acalmar criaturas agressivas (teste de Carisma vs Sabedoria da criatura, 1x/missão).' },
            { nome: 'Expiração Vital', efeito: 'Vantagem em testes de resistência física contra venenos, toxinas e doenças.' },
        ], fonte: "[5, 6]", categoria: "Modificados e Fantasia" },
        { nome: "Meio-Orcs", descricao: "Guerreiros robustos.", aumento_atributo: { "FOR": 1, "CON": 1 }, caracteristicas: [
            { nome: 'Visão na Penumbra', efeito: 'Enxerga na penumbra a até 18m no escuro.' },
            { nome: 'Resistência Implacável', efeito: 'Quando reduzido a 0 pontos de vida sem morrer completamente, pode voltar para 1 ponto de vida. Utilizável um número de vezes por dia igual à sua proficiência.' },
        ], fonte: "[5, 6]", categoria: "Modificados e Fantasia" },
        { nome: "Anões", descricao: "Robustos.", aumento_atributo: { "CON": 2 }, caracteristicas: [
            { nome: 'Visão na Penumbra', efeito: 'Enxerga na penumbra a até 18m no escuro.' },
            { nome: 'Deslocamento', efeito: '7,5m.' },
        ], opcoes_caracteristica: [
            { nome: 'Resiliência Anã', efeito: 'Vantagem em testes de resistência contra toxinas e venenos, e resistência contra efeitos de fadiga ou envenenamento por aura.' },
            { nome: 'Estabilidade de Aura', efeito: 'Redução de 10% no custo para manter técnicas passivas (Ten constante, Gyo prolongado — gasto mínimo de 5%).' },
            { nome: 'Instinto de Forja', efeito: '+2 em testes relacionados à criação, manutenção ou modificação de equipamentos (mesmo por meio de Hatsu). Identifica o equilíbrio de aura em objetos sem precisar de Gyo.' },
        ], fonte: "[7]", categoria: "Modificados e Fantasia" },
        { nome: "Draconatos", descricao: "Herança dragão.", aumento_atributo: "Escolha +2", caracteristicas: [
            { nome: 'Resistência Ancestral', efeito: 'Resistência ao elemento ligado à cor do seu ancestral dracônico (ver tabela do manual: Azul/Bronze/Cobre-Elétrico ou Ácido, Branco-Frio, Latão/Ouro/Vermelho-Fogo, Negro-Ácido, Prata-Elétrico, Verde-Veneno).' },
            { nome: 'Arma de Sopro', efeito: 'Ação Principal: ataque em área, TR = 10 + CON + Proficiência. Dano 2d6 num fracasso (metade num sucesso); 3d6 no 6º nível; 4d6 no 11º nível. Formato e atributo do TR variam pela cor do ancestral (linha 1,5m/9m com TR de DES, ou cone de 4,5m com TR de DES/CON).' },
        ], fonte: "[7]", categoria: "Modificados e Fantasia" },
        { nome: "Halflings", descricao: "Pequenos e sortudos.", aumento_atributo: { "DES": 1, "INT": 2 }, caracteristicas: [
            { nome: 'Tamanho Pequeno', efeito: 'Deslocamento de 7,5m.' },
        ], opcoes_caracteristica: [
            { nome: 'Sortudo', efeito: 'Quando obtiver um 1 natural em uma jogada de ataque, teste de habilidade ou teste de resistência, pode rolar novamente e deve usar o novo resultado (1x por dia/sessão).' },
            { nome: 'Bravura', efeito: 'Vantagem em testes de resistência contra ficar Amedrontado/Intimidado.' },
            { nome: 'Agilidade Halfling', efeito: 'Pode mover-se através do espaço de qualquer criatura de tamanho maior que o seu.' },
        ], fonte: "Extra", categoria: "Modificados e Fantasia" },
        { nome: "Gnomos", descricao: "Inventores.", aumento_atributo: "Escolha +2", caracteristicas: [
            { nome: 'Tamanho Pequeno', efeito: 'Deslocamento de 7,5m.' },
            { nome: 'Visão na Penumbra', efeito: 'Enxerga na penumbra a até 18m no escuro.' },
        ], opcoes_caracteristica: [
            { nome: 'Percepção Pequenina', efeito: 'Vantagem em testes de Percepção e Análise de Aura.' },
            { nome: 'Esperteza Gnômica', efeito: 'Vantagem em todos os testes de resistência de Inteligência, Sabedoria e Carisma contra Hatsu.' },
            { nome: 'Tamanho ao Meu Favor', efeito: '+2 em testes de Esquiva; -1 em testes de Força física pura (empurrar, puxar ou levantar algo pesado).' },
        ], fonte: "Extra", categoria: "Modificados e Fantasia" },
        { nome: "Golias", descricao: "Gigantes de pedra.", aumento_atributo: "Escolha +2", caracteristicas: [
            { nome: 'Tamanho Médio', efeito: 'Deslocamento de 9m.' },
        ], opcoes_caracteristica: [
            { nome: 'Resistência de Pedra', efeito: 'Após receber um dano, reduz à metade o dano de impacto, perfurante ou cortante recebido — um número de vezes por dia igual à sua proficiência.' },
            { nome: 'Alvo Destroçado', efeito: 'Usa FOR em vez de DES para calcular a precisão em ataques de arremesso manual com armas.' },
            { nome: 'Corpo de Pedra', efeito: 'Vantagem em testes de resistência contra fadiga, frio e calor.' },
        ], fonte: "Extra", categoria: "Modificados e Fantasia" },
        // Tecnológicos e Sobrenaturais
        { nome: "Neans", descricao: "Andróides.", aumento_atributo: "Varia", caracteristicas: [
            { nome: 'Tamanho e Deslocamento', efeito: 'Tamanho de Miúdo até Grande. Deslocamento igual a 2 tipos diferentes de movimento, dependendo de sua "programação".' },
            { nome: 'Atualização de Disco Rígido', efeito: 'Pode alterar no início de cada dia os pontos de atributo que recebe, enquanto reavalia e limpa dados de seu "núcleo-processador e disco rígido" na medida que evolui.' },
            { nome: 'Curto Circuito', efeito: 'Não fica exausto biologicamente, mas recebe a mesma condição ao entrar em curto-circuito por dano elétrico.' },
        ], fonte: "[8, 9]", categoria: "Tecnológicos e Sobrenaturais" },
        { nome: "Vampiros", descricao: "Seres noturnos.", aumento_atributo: { "INT": 2, "Físico": 1 }, caracteristicas: [
            { nome: 'Tamanho e Deslocamento', efeito: 'Tamanho Médio. Deslocamento de 9m comum e 3m planar (aumenta em 3m para cada casta que sobe: Vampiro, Lorde Vampiro, Conde Vampiro, Imperador Vampiro).' },
            { nome: 'Sugar Aura', efeito: 'Após um ataque de mordida bem-sucedido, pode gastar a Ação Bônus para o alvo rolar um TR de CON (CD = 10 + CON + Prof. do vampiro). Se falhar, o vampiro rouba 10% da aura dele, +10% para cada 5 pontos de diferença na falha.' },
            { nome: 'Exposição Solar', efeito: 'Após 2 rodadas sob a luz do sol, sofre -5 na CA até sair do contato com a luz. Aparições durante o dia em locais protegidos aplicam só -2 na CA.' },
        ], fonte: "[8, 9]", categoria: "Tecnológicos e Sobrenaturais" },
        { nome: "Djins", descricao: "Nen Post-Mortem.", aumento_atributo: "Escolha +2", caracteristicas: [
            { nome: 'Interpretação Travessa/Trapaceira', efeito: 'Uma vez por dia/cena/missão/semana, usuários de NEN podem rolar um dado aleatório entre a quantidade de suas Restrições/Condições para ignorar a que for sorteada naquela ativação. Regra geral: a duração do Hatsu escolhido precisa ser "Instantânea"; para os demais critérios, consulte seu mestre após a definição completa do Hatsu.' },
        ], fonte: "Extra", categoria: "Tecnológicos e Sobrenaturais" },
        // Raças Incomuns
        { nome: "Bugbears", descricao: "Brutais.", aumento_atributo: { "FOR": 2, "DES": 1 }, caracteristicas: [
            { nome: 'Visão no Escuro', efeito: 'Enxerga na penumbra a até 18m como se fosse luz plena, e no escuro como se fosse penumbra.' },
        ], opcoes_caracteristica: [
            { nome: 'Ataque Surpresa', efeito: 'Ao surpreender um alvo e acertá-lo no primeiro ataque do combate, causa 2d6 de dano extra e ataca com vantagem (por estar em furtividade). Só uma vez por alvo combatido.' },
            { nome: 'Instinto Adaptativo', efeito: 'Após três rodadas lutando contra o mesmo oponente, ganha +1 de acerto contra aquele alvo específico.' },
            { nome: 'Percepção Instintiva', efeito: 'Uma vez por combate, ao ser alvo de um ataque surpresa (ou de uma técnica oculta de Nen), pode reagir automaticamente gastando 2 reações em vez de precisar de 1 disponível normalmente.' },
            { nome: 'Pressão de Predador', efeito: 'Ao ativar Ren, causa um efeito intimidador mesmo sem querer: teste contestado de Intimidação com vantagem para o Bugbear; se o alvo falhar, fica intimidado até o final da rodada (contra animais/iniciantes pode causar Amedrontado). Usável um número de vezes por dia igual à proficiência.' },
        ], fonte: "Extra", categoria: "Raças Incomuns" },
        { nome: "Dahllans", descricao: "Meio-Dríades.", aumento_atributo: { "SAB": 4, "INT": -1, "PRE": -1 }, caracteristicas: [
            { nome: 'Visão no Escuro', efeito: 'Enxerga na penumbra a até 18m como se fosse luz plena, e no escuro como se fosse penumbra.' },
        ], opcoes_caracteristica: [
            { nome: 'Empatia Natural', efeito: 'Testes sociais de Persuasão e Intuição recebem +1 contra seres conscientes. Sente emoções superficiais de seres vivos tocados ou em interação direta, desde que não estejam em Zetsu total — uma forma primitiva de leitura emocional, sem invadir a mente.' },
            { nome: 'Dr. Dolittle', efeito: 'Capaz de entender e falar com animais, podendo conversar, pedir informações ou apenas irritá-los. Insetos, animais terrestres, marinhos e bestas mágicas se encaixam, desde que possuam INT acima de 0.' },
        ], fonte: "Extra", categoria: "Raças Incomuns" },
        { nome: "Firbolgs", descricao: "Guardiões.", aumento_atributo: { "SAB": 2, "FOR": 1 }, caracteristicas: [
            { nome: 'Passo Oculto', efeito: 'Em ambiente de natureza (florestas e afins), pode usar Ação Bônus + movimento para se "transportar" de uma árvore/arbusto a outra sem ser percebido, em até 12m. Usável por dia um número de vezes igual ao modificador de Sabedoria.' },
        ], fonte: "Extra", categoria: "Raças Incomuns" },
        { nome: "Goblins", descricao: "Maliciosos.", aumento_atributo: "Escolha +2", caracteristicas: [
            { nome: 'Visão no Escuro', efeito: 'Enxerga na penumbra a até 9m como se fosse luz plena, e no escuro como se fosse penumbra.' },
            { nome: 'Fúria do Pequeno (Nanico)', efeito: 'Ao causar dano a uma criatura maior que você (ataque ou Hatsu), pode causar dano adicional igual à sua proficiência somada ao seu nível de personagem. Após usar, só pode usar de novo após terminar um descanso.' },
        ], fonte: "Extra", categoria: "Raças Incomuns" }
    ],
    // rev. Manual (Enciclopédia de Raças) — "Esforço no lugar de talento" (Humano Comum): o Humano
    // pode abrir mão de nada e escolher UMA característica (não o bônus de atributo) de uma destas
    // 6 raças. Estrutura separada da `racas` acima para não interferir em quem joga essas raças
    // diretamente (cujas entradas em `racas` já têm suas próprias — e incompletas — listas de traço).
    esforcoRacas: {
        'Fanalis': {
            bonus: '+4 FOR ou CON e -2 nos demais atributos (bônus NÃO concedido ao Humano — só a característica)',
            opcoes: [
                { nome: 'Instinto Predatório', efeito: "Quando um inimigo o atinge com um ataque corpo a corpo, você pode usar sua reação para atacar desarmado ou com arma leve corpo a corpo imediatamente contra o agressor, com os benefícios de um contra-ataque (mas não os malefícios). 1x/dia; ao final da rodada, ganha 1 de exaustão. Não funciona se o oponente estiver furtivo." },
                { nome: 'Fúria Muscular', efeito: 'Quando seu PV cai abaixo de 20%, entra em vigor explosivo por 1 minuto: +2 em jogadas de ataque corpo a corpo e +1d6 de dano adicional em ataques físicos. Após o efeito, ganha 1 nível de exaustão.' },
                { nome: 'Pele de Ferro', efeito: 'Uma vez por dia, como reação, reduz à metade o dano de um ataque corpo a corpo que o acertaria.' },
            ]
        },
        'Imuchackk': {
            bonus: '+2 FOR, +1 CON e -2 INT (bônus NÃO concedido ao Humano — só a característica)',
            opcoes: [
                { nome: 'Resistência Glacial', efeito: 'Reduz todo o dano de frio ou gelo em 50% (inclusive dano de aura elemental). Nenhum teste de Resistência Física sofre penalidade por frio. Pode manter Ten ativo por +2 turnos adicionais em ambientes gelados naturais.' },
                { nome: 'Caça Aquática', efeito: "Nada sem penalidade de movimento dentro d'água e prende a respiração por Minutos = 1 + (CON × 2)." },
                { nome: 'Ritual de Maturidade', efeito: '+1 ponto permanente em FOR ou CON.' },
            ]
        },
        'Elfo': {
            bonus: '+2 INT ou SAB e +1 DES (bônus NÃO concedido ao Humano — só a característica)',
            opcoes: [
                { nome: 'Pulsar Verde', efeito: 'Durante descansos ou meditações em ambientes naturais, recupera +1 ponto adicional de exaustão e reduz pela metade os efeitos de exaustão por clima, fome ou sede. Uma vez por combate, ganha +1 em qualquer teste de Resistência ou Reflexo até o final do turno.' },
                { nome: 'Fluxo Harmônico', efeito: 'Vantagem em testes de Percepção, Furtividade e Sobrevivência em ambientes naturais. Pode neutralizar/acalmar criaturas agressivas (teste de Carisma vs Sabedoria da criatura, 1x/missão).' },
                { nome: 'Expiração Vital', efeito: 'Vantagem em testes de resistência física contra venenos, toxinas e doenças.' },
            ]
        },
        'Anão': {
            bonus: '+2 CON (bônus NÃO concedido ao Humano — só a característica)',
            opcoes: [
                { nome: 'Resiliência Anã', efeito: 'Vantagem em testes de resistência contra toxinas e venenos, e resistência contra efeitos de fadiga ou envenenamento por aura.' },
                { nome: 'Estabilidade de Aura', efeito: 'Redução de 10% no custo para manter técnicas passivas (Ten constante, Gyo prolongado — gasto mínimo de 5%).' },
                { nome: 'Instinto de Forja', efeito: '+2 em testes relacionados à criação, manutenção ou modificação de equipamentos (mesmo por meio de Hatsu). Identifica o equilíbrio de aura em objetos sem precisar de Gyo.' },
            ]
        },
        'Gnomo': {
            bonus: '+2 DES ou INT (bônus NÃO concedido ao Humano — só a característica)',
            opcoes: [
                { nome: 'Percepção Pequenina', efeito: 'Vantagem em testes de Percepção e Análise de Aura.' },
                { nome: 'Esperteza Gnômica', efeito: 'Vantagem em todos os testes de resistência de Inteligência, Sabedoria e Carisma contra Hatsu.' },
                { nome: 'Tamanho ao Meu Favor', efeito: '+2 em testes de Esquiva; -1 em testes de Força física pura (empurrar, puxar ou levantar algo pesado).' },
            ]
        },
        'Golias': {
            bonus: '+2 FOR ou CON (bônus NÃO concedido ao Humano — só a característica)',
            opcoes: [
                { nome: 'Resistência de Pedra', efeito: 'Após receber um dano, reduz à metade o dano de impacto, perfurante ou cortante recebido — um número de vezes por dia igual à sua proficiência.' },
                { nome: 'Alvo Destroçado', efeito: 'Usa FOR em vez de DES para calcular a precisão em ataques de arremesso manual com armas.' },
                { nome: 'Corpo de Pedra', efeito: 'Vantagem em testes de resistência contra fadiga, frio e calor.' },
            ]
        },
    },
    // rev. Manual (Enciclopédia de Raças, seção "Formigas Quimera") — referências prontas de F.Q.
    // adaptadas de bestas comuns, agrupadas pela mesma categoria de `fagogenese_options` da raça
    // acima. `deslocamentoTipo`/`deslocamentoValor` vêm do deslocamento real da criatura no livro
    // (voo/escalada/aquático substituem ou complementam o terrestre padrão de 9m); `tracosSugeridos`
    // aponta para IDs de `caracteristicas`/`opcoes` já existentes na raça Formiga Quimera — são só
    // sugestões pré-marcadas na criação, o jogador pode trocar livremente. "Bestas Mágicas" não tem
    // referências prontas no livro (usa só o menu de características livre).
    fqPresets: {
        'Ave': [
            { nome: 'Águia', desloc: '10,5m (Voo) / 9m Terrestre', deslocamentoTipo: 'voo', deslocamentoValor: 10.5, tracosSugeridos: [{ nome: 'Arma natural', opcao: 'Bico' }, { nome: 'Rasante' }] },
            { nome: 'Beija-flor', desloc: '7,5m (Voo) / 3m Terrestre', deslocamentoTipo: 'voo', deslocamentoValor: 7.5, tracosSugeridos: [{ nome: 'Evasão', opcao: 'Aérea' }] },
            { nome: 'Condor/Urubu', desloc: '12m (Voo) / 9m Terrestre', deslocamentoTipo: 'voo', deslocamentoValor: 12, tracosSugeridos: [{ nome: 'Evasão', opcao: 'Aérea' }] },
        ],
        'Mamífero': [
            { nome: 'Coelho', desloc: '10,5m Terrestre', deslocamentoTipo: 'terrestre', deslocamentoValor: 10.5, tracosSugeridos: [{ nome: 'Destreza animal' }] },
            { nome: 'Elefante', desloc: '7,5m Terrestre', deslocamentoTipo: 'terrestre', deslocamentoValor: 7.5, tracosSugeridos: [{ nome: 'Tração Animal' }, { nome: 'Escudo Natural/Carapaça', opcao: 'Resistência a Impacto' }] },
            { nome: 'Guepardo', desloc: '12m Terrestre', deslocamentoTipo: 'terrestre', deslocamentoValor: 12, tracosSugeridos: [{ nome: 'Destreza animal' }] },
            { nome: 'Leão', desloc: '9m Terrestre', deslocamentoTipo: 'terrestre', deslocamentoValor: 9, tracosSugeridos: [{ nome: 'Arma natural', opcao: 'Presas (Mordida)' }, { nome: 'Escudo Natural/Carapaça', opcao: 'Resistência a Corte' }] },
            { nome: 'Lobo', desloc: '9m Terrestre', deslocamentoTipo: 'terrestre', deslocamentoValor: 9, tracosSugeridos: [{ nome: 'Arma natural', opcao: 'Presas (Mordida)' }] },
            { nome: 'Macaco', desloc: '9m (Escalada)', deslocamentoTipo: 'escalada', deslocamentoValor: 9, tracosSugeridos: [{ nome: 'Destreza animal' }, { nome: 'Corpo Adaptável', opcao: 'Corpo Mole (Resistência Impacto)' }] },
            { nome: 'Rinoceronte', desloc: '9m Terrestre', deslocamentoTipo: 'terrestre', deslocamentoValor: 9, tracosSugeridos: [{ nome: 'Investida' }, { nome: 'Tração Animal' }] },
            { nome: 'Tatu', desloc: '7,5m Terrestre (+9m Subterrâneo)', deslocamentoTipo: 'terrestre', deslocamentoValor: 7.5, tracosSugeridos: [{ nome: 'Escudo Natural/Carapaça', opcao: 'Resistência a Impacto' }, { nome: 'Investida' }] },
        ],
        'Réptil/Anfíbio': [
            { nome: 'Camaleão', desloc: '9m Terrestre', deslocamentoTipo: 'terrestre', deslocamentoValor: 9, tracosSugeridos: [{ nome: 'Regeneração' }] },
            { nome: 'Cobra', desloc: '9m Terrestre', deslocamentoTipo: 'terrestre', deslocamentoValor: 9, tracosSugeridos: [{ nome: 'Escudo Natural/Carapaça', opcao: 'Resistência a Corte' }] },
            { nome: 'Sapo', desloc: '9m Terrestre', deslocamentoTipo: 'terrestre', deslocamentoValor: 9, tracosSugeridos: [{ nome: 'Corpo Adaptável', opcao: 'Constituição Respiratória (Aquático)' }, { nome: 'Veneno/Peçonha' }] },
            { nome: 'Tartaruga', desloc: '6m (Nado)', deslocamentoTipo: 'aquatico', deslocamentoValor: 6, tracosSugeridos: [{ nome: 'Escudo Natural/Carapaça', opcao: 'Resistência a Impacto' }] },
        ],
        'Aquático': [
            { nome: 'Baleia', desloc: '9m (Nado) / 9m Terrestre', deslocamentoTipo: 'aquatico', deslocamentoValor: 9, tracosSugeridos: [{ nome: 'Tração Animal' }] },
            { nome: 'Lagosta', desloc: '9m (Nado) / 9m Terrestre', deslocamentoTipo: 'aquatico', deslocamentoValor: 9, tracosSugeridos: [{ nome: 'Escudo Natural/Carapaça', opcao: 'Resistência a Corte' }] },
            { nome: 'Polvo', desloc: '9m (Nado) / 9m Terrestre + Escalada sem teste', deslocamentoTipo: 'aquatico', deslocamentoValor: 9, tracosSugeridos: [{ nome: 'Arma natural', opcao: 'Tentáculos/Cipós' }] },
            { nome: 'Tubarão', desloc: '12m (Nado) / 9m Terrestre', deslocamentoTipo: 'aquatico', deslocamentoValor: 12, tracosSugeridos: [{ nome: 'Arma natural', opcao: 'Presas (Mordida)' }] },
        ],
        'Inseto/Insectóide': [
            { nome: 'Aranha', desloc: '9m (Escalada) / 9m Terrestre', deslocamentoTipo: 'escalada', deslocamentoValor: 9, tracosSugeridos: [{ nome: 'Arma natural', opcao: 'Tentáculos/Cipós' }] },
            { nome: 'Besouro Bombardeiro', desloc: '9m Terrestre / 3m (Voo)', deslocamentoTipo: 'voo', deslocamentoValor: 3, tracosSugeridos: [{ nome: 'Escudo Natural/Carapaça', opcao: 'Resistência a Impacto' }] },
            { nome: 'Escorpião', desloc: '9m Terrestre', deslocamentoTipo: 'terrestre', deslocamentoValor: 9, tracosSugeridos: [{ nome: 'Veneno/Peçonha' }, { nome: 'Escudo Natural/Carapaça', opcao: 'Resistência a Perfuração' }] },
            { nome: 'Mosquito', desloc: '9m Terrestre / 6m (Voo)', deslocamentoTipo: 'voo', deslocamentoValor: 6, tracosSugeridos: [{ nome: 'Evasão', opcao: 'Aérea' }, { nome: 'Arma natural', opcao: 'Ferrão (Picada)' }] },
        ],
        'Bestas Mágicas': [],
    },
    antecedentes: [
        { nome: "Amigo dos Animais", descricao: "Pessoas que se importam com o equilíbrio da natureza, mas que também adoram um desafio, andam pelas florestas e pântanos buscando encontrar criaturas fantásticas e desconhecidas. Por outro lado, muitos amigos dos animais são simplesmente amados pela natureza como se fizessem parte dela.", proficiencias: "Escolha um Kit dentre os recebidos e Lidar com Animais e Natureza", equipamento: ["Qualquer arma simples", "Qualquer arma simples", "Kit de Caça e Rastreio de Criaturas ou Kit Médico"], caracteristicas: [{nome: "Habitat Natural", efeito: "Animais e Feras (inclusive hostis) normalmente o consideram outra criatura não hostil. Seus companheiros são tratados como membros aliados do seu bando, desde que não atuem de forma hostil."}, {nome: "Tarzan/Jane", efeito: "De alguma forma você se acostumou com a linguagem de animais e feras. Ao passar um minuto interagindo com uma criatura não hostil você pode identificar alguma informação que ela já tenha conhecimento sobre o ambiente ou uma outra criatura."}, {nome: "Companheiro Inabalável", efeito: "Você tem um companheiro que te concede a Ação 'Ajuda' no turno dele. Ele te entende e obedece comandos simples."}] },
        { nome: "Aristocrata", descricao: "Pessoas que entendem de riqueza, poder e privilégios. Mas não só entendem, elas desfrutam e estão acostumadas a isso. Através de algum título de nobreza, sua família exerce algum tipo de influência política significativa.", proficiencias: "História e Religião", equipamento: ["Celular ou Câmera", "Computador", "Mochila 3 (Mala)", "Qualquer arma simples"], caracteristicas: [{nome: "Posição Privilegiada", efeito: "Você é bem-vindo na alta sociedade e as pessoas assumem que você tem o direito de estar onde está. As pessoas comuns fazem todos os esforços para acomodá-lo e evitar seu desprazer."}, {nome: "Mauricinho / Patricinha", efeito: "Você recebe toda semana uma quantia correspondente aos recursos financeiros de sua família de acordo com a tabela ao rolar 1d4."}] },
        { nome: "Artista", descricao: "Pessoas com as mais variadas capacidades de entretenimento se aventuram no mundo artístico para realizar seus sonhos vivendo daquilo que amam ou buscando alcançar fama e dinheiro.", proficiencias: "Kit de Ferramenta de Ofício e escolha 3 dentre: Acrobacia, Atuação, Intuição ou Prestidigitação", equipamento: ["Mala de Roupas ou Mochila Comum/Maleta", "Câmera ou Celular", "Kit de Ferramentas de Ofício"], caracteristicas: [{nome: "Tudo no @", efeito: "Comerciantes que negociam com você reconhecem seu trabalho como artista, você tem chance (50%) de pagar suas compras com merchandising."}, {nome: "Virando a Cadeira", efeito: "Apresentar sua arte às pessoas antes de conversar ou negociar, faz com que fiquem fascinadas por você e tenham uma inclinação a concordar com sua opinião. Vantagem em testes de Carisma."}] },
        { nome: "Assassino", descricao: "Assassinos famosos como a família Zoldyck e ainda outros, desenvolvem habilidades próprias para sua profissão e, com isso, se tornam peritos naquilo que fazem. A arte de matar de forma rápida.", proficiencias: "Escolha um Kit dentre os recebidos e Acrobacia e Furtividade", equipamento: ["Adaga/Faca", "Veneno Variante: 1 frasco", "Pochete de Perna", "Kit de disfarce ou Kit de Falsificação"], caracteristicas: [{nome: "Eco do Ritmo", efeito: "Se concentrar em seu turno completo projeta um padrão hipnótico, fazendo com que todas as criaturas hostis tenham desvantagem em jogadas de ataque direcionadas a você."}, {nome: "Sumidão", efeito: "Vantagem em todos os testes de furtividade de qualquer natureza e não é descoberto ao realizar um ataque enquanto se está furtivo."}, {nome: "Máquina de Matar", efeito: "Dano dobrado (nos dados) em ataques realizados enquanto se está oculto/furtivo."}] },
        { nome: "Caçador de Feras", descricao: "Nesse mundo existem diversas criaturas desconhecidas e hostis que se reproduzem nas sombras enquanto sobrepujam habitat naturais de outras criaturas.", proficiencias: "Escolha um Kit dentre os recebidos e Natureza e Sobrevivência", equipamento: ["Espingarda Carregada ou Tazer", "Kit de Caça e Rastreio de Criaturas ou Kit Antídoto", "Qualquer arma simples ou Marcial e Rede"], caracteristicas: [{nome: "Temos que Pegar!", efeito: "Vantagem em todos os testes relacionados a rastrear feras naturais e bestas mágicas (inclusive bestas de NEN)."}, {nome: "Desbravador", efeito: "Você recebe +2 em sobrevivência e anula qualquer penalidade de sobrevivência não causadas por Hatsus."}] },
        { nome: "Cientista", descricao: "Após muito estudo e dedicação, começam a arriscar a vida também no campo experimental para comprovar suas teorias e hipóteses.", proficiencias: "Escolha 2 perícias com Kits e 3 dentre: História, Investigação, Medicina, Natureza, Prestidigitação, Religião ou Sobrevivência.", equipamento: ["Qualquer arma simples", "1 Mochila Comum/Maleta", "Kit Antídoto ou Kit Médico", "Kit de Armas ou Kit Forense ou Kit de Hacker"], caracteristicas: [{nome: "Explorar Fraqueza", efeito: "O personagem pode utilizar sua ação principal para analisar o oponente ou situação tendo vantagem no próximo ataque contra um inimigo ou teste baseado em inteligência."}, {nome: "Mestre do Planejamento", efeito: "Ao utilizar um item / kit escolhido no antecedente, você ganha um 1d6 para rolar em qualquer jogada ou teste cabível 3 vezes por dia."}] },
        { nome: "Criminoso", descricao: "Essas pessoas normalmente vivem à margem da lei, desprezando e quebrando os regulamentos da sociedade.", proficiencias: "Escolha um Kit dentre os recebidos e Enganação e Furtividade", equipamento: ["Qualquer arma simples ou Marcial", "1 Pochete", "Item do Tipo de Criminoso (Cleptomaníaco, Estelionatário, etc)"], caracteristicas: [{nome: "Cleptomaníaco", efeito: "Inicia com celular roubado e kit de ferramentas de ofício."}, {nome: "Estelionatário", efeito: "Acesso a kits de falsificação ou disfarce para golpes."}, {nome: "Político Corrupto", efeito: "Possui informações privilegiadas (Pen-Drive) para manipular poder e influência."}, {nome: "Traficante", efeito: "Inicia com recursos financeiros de vendas ilícitas e contatos de fornecedores."}] },
        { nome: "Discípulo", descricao: "Uma pessoa que é orientada por um mestre e normalmente continua seguindo suas orientações. Dependendo do mestre o discípulo pode se desenvolver em áreas diferentes a partir de suas aptidões.", proficiencias: "Kit de Ferramenta de Ofício e Escolha 3 perícias quaisquer", equipamento: ["Celular com contato ou anotações de seu mestre", "Qualquer arma simples ou Marcial", "Kit de Ferramentas de Ofício"], caracteristicas: [{nome: "Abre-te Sésamo", efeito: "Você consegue acessar alguns lugares ou pessoas e informações a partir da fama do seu mestre e da credibilidade que o nome lhe confere."}, {nome: "Mateus 28.18-20", efeito: "Seu mestre supostamente morreu ou desapareceu, porém ele lhe concedeu um ensinamento, poder, item, equipamento ou marca que te permite continuar sua história."}] },
        { nome: "Guarda Costas", descricao: "Arduamente treinados para trabalhos físicos, guarda-costas podem ser pessoas dispostas a fazer um trabalho perigoso por dinheiro.", proficiencias: "Atletismo e Intimidação", equipamento: ["Pistola", "Qualquer arma simples ou Marcial"], caracteristicas: [{nome: "Artista Marcial", efeito: "Você treinou técnicas e desenvolveu seu corpo ao máximo para o combate corpo-a-corpo. Seus golpes desarmados causam 1d6 no lugar de 1d4."}, {nome: "Horário de Trabalho", efeito: "Você consegue escolher uma pessoa para manter sua atenção de forma constante. Você tem vantagem e +2 em jogadas de percepção para encontrar essa pessoa."}] },
        { nome: "Líder", descricao: "Você é uma pessoa que procura mudar a sociedade ao seu redor jogando na arena da política, pessoas e personalidades.", proficiencias: "Escolha três entre Enganação, História, Investigação ou Persuasão", equipamento: ["1 pílula de Hemoglobina", "1 pílula de Hemoglobina variante", "Qualquer arma simples", "Qualquer outro Kit"], caracteristicas: [{nome: "Presença de Liderança", efeito: "Sua presença notável e inspiradora concede 1d4 (grau básico) que pode ser utilizado em qualquer jogada de seus aliados (cada um) até o fim do dia."}] },
        { nome: "Marinheiro", descricao: "Você navegou em um navio pelo mar durante anos, enfrentando poderosas tormentas e monstros abissais.", proficiencias: "Atletismo e Percepção", equipamento: ["Corrente Pesada ou Rede", "Qualquer arma simples ou Marcial"], caracteristicas: [{nome: "Grande Herói da Marinha", efeito: "Você não gasta passagem em navios, jatos, aviões e dirigíveis. Possui Documento de patente e Experiência de Convés."}, {nome: "Imperador do Mar", efeito: "Buscando mais poder você ouviu falar de NEN. Possui Experiência de Convés, Pistola ou Mosquete, Arma simples ou Marcial e Relógio à prova d'água."}] },
        { nome: "Mentalista", descricao: "Conhecedores do funcionamento da mente, mentalistas são profissionais que trabalham com a realidade do pensamento ou com a ilusão.", proficiencias: "Escolha um Kit dentre os recebidos e Enganação ou Persuasão e Intuição", equipamento: ["Qualquer arma simples", "Kit de Falsificação ou Kit de Ferramenta de Ofício"], caracteristicas: [{nome: "Perceptivo", efeito: "+2 em testes de Percepção."}, {nome: "Referência Bibliográfica", efeito: "Possui vantagem em todos os testes de Carisma contra humanoides com inteligência igual ou superior a Modificador 0."}] },
        { nome: "Negociante", descricao: "Indivíduos acostumados a lidar com o público e, por isso, possuem facilidade na oratória e na persuasão.", proficiencias: "Atuação, Persuasão e Prestidigitação", equipamento: ["Qualquer equipamento dentro do orçamento de 2.000 $", "1 Mala de Roupas"], caracteristicas: [{nome: "Camelô", efeito: "Quando vender qualquer item seu usado, você consegue vendê-lo com o custo oficial, desde que esteja funcional."}, {nome: "Pechincheiro", efeito: "Você consegue comprar qualquer item com desconto de 30% do valor de mercado (exceto armas de fogo e itens místicos)."}] },
        { nome: "Ninja", descricao: "Esgueirando-se na noite ou no meio da multidão, submetendo seus corpos à torturas para acostumarem-se com a dor e aplicando técnicas nunca antes vistas.", proficiencias: "Escolha um Kit dentre os recebidos e Acrobacia ou Atletismo e Furtividade", equipamento: ["Armas Ninja Variadas", "Kit de disfarce ou Kit de Falsificação", "Explosivos Ninja", "Qualquer arma simples ou Marcial"], caracteristicas: [{nome: "Furtividade Superior", efeito: "Vantagem em testes de furtividade de qualquer natureza."}, {nome: "Jutsu: Clone das Sombras", efeito: "Cria um clone sólido. 5/5 PV, mesmas características sem NEN. Pode usar ação bônus para comandar clones."}, {nome: "Jutsu: Substituição", efeito: "Reação para fuga rápida com CA +5 e chance de aparecer em até 3m de onde estava."}] },
        { nome: "Órfão", descricao: "Você cresceu nas ruas, sozinho, órfão e pobre. Você não tinha ninguém para cuidar de você ou te alimentar, então, aprendeu a se virar sozinho.", proficiencias: "Escolha 2 perícias com Kits recebidos. Recebe ainda Furtividade e Intuição ou Prestidigitação", equipamento: ["Kit de Disfarce", "Kit de Ferramentas de Ofício ou Kit de Armas", "Qualquer arma simples"], caracteristicas: [{nome: "Segredos da Cidade", efeito: "Você conhece os padrões secretos e o fluxo das cidades. Quando não em combate, você e companheiros podem viajar com o dobro da velocidade."}, {nome: "Zé-Pequeno", efeito: "Vantagem em todos os testes de Carisma quando se tratam de assuntos, pessoas e temas relacionados à máfia e ao conhecimento do submundo."}, {nome: "Insignificante", efeito: "Os inimigos tendem a te ignorar se você não fizer nada que os ameace e nem for o foco inicial de um conflito."}] },
        { nome: "Recluso", descricao: "Você viveu em reclusão – ou em uma comunidade isolada como um monastério ou completamente sozinho – por um período importante da sua vida.", proficiencias: "Escolha 1 perícia com Kit recebido e Intuição, Medicina e Religião", equipamento: ["Qualquer arma simples ou Marcial", "Kit de Armas ou Kit de Caça e Rastreio de Criaturas"], caracteristicas: [{nome: "Monge", efeito: "Vantagem em qualquer teste de constituição. Treinou técnicas corporais para o combate desarmado. Seus golpes desarmados causam 1d6 no lugar de 1d4."}, {nome: "Escravo", efeito: "Resistente a intimidação com ou sem aura. Pessoas com posição de autoridade alheias a você tem desvantagem em qualquer teste de carisma que não lhe beneficie."}] },
        { nome: "Soldado", descricao: "A guerra sempre esteve na vida de soldados. Treinando desde jovem, estudando o uso das armas e armaduras, aprendendo técnicas básicas de sobrevivência.", proficiencias: "Escolha 1 perícia com Kit recebido e Atletismo e Intimidação ou Sobrevivência", equipamento: ["Qualquer arma simples ou Marcial", "Kit de Armas ou Kit de Caça e Rastreio de Criaturas", "1 Mala de Roupas ou Mochila Comum/Maleta"], caracteristicas: [{nome: "Batedor", efeito: "Acostumado a abrir caminho para investigar planos do inimigo (Vantagem em Investigação e Furtividade quando estiver sozinho ou 20 metros separado do grupo)."}, {nome: "Médico de Combate", efeito: "Conhece procedimento que impede malefícios das pílulas de hemoglobina e suas variações e consegue aplicar em uma pessoa por dia."}, {nome: "Atirador de Elite", efeito: "Atacar alvos além da distância normal não impõe desvantagem. Ataques ignoram meia cobertura e três-quartos."}] },
        { nome: "Agente de Saúde", descricao: "Um amor pela saúde dos outros, ou ainda um compromisso com a vida (seja por promessa ou dinheiro) domina todos dessa origem.", proficiencias: "Kit Médico ou Antídoto e Medicina e Percepção", equipamento: ["Qualquer arma simples", "Kit Médico", "Kit Antídoto ou 3 pílulas de Hemoglobina variante"], caracteristicas: [{nome: "Técnica Medicinal", efeito: "Sempre que cura um personagem, você adiciona seu INTx2 no total de PV curados."}, {nome: "Primeiros Socorros", efeito: "+3 em testes para estabilizar outros personagens. Aumenta o proveito do Kit de primeiros socorros."}, {nome: "Médico Experimental", efeito: "Pode fazer qualquer antídoto com kit de primeiros socorros e algum item da natureza ao redor."}] },
        { nome: "Atleta", descricao: "Você tem um físico primoroso e bem trabalhado, você competia/compete em algum tipo de esporte, individual ou coletivo.", proficiencias: "Atletismo e Acrobacia ou Intuição ou Percepção", equipamento: ["Qualquer arma simples", "1 pílula de Hemoglobina variante: (Morfina)"], caracteristicas: [{nome: "Bolt", efeito: "Seu físico primoroso lhe permite fazer uma ação de movimento extra ou saltar em distância metade de seu deslocamento."}, {nome: "Implacável", efeito: "Se falhar em um teste de resistência, você pode rolar novamente para o teste, mas é obrigado a manter o novo resultado."}] },
        { nome: "Chef", descricao: "Um ótimo cozinheiro, com habilidades de impressionar qualquer um.", proficiencias: "Com todos os kits recebidos e Sobrevivência, Percepção e História", equipamento: ["Qualquer arma simples", "Kit de Cozinha", "Kit de Caça e Rastreio de Criaturas"], caracteristicas: [{nome: "Sabor Único", efeito: "Com os ingredientes você pode fazer qualquer um dos tipos de pratos, além de você ter um bônus de 1d6 em testes de CAR 'contra' pessoas que comeram sua comida."}, {nome: "Sabor de Casa", efeito: "Com os ingredientes certos, você pode fazer uma comida que vale por um descanso curto."}] },
        { nome: "Circense", descricao: "Você sobrevivia com base em seu corpo e suas performances, fazendo malabares, piruetas e o que mais estivesse em seu arsenal.", proficiencias: "Kit de Disfarce, Acrobacia, Atuação e Persuasão ou Enganação", equipamento: ["Qualquer arma simples", "Kit de Disfarce", "Roupa Chique"], caracteristicas: [{nome: "Performance", efeito: "Você tem +5 em acrobacia ou prestidigitação para seus números."}, {nome: "Mimetismo", efeito: "Você consegue imitar sons que já tenha escutado, incluindo vozes."}] },
        { nome: "Gamer", descricao: "Alguém que vivia em casa jogando os mais diversos jogos, talvez um famoso pro-player, talvez apenas alguém que fugia da realidade nos games.", proficiencias: "Kit de Hacker, História e Intuição", equipamento: ["Qualquer arma simples", "Dispositivo de PEM", "Computador, Celular e Pen Drive", "Kit de Hacker"], caracteristicas: [{nome: "Dormir não dá XP", efeito: "Ao invés de descansar, algumas latas de enérgico te fazem passar por um descanso normal, porém da próxima vez você precisará descansar."}, {nome: "Procrastinador", efeito: "Você é acostumado a deixar tudo para a última hora, você consegue fazer tudo na metade do tempo, mas nem sempre ficará bom."}] },
        { nome: "Investigador", descricao: "Um detetive, de renome ou não, trabalhando em busca de saber os mistérios do mundo, de casos policiais, ou daquilo que pegar mais.", proficiencias: "Kit Forense, Investigação e Atuação ou Intuição ou Percepção ou Enganação", equipamento: ["Pistola", "Kit Forense", "Ponto de rádio"], caracteristicas: [{nome: "Detetive", efeito: "O mestre sempre irá te falar uma coisa extra, sem precisar jogar investigação em toda cena de investigação."}, {nome: "Rede de Contatos", efeito: "Graças à influência da sua agência, você pode obter cinco informações por campanha sem custo."}] },
        { nome: "Piloto", descricao: "Alguém que manda muito bem no volante, um piloto de fuga, um corredor de Fórmula 1. Pra que frear se eu posso acelerar e dar um drift?", proficiencias: "Percepção, Intuição e Prestidigitação (Pilotar)", equipamento: ["Qualquer arma simples", "Moto (pode pagar a diferença para ter um carro)"], caracteristicas: [{nome: "Manobras Maníacas", efeito: "Com uma ação bônus, e desde que esteja dentro de um veículo, o jogador desvia de qualquer coisa menor que seu veículo automaticamente."}, {nome: "Piloto de Fuga", efeito: "Com uma ação normal você pressiona o acelerador como nunca, dobrando sua velocidade atual enquanto em um veículo."}, {nome: "Experiência no Volante", efeito: "Você recebe +3 em testes para pilotar."}] },
        { nome: "Religioso", descricao: "Talvez um padre, um pastor, talvez um fanático de uma religião pouco conhecida. Mas com certeza alguém a procura de mais pessoas para o seu 'culto'.", proficiencias: "Religião e História", equipamento: ["Qualquer arma simples", "Bíblia, ou qualquer outro livro sagrado"], caracteristicas: [{nome: "Pregar", efeito: "Você recebe +3 em teste de Religião para acalmar. E quando acalmar alguém, a pessoa acalmada receberá uma ação protagonista para gastar no próximo turno."}, {nome: "Orador Público", efeito: "Sempre que realizar um teste de Carisma (Persuasão) enquanto estiver falando para um grupo grande de pessoas, você adiciona o dobro do seu bônus de proficiência."}, {nome: "Benção Divina", efeito: "Após fazer uma oração a seu deus você se sente momentaneamente motivado e revigorado (seu modificador de SAB sobe um ponto)."}] },
        { nome: "Mestre de RPG", descricao: "Você viveu sua vida narrando feitos incríveis, mas cansou de contar a história dos outros e resolveu começar sua própria aventura épica.", proficiencias: "Atuação, História e Enganação", equipamento: ["Celular e Um kit de dados", "Computador", "Casaco reforçado"], caracteristicas: [{nome: "Mestre do Improviso", efeito: "Seus jogadores já botaram você em tanta enrascada que nada mais te surpreende, você se torna imune a condição 'surpreso' e tem vantagem em testes de carisma para convencer alguém de algo que você acabou de pensar."}, {nome: "Sombra do Verdadeiro Mestre", efeito: "Uma vez por missão casualmente seu personagem diz algo que vai virar verdade, você não escolhe o que será isso, tudo que seu personagem falar poderá ser escolhido pelo mestre."}] }
    ],
    inclinacoes: {
        positivas: [
            { nome: "Aliado", custo: 1, desc: "O personagem possui um velho amigo que pode lhe oferecer ajuda, informações e abrigo caso esteja próximo de sua residência." },
            { nome: "Contatos", custo: 1, desc: "Você tem um associado que lhe fornece informações úteis ou faz pequenos favores.", hasOptions: true, options: [{ label: "Informação rápida", custo: 1, desc: "Recebe uma informação sobre a dúvida em até 24 horas por $500." }, { label: "Informação de confiança", custo: 2, desc: "Recebe todas as informações disponíveis, explicando quais se podem confiar ($2000)." }, { label: "Informação barata", custo: 1, desc: "Diminui o custo da informação rápida de $500 para até $100." }] },
            { nome: "Corpo de Gigante", custo: 5, desc: "Você é enorme e por isso tem um nível a mais de vitalidade. +5 HP inicial e +3 por nível. O usuário tem que ficar com altura acima de 2,10m e não consegue utilizar armas leves e pequenas sem depender de uma técnica." },
            { nome: "Empatia com Animais", custo: 1, desc: "Você é talentoso em entender o comportamento dos animais. Superando um teste de INT = 10 você compreende o estado emocional do animal - amigável, assustado, hostil, faminto, etc." },
            { nome: "Fôlego", custo: 2, desc: "Dificilmente alguém terá sucesso te asfixiando ou afogando. Você consegue prender a respiração por 5-7 minutos fazendo esforço e 10-15 apenas nadando de forma despretensiosa ou se concentrando." },
            { nome: "Inventor", custo: 1, desc: "Modifica equipamentos ou cria novos. Selecione os benefícios:", hasOptions: true, options: [{ label: "Propriedade de Dano", custo: 1, desc: "Dão até 1d8 de dano natural de qualquer propriedade (max. 3 propriedades)." }, { label: "Alcance/Alvos", custo: 1, desc: "Atingem até 2 alvos." }, { label: "Compacto", custo: 1, desc: "Diminuem até 4 de espaço/peso." }, { label: "Defensivo", custo: 1, desc: "Aumentam até 2 de CA." }] },
            { nome: "Ligação com a Máfia", custo: 3, desc: "O personagem tem certa influência com alguma família mafiosa e poderá pedir alguns favores, mas cuidado, é bom não exagerar, pois eles normalmente pedem favores em troca." },
            { nome: "Sentidos Aguçados", custo: 1, desc: "Seus sentidos são mais desenvolvidos (+2 em testes específicos).", hasOptions: true, options: [{ label: "Audição Aguçada", custo: 1, desc: "+2 para escutar ou reparar sons incomuns (ex: engatilhar arma no escuro)." }, { label: "Paladar e Olfato", custo: 1, desc: "+2 para reparar gosto/cheiro. Bônus passivo antes de ingerir (evita veneno)." }, { label: "Tato Aguçado", custo: 1, desc: "+2 em detectar pelo toque ou Prestidigitação (ex: revistar suspeito)." }, { label: "Visão Aguçada", custo: 1, desc: "+2 em localizar visualmente, procurar armadilhas ou pegadas." }] },
            { nome: "Sorte Grande", custo: 3, desc: "Você pode re-rolar 1 dado por sessão ficando com o maior resultado." },
            { nome: "Tempo de Vida Estendido (Anomalia)", custo: 3, desc: "Independente de que raça pertença, você é uma anomalia. Seu ciclo de vida se estende em uma margem de 20 anos a mais em todos os períodos de desenvolvimento após a infância." },
            { nome: "Visão no Escuro", custo: 2, desc: "Você pode ver 9m no escuro como se fosse dia e não sofre penalidades de escuridão que não conte como bloqueio ou aplique cegueira." },
            { nome: "Ambidestria", custo: 2, desc: "Você luta com ambas as mãos com a mesma precisão e potência. Escolha um dos benefícios:", hasOptions: true, options: [{ label: "Habilidoso em Combate Ágil", custo: 3, desc: "Ao empunhar armas leves em ambas as mãos, realize um ataque com Ação Bônus somando seu modificador no dano de ambos os ataques." }, { label: "Habilidoso em Combate Bruto", custo: 3, desc: "Pode usar qualquer arma sem a propriedade 'Duas Mãos' uma em cada mão como se fosse leve (só ataca com as duas no mesmo turno com Atributo Evoluído ou ataque extra)." }, { label: "Habilidoso em Inventário", custo: 2, desc: "Pega e usa um item, ou troca de equipamento, usando a Ação Bônus." }, { label: "Cirurgião/Malabarista", custo: 2, desc: "+4 em Prestidigitação ou testes de precisão manual que não sejam ataques." }] },
            { nome: "Apropriação Natural/Elemental", custo: 3, desc: "Pré-requisito: Categoria de Transmutação. Escolha um tipo de dano da tabela de forças da natureza igual ao elemento do seu Hatsu. Fica imune a esse tipo de dano e pode tratar 1 dado de dano como valor máximo ao rolar uma habilidade de transmutação elemental com esse elemento." , campos: 1, campoRotulo: "Tipo de dano escolhido", campoPh: "Ex: Elemental: Fogo"},
            { nome: "Aura Gigantesca", custo: 6, desc: "Dotado de um dom invejável, você possui muito mais aura que pessoas comuns. +30% de Aura máxima." },
            { nome: "Boa Forma", custo: 2, desc: "Seu sistema ósseo e muscular é melhor que o normal. Pode ser escolhida de novo no futuro (quando não repetir a mesma opção).", hasOptions: true, options: [{ label: "Boa Flexibilidade", custo: 2, desc: "+2 em testes de Escalada, testes de Fuga para se livrar de amarras e em tentativas de se libertar em combate corpo a corpo." }, { label: "Ultra Flexibilidade", custo: 4, desc: "Boa Flexibilidade aprimorada — o bônus passa a ser +4." }] },
            { nome: "Destemido", custo: 2, desc: "Difícil de assustar ou intimidar. Vantagem em testes contra Intimidação (CAR ou FOR). Quando é mesmo assustado, sofre 2 de Estresse (dano psíquico) na Sanidade." },
            { nome: "Disparo de Aura", custo: 3, desc: "Passivo para Emissores. Pré-requisito: 80% de assimilação com Emissão (Reforço ou Manipulação). Pode desprender aura pura do corpo em formato de ataque aplicando REN sem precisar de uma arma (5% de aura = 1d6), e atacar à distância com aura ignorando meia ou três-quartos de cobertura." },
            { nome: "Especialista", custo: 2, desc: "Escolha até 2 assuntos (nichados) — dobra a proficiência em testes relacionados a eles.", campos: 2, campoRotulo: "Assunto", campoPh: "Ex: venenos raros, rotas de contrabando" },
            { nome: "Explorador", custo: 2, desc: "Vantagem em testes de Sabedoria (Percepção) e Inteligência (Investigação) para detectar passagens/mecanismos secretos, e vantagem em TRs para evitar ou resistir a armadilhas ao explorar." },
            { nome: "Habitat Natural", custo: 1, desc: "Informe ao mestre um tipo de terreno e condição climática — sempre que estiver nesse ambiente, recebe um bônus em testes correspondente (ex: Ártico = +5 de resistência contra frio)." , campos: 1, campoRotulo: "Terreno ou condição climática", campoPh: "Ex: Floresta densa sob chuva"},
            { nome: "Imponência Assustadora", custo: 3, desc: "Aparência e postura ameaçadoras concedem +3 em iniciativa e em testes de Intimidação." },
            { nome: "Memória Excepcional", custo: 1, desc: "Você se recorda com detalhes de situações e informações. Escolha uma alternativa:", hasOptions: true, options: [{ label: "Memória Excepcional", custo: 1, desc: "Lembra automaticamente de tudo que concentrar atenção; recorda detalhes específicos com teste de INT = 10." }, { label: "Memória Fotográfica", custo: 3, desc: "Como acima, mas também recorda detalhes específicos sempre — o mestre/jogadores devem lembrá-lo como se estivesse tudo anotado ou gravado." }] },
            { nome: "Noção do Perigo", custo: 4, desc: "O mestre faz, em segredo, um teste contra sua Percepção Passiva sempre que houver emboscada, armadilha ou perigo iminente; um sucesso avisa você a tempo de agir. Além disso, Percepção Passiva e Reações aumentam em 3." },
            { nome: "Palpite de Instinto", custo: 3, desc: "Percebe as intenções de quem conversa com você — se é boa/má ou fala verdade. +5 em testes de Intuição ou de CAR contra ser Enganado." },
            { nome: "Pulo do Gato", custo: 3, desc: "Subtrai automaticamente 5m de uma queda (trata como sucesso automático em Acrobacia para quedas simples) e reduz à metade o dano de quedas, desde que não esteja Agarrado/Preso, Atordoado/Incapacitado, Cego, Impedido, Inconsciente ou Paralisado." },
            { nome: "Resistência a Venenos", custo: 2, desc: "Anticorpos poderosos contra qualquer veneno não produzido por aura — +10 em testes de CON contra venenos." },
            { nome: "Tempo de Vida Estendido por Zetsu", custo: 3, desc: "Requisito: Zetsu Intermediário. Seu ciclo de vida se estende em 50 anos a mais em todos os períodos após a infância (70 anos se combinada com Tempo de Vida Estendido por Anomalia)." }
        ],
        negativas: [
            { nome: "Avareza", valor: 2, desc: "Você fica preocupado demais em conservar sua riqueza. Você deverá procurar sempre o melhor negócio. Faça um teste de autocontrole (SAB/INT ou CAR) toda vez que tiver que gastar algum dinheiro." },
            { nome: "Azar Grande", valor: 3, desc: "Você DEVE re-rolar seu primeiro acerto crítico no d20 da sessão." },
            { nome: "Desatencioso", valor: 1, desc: "Você consegue entender as emoções dos outros, mas não as suas intenções. Isto faz de você desajeitado em situações envolvendo manipulação social. Você é o clássico 'nerd' e sofre -1 para usar ou resistir a Testes de Influência." },
            { nome: "Dívida", valor: 3, desc: "Você deve um favor a alguém que te ajudou em um momento de dificuldade. Essa pessoa poderá te cobrar esse favor a qualquer momento e poderá ser qualquer coisa." },
            { nome: "Esquecido", valor: 1, desc: "Você tem dificuldade de se recordar de nomes, lugares, aparências e informações. É bem comum causar confusão por isso." },
            { nome: "Honestidade", valor: 2, desc: "Você precisa obedecer a lei sempre e dar o melhor de si para que os outros também o façam. Você assumirá também que os outros são honestos até saber o contrário." },
            { nome: "Indeciso", valor: 5, desc: "Você tem muita dificuldade para se decidir, recebendo -3 em rolagens de iniciativa. Além disso, sempre que se deparar com uma escolha, faça um teste simples de INT ou CAR CD 15." },
            { nome: "Inimigo", valor: 1, desc: "Alguém ou algo que ativamente tenta te prejudicar.", hasOptions: true, options: [{ label: "Fraco", valor: 1, desc: "Inimigo chato, objetivos estúpidos, aparece para atrapalhar (Ex: Equipe Rocket)." }, { label: "Rival", valor: 2, desc: "Inimigo mediano, mesmos objetivos que você, fará de tudo para atrapalhar inclusive lutar." }, { label: "Poderoso", valor: 5, desc: "Chefão maligno. Te caça para recrutar ou matar sem piedade." }] },
            { nome: "Inveja", valor: 1, desc: "Você tem uma reação muito ruim frente a qualquer um que pareça mais inteligente, mais atraente, poderoso ou em melhor situação do que a sua!" },
            { nome: "Perda Auditiva", valor: 1, desc: "Você não é surdo, mas perdeu uma parte da audição e sofrerá um redutor de -3 em qualquer teste de Audição." },
            { nome: "Veracidade", valor: 2, desc: "Você odeia dizer uma mentira ou o faz muito mal. Ter que mentir pode fazer literalmente você ficar enjoado ou com peso na consciência (Condição Envenenado ou -5 Sanidade)." },
            { nome: "Aleijado", valor: 3, desc: "Perna ruim ou ausente. -2 em qualquer perícia que exija o uso das pernas (incluindo Armas de Mão e combate desarmado, exceto combate à distância). Deslocamento Básico reduzido à metade." },
            { nome: "Anosmia/Ageusia", valor: 1, desc: "Não sente cheiro nem sabor de nada — não detecta certos perigos que outros perceberiam, e falha automaticamente em detectar gases nocivos (mas nunca é afetado por mau odor, e não tem problema em comer qualquer coisa — o que não te dá imunidade a venenos)." },
            { nome: "Azar Perseguidor", valor: 6, desc: "Você é simplesmente azarado. Uma vez por sessão, o mestre usa uma 'Ação Protagonista' (1 d20 extra ou 3d6) para fazer algo dar errado com você — nunca o suficiente para matá-lo de imediato." },
            { nome: "Baixa Destreza Manual ou Consciência Corporal", valor: 1, desc: "Coordenação motora ruim: -2 em qualquer teste baseado em DES (aplicado no resultado final, não causa Atributo Penalizado)." },
            { nome: "Caolho ou Estrábico", valor: 2, desc: "Tem apenas um olho, ou os dois não são confiáveis. -2 em armas de acuidade/à distância e em testes de percepção ou investigação baseados em visão." },
            { nome: "Cegueira", valor: 3, desc: "Perdeu a visão em algum acidente ou nasceu sem ela. Escolha um nível:", hasOptions: true, options: [{ label: "Miopia/Astigmatismo", valor: 3, desc: "50% de perda de visão — reconhece pessoas a 1,5m; ataques à distância com desvantagem." }, { label: "Glaucoma", valor: 4, desc: "80% de perda de visão — vê apenas vultos e localização, sem distinguir o que é cada um." }, { label: "Condição Cego", valor: 5, desc: "Cegueira total — aplica a condição Cego permanentemente." }] },
            { nome: "Covardia", valor: 3, desc: "(Loucura Permanente) Requisito: CAR menor que 15. Diante de perigo, tenta fugir a menos que passe em um teste de coragem/vontade (INT/SAB/CAR, a critério do mestre). -3 em testes para resistir Intimidação." },
            { nome: "Código de Honra", valor: 1, desc: "Segue um conjunto de princípios 'honrosos' o tempo todo, mesmo sob risco de morte. Quebrar o código escolhido causa 5 de Estresse (dano psíquico) na Sanidade. Escolha um:", hasOptions: true, options: [{ label: "Simples", valor: 1, desc: "Sempre se vingar de um insulto; o inimigo de um companheiro é seu inimigo; nunca atacar um companheiro fora de um duelo justo." }, { label: "Cavalheiro", valor: 2, desc: "Nunca faltar com a palavra ou ignorar um insulto a você/sua fé/seus amados; nunca tirar vantagem desleal de um oponente." }, { label: "Soldado", valor: 3, desc: "Lutar e morrer pela honra da tropa; seguir ordens e regras de guerra; tratar inimigos honrosos com respeito." }] },
            { nome: "Cleptomania", valor: 2, desc: "(Loucura Permanente) Compelido a roubar qualquer coisa que possa levar. Ao ter a chance, teste de autocontrole (CAR CD 15) — se falhar, deve roubar; se o furto falhar, sofre 5 de Estresse na Sanidade (recupera 2 ao furtar com sucesso depois)." },
            { nome: "Desinteresse", valor: 2, desc: "(Loucura Permanente) Requisito: INT menor que 15. Dificilmente dá atenção a coisas fora do seu interesse. Teste de autocontrole (INT CD 15) diante de algo estranho/novo — se falhar, simplesmente ignora." },
            { nome: "Desvio de Atenção", valor: 3, desc: "(Loucura Permanente) Requisito: SAB menor que 15. Dificuldade de concentração prolongada — não pode repetir o mesmo teste mais de 3 vezes no mesmo dia sobre a mesma tarefa, e falha automaticamente em testes de provocação ao ser distraído." },
            { nome: "Dupla Personalidade", valor: 4, desc: "Você tem outra personalidade com os mesmos Dado de Vida e Raça, mas atributos/características distintos, que surge ao tirar 1 num dado. Você não controla quando ocorre a mudança, e uma personalidade não lembra o que a outra fez." },
            { nome: "Espírito de Lutador", valor: 3, desc: "Jamais desperdiça a chance de enfrentar alguém mais forte para provar que é o melhor — mesmo já tendo perdido várias vezes por esse impulso." },
            { nome: "Excesso de Confiança", valor: 3, desc: "Requisito: um atributo maior que 18. Acredita ser mais poderoso, inteligente ou competente do que realmente é, e precisa representar isso mesmo quando é perigoso." },
            { nome: "Fantasia", valor: 1, desc: "Crê fielmente em algo que só você acredita (uma 'verdade' criada por você mesmo). -3 em Intimidação e Persuasão contra quem já foi exposto à sua fantasia; deve interpretá-la ao menos 1x a cada 2 sessões." },
            { nome: "Impulsividade", valor: 3, desc: "(Loucura Permanente) Requisito: INT ou SAB menor que 15. Age primeiro e pensa depois. Teste de autocontrole (INT ou SAB CD 15) quando seria melhor esperar — se falhar, age; se impedido de agir, sofre Estresse na Sanidade por rodada." },
            { nome: "Instinto Assassino", valor: 4, desc: "(Loucura Permanente) Precisa matar alguém/algum animal a cada dois dias, ou entra em abstinência com -2 em tudo (dobra por dia adicional sem matar). Pode pegar Código de Honra de graça para simular ser um bom cidadão." },
            { nome: "Legião de Inimigos", valor: 6, desc: "Um grupo, facção ou corporação caça você por motivos diversos (ex: uma máfia por ter matado o filho de um chefe de família)." },
            { nome: "Maneta (Braço)", valor: 4, desc: "Só tem um braço — não pode usar armas de duas mãos nem empunhar duas armas/escudo. -4 em tarefas normalmente feitas com dois braços (ex: Escalada, Luta Livre); sem redutor em tarefas de uma mão só." },
            { nome: "Megalomania", valor: 5, desc: "(Loucura Permanente) Crê ser destinado a grandes coisas. Escolha um objetivo grandioso — enquanto não o concluir, tem apenas metade dos pontos de Sanidade totais." , campos: 1, campoRotulo: "Objetivo grandioso", campoPh: "Ex: unificar as cidades-estado"},
            { nome: "Mente de Criança", valor: 2, desc: "(Loucura Permanente) Requisito: não ter antecedente Cientista/Especialista, Criminoso, Líder, Mentalista ou Negociante; não iniciar com tendência Maligna. Ainda tem inocência de criança e é mais facilmente enganado — -5 em testes de Intuição." },
            { nome: "Mudez/Surdez", valor: 4, desc: "Não pode falar ou ouvir. -3 em testes de Carisma; precisa de Prestidigitação (Libras) para passar mensagens a quem não conhece a linguagem de sinais." },
            { nome: "Nanismo", valor: 2, desc: "Não se beneficia do movimento concedido por Atletismo e recebe -1 em iniciativa." },
            { nome: "No Limite/Borderliner", valor: 3, desc: "(Loucura Permanente) Corre riscos absurdamente irracionais diante de perigo mortal e não pode fugir do desafio, ainda que pareça loucura para quem observa." },
            { nome: "Paranoia", valor: 5, desc: "(Loucura Permanente) Perdeu contato com a realidade — acredita que todos conspiram contra você e nunca confia em ninguém (nem em velhos amigos). Por não conseguir aquietar a mente, Zetsu recupera 5% menos aura em qualquer nível." },
            { nome: "Paraplégico", valor: 6, desc: "Não se beneficia do movimento de Atletismo e recebe -5 em iniciativa. Falha automaticamente em TRs de esquiva contra impacto no chão/pernas, é considerado caído em combate, e o movimento total é reduzido a 3m." },
            { nome: "Pesadelos", valor: 3, desc: "(Loucura Permanente) Atormentado todas as noites — o descanso longo recupera apenas metade dos recursos, e a eficiência de aura funciona de forma intermitente (a cada 2 usos)." },
            { nome: "Procurado", valor: 3, desc: "Requisito: não começar com tendência Heróico. Caçado por seus atos por mercenários; a recompensa cresce com sua fama/renome. Valor sugerido de 1 a 8 pontos — negocie com o mestre conforme o momento da escolha." },
            { nome: "Teimosia", valor: 1, desc: "Sempre quer fazer as coisas do seu jeito — seus aliados podem precisar de vários testes de Persuasão para te convencer até de planos razoáveis." },
            { nome: "Trapaceiro", valor: 3, desc: "Requisito: tendência Caótico ou Maligno, e INT ou DES maior que 15. Sente prazer em enganar pessoas perigosas (nunca as inofensivas). Falhar duas vezes com a mesma pessoa, ou perder uma boa chance de trapacear, causa -3 de Estresse na Sanidade." },
            { nome: "Visões de Morte", valor: 5, desc: "(Loucura Permanente) Já esteve perto da morte — sempre que entra em combate, tem uma visão do oponente te matando. -10 em iniciativa; deve descrever essa visão em pensamento ou fala." }
        ]
    },
    skills: [
        'TR de FOR', 'TR de DES', 'TR de CON', 'TR de INT', 'TR de SAB', 'TR de PRE',
        'Acrobacia', 'Arcanismo', 'Atletismo', 'Atuação', 'Enganação',
        'Furtividade', 'História', 'Intimidação', 'Intuição', 'Investigação',
        'Lidar com Animais', 'Medicina', 'Natureza', 'Percepção', 'Persuasão',
        'Prestidigitação', 'Religião', 'Sobrevivência'
    ],
    otherSkills: [
        'Armas Marciais corpo-a-corpo',
        'Armas Marciais à distância',
        'Armas Simples corpo-a-corpo',
        'Armas Simples à distância',
        'Equipamentos de Proteção e Armaduras Médias',
        'Equipamentos de Proteção e Armaduras Pesadas',
        'Equipamentos Improvisados/Manufaturados (Bugigangas e Armas de Hatsus criativos)',
        'Científicas/Explosivas',
        'Linguas Antigas e Culturas',
        'Armas de Cerco',
        'Kits'
    ],
    pointBuyCosts: { 30:50, 29:47, 28:44, 27:41, 26:38, 25:35, 24:32, 23:29, 22:26, 21:23, 20:20, 19:17, 18:14, 17:11, 16:8, 15:6, 14:4, 13:3, 12:2, 11:1, 10:0, 9:-1, 8:-2, 7:-4, 6:-6, 5:-8, 4:-11, 3:-14, 2:-17, 1:-20 }
};

const SKILL_MAP = {
    'FOR': ['Atletismo'],
    // Iniciativa entra aqui para ganhar botão próprio no popup de DES. Não é treinável:
    // não está em SYSTEM_DB.skills, então proficiência nunca é somada nela — é teste puro
    // de Destreza, e é o lugar onde os bônus de inclinação finalmente caem.
    'DES': ['Acrobacia', 'Furtividade', 'Iniciativa', 'Prestidigitação'],
    'CON': [],
    'INT': ['Arcanismo', 'História', 'Investigação', 'Natureza', 'Religião'],
    'SAB': ['Lidar com Animais', 'Intuição', 'Medicina', 'Percepção', 'Sobrevivência'],
    'PRE': ['Atuação', 'Enganação', 'Intimidação', 'Persuasão']
};

// ── Inclinações Gerais Básicas (livro v2.0, p29-30) ────────────────────────────
// O livro separa "Inclinações Gerais Básicas" (as únicas liberadas na CRIAÇÃO)
// das "Inclinações Positivas/Negativas" gerais (compradas depois, com pontos).
// As duas listas já estão na ordem certa dentro de SYSTEM_DB.inclinacoes, mas não
// havia nenhuma marcação. Marcamos por nome aqui para não reescrever as 22 entradas.
const GENERAL_INC_BASICAS = {
    positivas: [
        'Aliado', 'Contatos', 'Corpo de Gigante', 'Empatia com Animais', 'Fôlego',
        'Inventor', 'Ligação com a Máfia', 'Sentidos Aguçados', 'Sorte Grande',
        'Tempo de Vida Estendido (Anomalia)', 'Visão no Escuro'
    ],
    negativas: [
        'Avareza', 'Azar Grande', 'Desatencioso', 'Dívida', 'Esquecido',
        'Honestidade', 'Indeciso', 'Inimigo', 'Inveja', 'Perda Auditiva', 'Veracidade'
    ]
};

(function marcarInclinacoesBasicas() {
    ['positivas', 'negativas'].forEach(function (grupo) {
        const lista = (SYSTEM_DB.inclinacoes && SYSTEM_DB.inclinacoes[grupo]) || [];
        lista.forEach(function (inc) {
            inc.basica = GENERAL_INC_BASICAS[grupo].indexOf(inc.nome) >= 0;
        });
    });
})();

// Diz se uma inclinação JÁ SALVA na ficha é básica.
// A ficha guarda só { nome, custo }, sem a flag, e sub-opções viram "Pai: Opção"
// (ex.: "Contatos: Informação rápida"), então comparamos pela raiz do nome.
function isInclinacaoBasica(nome, tipo) {
    const raiz = String(nome || '').split(':')[0].trim();
    const grupo = (tipo === 'negative' || tipo === 'neg') ? 'negativas' : 'positivas';
    return GENERAL_INC_BASICAS[grupo].indexOf(raiz) >= 0;
}
window.isInclinacaoBasica = isInclinacaoBasica;


// ── Mesas oficiais para envio de rolagens no Discord ──────────────────────────
// Esta lista é publicada junto com o app, então TODOS os usuários enxergam as
// mesmas mesas e podem selecionar entre elas. Antes, os webhooks viviam só no
// localStorage de cada navegador: o que o admin cadastrava nunca chegava aos
// jogadores. Para cadastrar uma mesa nova, adicione uma linha aqui e faça deploy.
//
// ATENÇÃO: a ficha roda inteira no navegador, então estas URLs são baixadas pelo
// computador de quem usa o app. A interface não as exibe para jogadores, mas quem
// abrir o código-fonte consegue lê-las. Não use webhook de canal sensível.
//
// CAMPO threadId (opcional): use quando o canal do webhook for um FÓRUM ou quando
// as rolagens devem cair sempre no mesmo tópico. O Discord exige thread_id (ou
// thread_name) para canais de fórum; sem isso a requisição falha com o erro 220001.
// O thread_id é anexado à URL automaticamente em getActiveWebhookUrl (sheet.js).
const WEBHOOKS_OFICIAIS = [
    {
        name: 'Quem Brinca com Fogo',
        url: 'https://discord.com/api/webhooks/1488630085023170671/n6afq3FqpQP_H-fPUMmWbfHufnp3LLqhlYk4zrSm9caYWz1k8JXUjF6rD8KnUz9-CwrK'
    },
    {
        name: 'Quem Brinca com Fogo 2',
        url: 'https://discord.com/api/webhooks/1542141365297877072/P-InNfaWPZVmJPceuayF7_f9qKKNyROcu5vgVaPX1lPU5_PfbGa-oJV_K2FV9gAiGK_R'
    },
    {
        name: 'Rolagens na Torre',
        url: 'https://discord.com/api/webhooks/1517576982920036492/T56OqA_jy7sOXSuzhZGM0fLJVRsbSkLUnGNCWI7bmCXL4Eirgk5ulILu-jxv_xFBmKoq'
    },
    {
        // Webhook criado no CANAL DE FÓRUM (HxH5e-APP, canal 1462872993494732810).
        // Webhook pertence sempre ao canal, nunca ao tópico: para a mensagem cair no
        // post certo, o Discord exige thread_id na query string — anexado em
        // getActiveWebhookUrl (sheet.js). Sem isso a requisição falha com o erro 220001.
        name: 'Ringue Celestial',
        url: 'https://discord.com/api/webhooks/1490769405481848912/3TTQJictYxlzvafjvo3k0bUuBCKFoEPjeEXMofCGhdv-ijILoRW26qjo4LuULUNPkxkr',
        threadId: '1484207107413774467'
    },
    {
        name: 'Monstros (playtest)',
        url: 'https://discord.com/api/webhooks/1431037740048191679/pK6WsL3wqSwMU2Ky7Xc69ah0R6nTvl5qKZJUSmE21Q6Vn3ZfirWqrFShN3c0_llr88jH'
    }
];
window.WEBHOOKS_OFICIAIS = WEBHOOKS_OFICIAIS;


// ── Bônus de Iniciativa ───────────────────────────────────────────────────────
// Vários itens do sistema alteram iniciativa, mas até agora não havia onde aplicar:
// a ficha não tinha iniciativa nenhuma. Fontes conhecidas:
//  Inclinações gerais: Imponência Assustadora +3, Indeciso -3, Nanismo -1,
//                      Paraplégico -5, Visões de Morte -10
//  Inclinações de combate (1º ponto): Ofensiva Ágil +5, Perceptiva +2
window.INICIATIVA_INCLINACOES = {
    'Imponência Assustadora': 3,
    'Indeciso': -3,
    'Nanismo': -1,
    'Paraplégico': -5,
    'Visões de Morte': -10,
};
window.INICIATIVA_COMBATE = {
    'ofensiva_agil': { tier: 1, valor: 5 },
    'perceptiva':    { tier: 1, valor: 2 },
};

window.calcIniciativaBonus = function (char) {
    const fontes = [];
    if (!char) return { total: 0, fontes: fontes };
    const nome = function (i) { return String((i && i.nome) || '').split(':')[0].trim(); };
    const gerais = [].concat(
        ((char.inclinations || {}).positive) || [],
        ((char.inclinations || {}).negative) || [],
        char.generalIncByPoints || [],
        char.generalNegByPoints || []
    );
    gerais.forEach(function (i) {
        const v = window.INICIATIVA_INCLINACOES[nome(i)];
        if (v) fontes.push({ nome: nome(i), valor: v });
    });
    const ci = char.combatInclinations || {};
    Object.keys(window.INICIATIVA_COMBATE).forEach(function (id) {
        const def = window.INICIATIVA_COMBATE[id];
        if ((parseInt(ci[id]) || 0) >= def.tier) {
            const info = (window.COMBAT_INCLINATIONS_DB || []).find(function (x) { return x.id === id; });
            fontes.push({ nome: (info && info.nome) || id, valor: def.valor });
        }
    });
    const total = fontes.reduce(function (a, f) { return a + f.valor; }, 0);
    return { total: total, fontes: fontes };
};

// ── Fontes de Redução de Dano (RD) ────────────────────────────────────────────
// A RD do sistema NÃO é um número único: cada fonte tem a própria condição. Só a
// Defensiva Bruta de 1º ponto vale sempre; as demais dependem do golpe, do alvo ou
// da rolagem. Por isso o app não subtrai tudo sozinho — ele lista as fontes, liga as
// passivas por padrão e deixa o jogador ligar as condicionais quando valerem.
//
// Fonte: Inclinações de Combate (livro v2.0). A RD vinda dos Princípios de Nen
// (TEN, KEN) entra aqui quando a ativação dos princípios existir.
// rev. cap. 4 atualizado: a RD das inclinações defensivas virou acréscimo "Com aura".
// A tabela anterior tinha três entradas que não correspondem mais ao texto:
//   • Defensiva Bruta Básico dava RD 3 PASSIVA. No livro, o Básico é "+2 no Bloqueio
//     Desarmado" (não é RD) e a RD +2 só existe no acréscimo com TEN.
//   • Defensiva Precisa Básico dava RD 5. No livro, o Básico é "+1 na CA contra o alvo
//     marcado" e a RD +2 só existe com TEN.
//   • Defensiva Bruta Intermediário dava 3×CON. O livro diz "some sua CON na RD do TEN".
// Por isso as três passaram a exigir TEN (requerTen) e deixaram de ser passivas: sem o
// princípio ativo elas não acontecem. requerTen também as esconde de quem não tem TEN.
window.RD_FONTES = [
    { id: 'defensiva_bruta_1',   inc: 'defensiva_bruta',          tier: 1, valor: 2, requerTen: true,
      nome: 'Defensiva Bruta (com TEN)', passiva: false,
      condicao: 'Exige TEN ativo — ao sofrer dano bloqueando, além da RD do TEN' },
    { id: 'defensiva_precisa_1', inc: 'defensiva_precisa',        tier: 1, valor: 2, requerTen: true,
      nome: 'Defensiva Precisa (com TEN)', passiva: false,
      condicao: 'Exige TEN ativo — só contra golpes do alvo marcado' },
    { id: 'defensiva_bruta_2',   inc: 'defensiva_bruta',          tier: 2, valor: null, formula: 'conMod', requerTen: true,
      nome: 'Defensiva Bruta (CON na RD do TEN)', passiva: false,
      condicao: 'Exige TEN ativo — quando o Bloqueio falha; aplique antes de dividir o dano' },
    { id: 'armadura_pesada_2',   inc: 'maestria_armadura_pesada', tier: 2, valor: 3,
      nome: 'Maestria em Armadura Pesada', passiva: false,
      condicao: 'Só quando o acerto IGUALA a sua CA' },
];

// Devolve as fontes de RD que o personagem realmente possui, já com o valor calculado.
// 3×CON usa o MODIFICADOR de Constituição, não o valor bruto do atributo.
window.calcFontesRD = function (char) {
    if (!char) return [];
    const ci = char.combatInclinations || {};
    const conMod = Math.floor(((((char.attributes || {}).CON || {}).value || 10) - 10) / 2);
    const temTen = ((char.nenDominio || {}).ten || 0) > 0;
    const lista = (window.RD_FONTES || []).filter(function (f) {
        if ((parseInt(ci[f.inc]) || 0) < f.tier) return false;
        // Fonte que depende de TEN não aparece para quem não treinou TEN.
        if (f.requerTen && !temTen) return false;
        return true;
    }).map(function (f) {
        return {
            id: f.id, nome: f.nome, passiva: f.passiva, condicao: f.condicao,
            valor: f.formula === 'conMod' ? Math.max(0, conMod) : f.valor,
        };
    });
    // TEN ativo também dá RD. Entra ligado por padrão: se o princípio está ativo, a
    // proteção vale — mas só contra Corte, Impacto e Explosão, por isso a condição
    // aparece escrita e o jogador pode desligar quando o dano for de outro tipo.
    if (((char.principiosAtivos) || {}).ten && window.calcTenRD) {
        // Pacotes extras pagos na ativação multiplicam a RD — ver custoPacotePrincipio
        // em nen-affinity.js. Com 1 pacote o valor é exatamente o de antes.
        const _pacTen = window.pacotesPrincipio ? window.pacotesPrincipio(char, 'ten') : 1;
        const v = (window.calcTenRDAtivo ? window.calcTenRDAtivo(char) : window.calcTenRD(char)) || 0;
        if (v > 0) lista.unshift({
            id: 'principio_ten', nome: 'TEN (ativo)' + (_pacTen > 1 ? ' ×' + _pacTen : ''),
            passiva: true, valor: v,
            condicao: 'Só contra Corte, Impacto e Explosão',
        });
    }
    // rm_e12 Aura Condensada com destino 'rd': cada 5% guardados valem 1 ponto de RD,
    // sem rolagem. Entra PASSIVA (já ligada) porque o jogador decidiu gastar a reserva
    // nisso — não é condicional ao golpe. Vive enquanto o Hatsu estiver ativo: desligar
    // apaga hatsusAtivos[idx] e a fonte sai daqui sozinha.
    const _ativosAC = char.hatsusAtivos || {};
    Object.keys(_ativosAC).forEach(function (k) {
        const res = (_ativosAC[k] || {}).reservaCondensada;
        if (!res || res.destino !== 'rd') return;
        const pontos = window.passosAuraCondensada ? window.passosAuraCondensada(res.pct) : 0;
        if (pontos <= 0) return;
        const hh = (char.hatsus || [])[parseInt(k)] || {};
        lista.push({
            id: 'aura_condensada_' + k,
            nome: 'Aura Condensada — ' + (hh.nome || ('Hatsu ' + (parseInt(k) + 1))),
            passiva: true, valor: pontos,
            condicao: res.pct + '% de aura guardados neste Hatsu. Vale enquanto ele estiver ativo.',
        });
    });
    // ── RD dos efeitos de Hatsu (Reforço) ───────────────────────────────────────
    // Três efeitos de Reforço concedem RD com número fechado e NENHUM deles entrava
    // no cálculo: quem comprava "Corpo de Aço" tinha 10 de RD no livro e 0 no app.
    // Entram como fontes CONDICIONAIS (passiva: false), desligadas por padrão, porque
    // valem só contra certos tipos de dano — o jogador liga a que serve ao golpe, do
    // mesmo jeito que já faz com as fontes das inclinações. E só com o Hatsu ATIVO:
    // efeito de Hatsu não é traço permanente (mesma regra do Aumento de Atributo).
    const _ativosRDH = char.hatsusAtivos || {};
    ((char.hatsus) || []).forEach(function (h, i) {
        if (!_ativosRDH[i] || !h) return;
        const efeitos = h.efeitos || [];
        const sc = h.specialChoices || {};
        const nomeH = h.nome || ('Hatsu ' + (i + 1));

        // ri_e7 Pele de Pedra: 3 RD contra Impacto, Perfurante e Cortante.
        // Repetível: cada compra soma outros 3.
        const nPedra = efeitos.filter(function (id) { return id === 'ri_e7'; }).length;
        if (nPedra > 0) lista.push({
            id: 'ri_e7_' + i, nome: 'Pele de Pedra — ' + nomeH,
            passiva: false, valor: 3 * nPedra,
            condicao: 'Só contra Impacto, Perfurante e Cortante'
                + (nPedra > 1 ? ' · ' + nPedra + ' compras × 3' : ''),
        });

        // ri_e16 Barreira Interna: 5 RD contra Energia e Elementais, "+2 a cada nova escolha".
        const nBarreira = efeitos.filter(function (id) { return id === 'ri_e16'; }).length;
        if (nBarreira > 0) lista.push({
            id: 'ri_e16_' + i, nome: 'Barreira Interna — ' + nomeH,
            passiva: false, valor: 5 + 2 * (nBarreira - 1),
            condicao: 'Só contra Energia e Elementais'
                + (nBarreira > 1 ? ' · ' + nBarreira + ' compras (5 +2 por recompra)' : ''),
        });

        // ri_e25 Corpo de Aço: 10 RD contra UM entre Explosão, Balístico ou dano crítico.
        // O tipo é escolhido na compra; cada compra tem o seu (chaves ri_e25 / ri_e25#1…).
        const nAco = efeitos.filter(function (id) { return id === 'ri_e25'; }).length;
        for (let c = 0; c < nAco; c++) {
            const tipo = sc[c > 0 ? ('ri_e25#' + c) : 'ri_e25'];
            lista.push({
                id: 'ri_e25_' + i + '_' + c, nome: 'Corpo de Aço — ' + nomeH,
                passiva: false, valor: 10,
                condicao: tipo
                    ? ('Só contra dano ' + tipo)
                    : 'Escolha o tipo de dano ao editar o Hatsu (Explosão, Balístico ou dano crítico)',
            });
        }
    });
    return lista;
};

// ── Bônus nos RESULTADOS das reações ─────────────────────────────────────────
// A mesa online (mesa/mesa.html) já tem o sistema completo de reações: a tabela
// REACOES com as 7 ações, o gasto de 1 Reação por uso e a rolagem de verdade
// (rolarD20 / rolarDano). O que ela NÃO faz está escrito lá no modAt:
//
//     // Modificadores base (sem Hatsu/princípios, como o resto da mesa).
//
// Ou seja: a mesa monta "1d20 + DES" com o atributo cru e ignora de propósito tudo
// que vem de Nen, Instâncias e Inclinações. Então os bônus que o livro dá para
// Esquiva e Bloqueio nunca chegavam a nenhuma rolagem — nem aqui, nem lá.
//
// Esta função é a ponte. A mesa carrega este mesmo arquivo (<script src="../js/data/config.js">)
// e já consome funções daqui (calcReacoesMax), então basta ela somar o que isto devolve.
// Devolve SÓ os bônus — a fórmula base continua sendo da mesa, sem duplicar nada.
window.REACOES_HXH = [
    { k: 'esq',    n: 'Esquiva',                 f: '1d20 + DES' },
    { k: 'acro',   n: 'Esquiva Acrobática',      f: '1d20 + Acrobacia' },
    { k: 'bdes',   n: 'Bloqueio Desarmado',      f: '1d20 + CON + FOR' },
    { k: 'barm',   n: 'Bloqueio Armado',         f: '1d20 + CON + FOR + arma' },
    { k: 'lugar',  n: 'Assumir Lugar',           f: '1d6 + CA' },
    { k: 'contra', n: 'Contra-ataque',           f: 'rolagem de ataque' },
    { k: 'ado',    n: 'Ataque de Oportunidade',  f: 'rolagem de ataque' },
];

// Quais reações cada fonte alcança. 'todas' vale para as 7.
const _REAC_ESQUIVAS = ['esq', 'acro'];

window.calcBonusReacao = function (char, k) {
    const fontes = [];
    let total = 0;
    if (!char) return { total: 0, fontes: fontes };
    const add = function (nome, valor, condicao) {
        if (!(valor > 0)) return;
        total += valor;
        fontes.push({ nome: nome, valor: valor, condicao: condicao || '' });
    };

    // ── Potencial Liberado "Pernas — Ágil" (ri_e30 → pl_perna_rea) ───────────
    // "+2 aos resultados das reações", +1 por recompra. Vale em TODAS as reações
    // e só com o Hatsu ativo, como todo efeito de Hatsu.
    const ativos = char.hatsusAtivos || {};
    (char.hatsus || []).forEach(function (h, i) {
        if (!ativos[i] || !window.bonusPotencialLiberado) return;
        const pl = window.bonusPotencialLiberado(h);
        if (pl.resultadoReacoes > 0) {
            add('Potencial Liberado (' + (h.nome || ('Hatsu ' + (i + 1))) + ')', pl.resultadoReacoes);
        }
    });

    // ── rt_e14 Aura Perigosa Incomum: a opção Rigidez ───────────────────────
    // "Rigidez (Bloqueio+1)". O efeito oferece três propriedades e só uma delas tem
    // número; as outras duas (Dispersão e Explosivo) são de alcance e condição, e
    // aparecem declaradas na ficha do Hatsu. Vale só nos dois Bloqueios.
    const _RIGIDEZ_REACOES = ['bdes', 'barm'];
    if (_RIGIDEZ_REACOES.indexOf(k) >= 0) {
        (char.hatsus || []).forEach(function (h, i) {
            if (!ativos[i]) return;
            if ((h.efeitos || []).indexOf('rt_e14') < 0) return;
            const esc = (h.specialChoices || {})['rt_e14'];
            if (esc !== 'rigidez') return;
            const copias = (h.efeitos || []).filter(function (x) { return x === 'rt_e14'; }).length;
            add('Aura Perigosa Incomum — Rigidez (' + (h.nome || ('Hatsu ' + (i + 1))) + ')', copias);
        });
    }

    // ── Instâncias Shingen-Ryu ──────────────────────────────────────────────
    // Ágil, nível 1: "+2 na Esquiva e na Esquiva Acrobática."
    const inst = char.instancias || {};
    if ((parseInt(inst.agil) || 0) >= 1 && _REAC_ESQUIVAS.indexOf(k) >= 0) {
        add('Instância Ágil', 2);
    }

    // Combatente Rápido, nível 2: "+2 na CA OU Ações de Esquivas" — escolha do
    // jogador, guardada em char.instanciaEscolhas. Só conta aqui se ele escolheu
    // Esquivas; se escolheu CA, vai para o calcBonusCAInstancia.
    if ((parseInt(inst.combatente_rapido) || 0) >= 2 && _REAC_ESQUIVAS.indexOf(k) >= 0
        && ((char.instanciaEscolhas || {}).combatente_rapido_2 === 'esquiva')) {
        add('Instância Combatente Rápido', 2);
    }

    // ── Inclinações de Combate ──────────────────────────────────────────────
    // Defensiva Bruta, Básico: "+2 no Bloqueio Desarmado."
    // Defensiva Precisa, Intermediário: "+2 no resultado final do Bloqueio Armado."
    const ci = char.combatInclinations || {};
    if ((parseInt(ci.defensiva_bruta) || 0) >= 1 && k === 'bdes') {
        add('Defensiva Bruta (Básico)', 2);
    }
    if ((parseInt(ci.defensiva_precisa) || 0) >= 2 && k === 'barm') {
        add('Defensiva Precisa (Intermediário)', 2);
    }

    // Defensiva Reativa Ágil, Intermediário: "Some o dobro da proficiência na
    // Esquiva Acrobática." Dobrar = a proficiência passa a contar 2× EM VEZ de 1×.
    // Com PB 2 e proficiência em Acrobacia, o total vai de DES+2 para DES+4; com
    // PB 3, de DES+3 para DES+6. Como a fórmula base (modAcrobacia na mesa, ou a
    // perícia na ficha) já soma 1×, o que falta somar aqui é exatamente +1 PB.
    // Com Especialização a perícia já conta 2×: dobrar leva a 4×, então o extra
    // é 2× PB. É a leitura literal de "dobre a proficiência".
    if ((parseInt(ci.defensiva_reativa_agil) || 0) >= 2 && k === 'acro') {
        const pb = Math.max(2, Math.floor(((parseInt(char.level) || 1) - 1) / 4) + 2);
        const temAcro = (char.skills || []).indexOf('Acrobacia') >= 0;
        const expAcro = (char.expertise || []).indexOf('Acrobacia') >= 0;
        // Sem proficiência em Acrobacia não há o que dobrar.
        if (expAcro) add('Defensiva Reativa Ágil (proficiência dobrada)', pb * 2, 'Acrobacia com Especialização: 2× → 4×');
        else if (temAcro) add('Defensiva Reativa Ágil (proficiência dobrada)', pb, 'Acrobacia proficiente: 1× → 2×');
    }

    // Mestre do Fluxo, nível 2: "1x por rodada, qualquer reação sua possui +2 no
    // resultado." É CONDICIONAL (uma vez por rodada), então NÃO entra no total —
    // somar automático daria +2 em toda reação da rodada. Sai como fonte marcada
    // `condicional`, para a ficha mostrar "disponível" e o jogador aplicar na que
    // escolher. Mesma ideia das fontes desligadas do modal de Dano Recebido.
    if ((parseInt(inst.mestre_do_fluxo) || 0) >= 2) {
        fontes.push({ nome: 'Instância Mestre do Fluxo', valor: 2, condicional: true,
            condicao: '1× por rodada, na reação que você escolher' });
    }

    return { total: total, fontes: fontes };
};

// ── Margem de acerto crítico ─────────────────────────────────────────────────
// O app não tinha esse campo, e três coisas do livro mexem nele — nenhuma valia:
//   ri_e9 Aura Afiada (Reforço)  "Reduz a margem em 1 (máx. 2 usos)"
//   Instância Assassino Veterano N2  "Crítico em 18+"
//   Instância Executor N1  "+1 na margem (19, ou 18 se a arma já tiver Crítico)"
// Base 20 e PISO 18: acumular nunca desce abaixo disso.
// A do Executor é CONDICIONAL — vale só no golpe decisivo, não em todo ataque —,
// então sai em `condicionais` e não entra no valor, como o Mestre do Fluxo nas
// reações. A Aura Afiada é efeito de Hatsu: só conta com o Hatsu ativo.
window.MARGEM_CRITICO_BASE = 20;
window.MARGEM_CRITICO_PISO = 18;

window.calcMargemCritico = function (char) {
    const base = window.MARGEM_CRITICO_BASE;
    const piso = window.MARGEM_CRITICO_PISO;
    const fontes = [];
    const condicionais = [];
    if (!char) return { valor: base, base: base, piso: piso, fontes: fontes, condicionais: condicionais };
    let reducao = 0;

    // ri_e9 Aura Afiada: −1 por compra, teto de 2 usos, só com o Hatsu ativo.
    const ativos = char.hatsusAtivos || {};
    (char.hatsus || []).forEach(function (h, i) {
        if (!ativos[i] || !h) return;
        const n = Math.min(2, (h.efeitos || []).filter(function (id) { return id === 'ri_e9'; }).length);
        if (n > 0) {
            reducao += n;
            fontes.push({ nome: 'Aura Afiada (' + (h.nome || ('Hatsu ' + (i + 1))) + ')', valor: n });
        }
    });

    // Instância Assassino Veterano, nível 2: "Crítico em 18+" — valor absoluto, que
    // com o piso 18 equivale a −2. Fica como −2 para somar com as outras fontes.
    const inst = char.instancias || {};
    if ((parseInt(inst.assassino_veterano) || 0) >= 2) {
        reducao += 2;
        fontes.push({ nome: 'Instância Assassino Veterano', valor: 2 });
    }

    // Instância Executor, nível 1: só no golpe decisivo.
    if ((parseInt(inst.executor) || 0) >= 1) {
        condicionais.push({ nome: 'Instância Executor', valor: 1, condicao: 'só no golpe decisivo' });
    }

    const valor = Math.max(piso, base - reducao);
    return {
        valor: valor, base: base, piso: piso,
        reducao: reducao,
        // Quanto foi perdido para o piso, para a ficha poder avisar.
        perdidoNoPiso: Math.max(0, (base - reducao) < piso ? piso - (base - reducao) : 0),
        fontes: fontes, condicionais: condicionais,
    };
};

// ── Bônus nas jogadas de ACERTO vindos de Instâncias e Inclinações ───────────
// Até aqui o acerto só somava bônus de restrições e efeitos do Hatsu (o ACERTO_BNF_MAP
// em hatsu-detail.js). Instância e Inclinação não chegavam a nenhuma jogada — era a
// lacuna "Acerto não lê combatInclinations" do backlog.
// Vale para o ataque com arma E para o Hatsu, por isso fica aqui e não no detalhe.

// ── Surtos de Loucura ────────────────────────────────────────────────────────
// As quatro tabelas existiam no init.js, mas numa versão ANTIGA e diferente da do
// livro: dez faixas em cada uma onde o livro tem cinco e seis, textos que não
// batiam, e três dados errados —
//
//   Curta:              duração 1d6 rodadas  →  o livro diz 1d10 rodadas
//   Indeterminado Leve: rolava 1d12          →  o livro diz 1d8
//   Indeterminado Pesado: rolava 1d100       →  o livro diz 1d12
//
// A lista "Leve" do app também misturava as duas: Covardia, Dupla Personalidade,
// Impulsividade e Instinto Assassino são do PESADO, e estavam entre as leves.
// Um jogador a 50% podia tirar "Instinto Assassino", que é efeito de 25%.
//
// As tabelas mudaram de casa para cá, e não para o init.js, para poderem ser
// conferidas contra o livro sem abrir a interface.
//
// O livro chama as duas últimas de "Indeterminado", e não "Permanente": elas
// "permanecem até o ponto de sanidade ser restaurado". Fichas salvas antes disso
// guardaram a categoria como texto, então SANIDADE_CATEGORIA_LEGADO traduz as
// antigas para as novas na hora de pintar o cartão.
window.SANIDADE_SURTOS = {
    90: {
        cat: 'CURTA DURAÇÃO', cor: '#fbbf24', dado: '1d100', faces: 100,
        duracaoFaces: 10, duracaoUnidade: 'rodada',
        tabela: [
            [1, 20, 'Vontade avassaladora de comer coisas estranhas como terra, limo ou restos. Fica Envenenado.'],
            [21, 40, 'Fica Amedrontado e deve usar sua ação para se mover a cada rodada, fugindo da fonte do medo.'],
            [41, 60, 'Começa a balbuciar e fica incapaz de falar ou de usar um Hatsu que dependa de comandos verbais.'],
            [61, 80, 'Deve usar sua ação a cada rodada para atacar a criatura mais próxima à sua frente ou à sua direita.'],
            [81, 100, 'Faz o que qualquer um mandar, desde que não seja obviamente suicida.'],
        ]
    },
    75: {
        cat: 'LONGA DURAÇÃO', cor: '#f87171', dado: '1d100', faces: 100,
        duracaoFaces: 10, duracaoUnidade: 'hora',
        tabela: [
            [1, 20, 'Sente-se obrigado a repetir uma atividade específica que custa sua ação principal e é irrelevante para o combate (lavar as mãos, contar moedas). Não gastar a ação a cada 3 rodadas custa −1 de sanidade a cada 3 rodadas.'],
            [21, 40, 'Fica ligado a uma pessoa como um "talismã da sorte": desvantagem em ataques, testes de habilidade e testes de resistência enquanto estiver a mais de 1,5 m dela.'],
            [41, 55, 'Experimenta uma alucinação poderosa e se vê sofrendo (ou apaixonado) por algo no contexto da cena, desligando-se do que acontece ao redor.'],
            [56, 70, 'Começa a balbuciar e fica incapaz de falar ou de usar um Hatsu que dependa de comandos verbais.'],
            [71, 86, 'Tremores e tiques incontroláveis: desvantagem em todas as jogadas que envolvam Força ou Destreza.'],
            [87, 100, 'Amnésia parcial. Desconfia e não reconhece outras pessoas além de si mesmo, de suas habilidades e de seus equipamentos.'],
        ]
    },
    50: {
        cat: 'INDETERMINADO LEVE', cor: '#a78bfa', dado: '1d8', faces: 8,
        duracaoFaces: null, duracaoUnidade: null,
        lista: [
            'Inclinação Negativa: Avareza',
            'Inclinação Negativa: Cleptomania',
            'Inclinação Negativa: Desvio de Atenção',
            'Inclinação Negativa: Megalomania',
            'Inclinação Negativa: Mente de Criança (penalidade de −5 em Intuição)',
            'Inclinação Negativa: Paranoia',
            'Inclinação Negativa: Pesadelos',
            'Inclinação Negativa: Visões de Morte',
        ]
    },
    25: {
        cat: 'INDETERMINADO PESADO', cor: '#ff4df7', dado: '1d12', faces: 12,
        duracaoFaces: null, duracaoUnidade: null,
        lista: [
            'Inclinação Negativa: Covardia',
            'Inclinação Negativa: Dupla Personalidade',
            'Inclinação Negativa: Impulsividade',
            'Inclinação Negativa: Instinto Assassino',
            'Não reconhece nenhum aliado, considera todos inimigos — OU reconhece o inimigo como seu melhor amigo.',
            'Arranca os cabelos gritando de horror (Fascinado).',
            'Machuca os olhos tentando arrancá-los enquanto grita (Ataque mirado).',
            'Tenta estrangular um aliado, ou a si mesmo se estiver lutando sozinho.',
            'Esquece a própria identidade, perdendo seu Hatsu até retomar a memória ou a sanidade.',
            'Atitude suicida: tenta se matar ou se jogar no perigo que causou a insanidade.',
            'Sem ação e totalmente sugestionável, faz o que os outros mandam e perde a vontade própria.',
            'Sempre que sofrer dano, deve passar num teste de resistência de Sabedoria CD 15 ou o dano também reduz sua sanidade.',
        ]
    },
};
window.SANIDADE_CATEGORIA_LEGADO = {
    'PERMANENTE LEVE': 'INDETERMINADO LEVE',
    'PERMANENTE PESADO': 'INDETERMINADO PESADO',
};

// Sorteia o resultado de um surto na faixa dada. Separado da interface para poder
// ser conferido contra o livro sem abrir a tela.
window.rolarSurto = function (faixa, rng) {
    const cfg = (window.SANIDADE_SURTOS || {})[faixa];
    if (!cfg) return null;
    const r = rng || function (n) { return Math.floor(Math.random() * n) + 1; };
    const roll = r(cfg.faces);
    const resultado = cfg.lista
        ? (cfg.lista[roll - 1] || cfg.lista[0])
        : ((cfg.tabela.filter(function (e) { return roll >= e[0] && roll <= e[1]; })[0] || [0, 0, '—'])[2]);
    const durVal = cfg.duracaoFaces ? r(cfg.duracaoFaces) : null;
    const duracao = durVal == null
        ? 'Indeterminado'
        : (durVal + ' ' + cfg.duracaoUnidade + (durVal !== 1 ? 's' : ''));
    return { categoria: cfg.cat, cor: cfg.cor, dado: cfg.dado, roll: roll,
             resultado: resultado, duracao: duracao, duracaoValor: durVal };
};

// ── Recuperando Sanidade ─────────────────────────────────────────────────────
// Seis rotas, todas com +INT. Três delas dependem da Ação Protagonista, que até
// hoje não existia no app — é por isso que a recuperação inteira estava de fora.
//
// 'auto' marca as que o app aplica sozinho, porque o gatilho é mecânico e o app
// o enxerga: receber a Ação Protagonista e tirar 20 natural. As outras quatro
// são de mesa (um descanso, cumprir o que ama, o Foco de Caça) ou dependem de um
// julgamento que só o jogador faz — se a Ação Protagonista foi BEM SUCEDIDA.
window.SANIDADE_RECUPERACAO = [
    { id: 'receber_ap', dado: '1d4',  faces: 4,  qtd: 1, auto: true,  icone: '⭐',
      rotulo: 'Ao receber uma Ação Protagonista' },
    { id: 'descanso',   dado: '1d8',  faces: 8,  qtd: 1, auto: false, icone: '🛏',
      rotulo: 'Descanso Longo' },
    { id: 'usar_ap',    dado: '1d10', faces: 10, qtd: 1, auto: false, icone: '🎯',
      rotulo: 'Ação Protagonista bem sucedida' },
    { id: 'o_que_ama',  dado: '2d6',  faces: 6,  qtd: 2, auto: false, icone: '❤️',
      rotulo: 'Cumprir o que gosta ou ama' },
    { id: 'foco_caca',  dado: '2d12', faces: 12, qtd: 2, auto: false, icone: '🏹',
      rotulo: 'Cumprir objetivos do Foco de Caça' },
    { id: 'natural20',  dado: '1d20', faces: 20, qtd: 1, auto: true,  icone: '🎲',
      rotulo: 'Resultado 20 em qualquer rolagem' },
];
window.rotaSanidade = function (id) {
    return (window.SANIDADE_RECUPERACAO || []).filter(function (r) { return r.id === id; })[0] || null;
};

// Quanto uma rota devolve: os dados mais o modificador de INT.
window.calcRecuperacaoSanidade = function (char, id, rng) {
    const rota = window.rotaSanidade(id);
    if (!rota || !char) return null;
    const r = rng || function (n) { return Math.floor(Math.random() * n) + 1; };
    const dados = [];
    for (let i = 0; i < rota.qtd; i++) dados.push(r(rota.faces));
    const _int = window.calcAtributoEfetivo
        ? window.calcAtributoEfetivo(char, 'INT').mod
        : Math.floor((((char.attributes || {}).INT || {}).value - 10) / 2) || 0;
    const soma = dados.reduce(function (a, b) { return a + b; }, 0);
    // O modificador de INT pode ser negativo; a recuperação nunca vira dano.
    const total = Math.max(0, soma + _int);
    return { rota: rota, dados: dados, int: _int, total: total };
};

// ── Rolagem com Ênfase ───────────────────────────────────────────────────────
// "O jogador rola 2d20 e seleciona o resultado inferior ou superior mais distante
//  do valor 10. Em caso de empate um novo dado é rolado. Caso o resultado seja
//  superior, qualquer penalidade ou bônus cabível é adicionado. Caso o resultado
//  seja inferior, qualquer bônus cabível se torna penalidade."
//
// O app tinha a Ênfase pela metade, e errada em três pontos:
//   1. media a distância a partir de 10,5 (o meio do d20) e não de 10. Com 10,5
//      nunca existe empate — as distâncias caem sempre em meios diferentes — e
//      por isso o desempate do livro simplesmente não existia no código. Num 5 e
//      15 o app escolhia o 5 em silêncio, em vez de rolar um dado novo.
//   2. não havia desempate.
//   3. a INVERSÃO DO BÔNUS não existia em lugar nenhum: no exemplo do livro, um 5
//      com +3 dá 2, e o app dava 8.
// A primeira é o que torna as outras duas visíveis.
window.ENFASE_REFERENCIA = 10;
window.ENFASE_USOS_POR_SESSAO = 3;

// "Um jogador dispõe de apenas 3 usos de Ênfase por sessão."
window.enfaseUsosRestantes = function (char) {
    const max = window.ENFASE_USOS_POR_SESSAO || 3;
    return Math.max(0, max - (parseInt((char || {}).enfaseUsos) || 0));
};

// Soma o bônus com o sinal certo. Na falha da Ênfase TUDO que somava passa a
// subtrair — atributo, proficiência, Instâncias, Inclinações, RYU: o pacote
// inteiro (decisão de regra do Lucas, 28/10).
window.totalComEnfase = function (roll, bonusTotal, penalidadePlana) {
    const b = parseInt(bonusTotal) || 0;
    // A penalidade da falha anterior entra DEPOIS da inversão e nunca troca de
    // sinal: inverter uma penalidade a transformaria em prêmio exatamente na
    // rolagem seguinte à falha, que é o oposto do que o livro descreve.
    const p = parseInt(penalidadePlana) || 0;
    if (!roll) return b + p;
    return (roll.enfaseInferior ? (roll.total - b) : (roll.total + b)) + p;
};

// ── Perdendo Sanidade ────────────────────────────────────────────────────────
// "Hatsus que aplicam as seguintes condições reduzem a sanidade em 1 (valor
//  mínimo), por padrão." São onze, e todas as onze já existiam em
//  CONDICOES_POR_NIVEL — o que faltava era alguém ligar as duas coisas. Hoje um
//  Hatsu que aplica Abalado e Confuso tira 2 de sanidade do alvo, e nada na tela
//  dizia isso: a conta ficava na memória da mesa.
//
// A sanidade atingida é a do ALVO, que está em OUTRA ficha — então o app informa,
// ele não aplica. O que ele pode fazer, e faz, é não deixar a regra invisível.
//
// Os nomes aqui são os do CONDICOES_POR_NIVEL, não os do livro: o livro escreve
// "Amedrontado / Assustado / Aterrorizado" e "Enfeitiçado/Manipulado", e o banco
// do app chama de 'Amedrontado/Assustado' e 'Manipulado'. São as mesmas.
window.CONDICOES_QUE_REDUZEM_SANIDADE = [
    'Abalado',
    'Amedrontado/Assustado',
    'Condenado',
    'Confuso',
    'Desorientado',
    'Manipulado',
    'Exposto',
    'Fragilizado',
    'Incapacitado',
    'Queimado',
    'Vulnerável',
];
window.SANIDADE_POR_CONDICAO = 1;

// "A redução máxima da sanidade em um Hatsu será 75% da sanidade do alvo."
window.SANIDADE_TETO_POR_HATSU_PCT = 75;

// "Hatsus de Ilusão: −1 de sanidade por rodada OU dano psíquico determinado no
//  Hatsu." O app não tem uma marca formal de "Hatsu de Ilusão" — o mais perto é
//  o ma_e6 (Jogos Mentais), e as categorias que mais usariam ilusão ainda não
//  foram importadas. Então quem marca é o jogador, no próprio Hatsu.
window.ILUSAO_SANIDADE_OPCOES = [
    ['rodada',   '−1 de sanidade por rodada'],
    ['psiquico', 'Dano psíquico determinado no Hatsu'],
];

// Quais condições deste Hatsu cobram sanidade. Varre TODAS as escolhas gravadas
// em specialChoices, em vez de olhar efeito por efeito: assim qualquer picker que
// guarde um nome de condição — o eg3, o rt_m1, e os que ainda vão existir nas
// categorias que faltam — entra na conta sem precisar ser listado aqui.
//
// Conta por condição DISTINTA, e não por rodada comprada: o livro diz "Hatsus que
// aplicam as seguintes condições reduzem a sanidade em 1", uma vez por condição.
window.condicoesDeSanidadeDoHatsu = function (h) {
    const lista = window.CONDICOES_QUE_REDUZEM_SANIDADE || [];
    const sc = (h || {}).specialChoices || {};
    const achadas = {};
    const olhar = function (v) {
        if (typeof v === 'string') { if (lista.indexOf(v) >= 0) achadas[v] = true; return; }
        if (Array.isArray(v)) v.forEach(olhar);
    };
    Object.keys(sc).forEach(function (k) { olhar(sc[k]); });
    return Object.keys(achadas).sort();
};

// O resumo que a tela do Hatsu mostra. sanidadeAlvo é opcional e serve só para o
// teto virar um número concreto; sem ele, o teto fica em porcentagem.
window.calcSanidadeDoHatsu = function (h, sanidadeAlvo) {
    const condicoes = window.condicoesDeSanidadeDoHatsu(h);
    const porCondicao = window.SANIDADE_POR_CONDICAO || 1;
    const ilusao = (h || {}).ilusaoSanidade || '';
    const base = condicoes.length * porCondicao;
    const tetoPct = window.SANIDADE_TETO_POR_HATSU_PCT || 75;
    const san = parseInt(sanidadeAlvo);
    const teto = isNaN(san) ? null : Math.floor((san * tetoPct) / 100);
    return {
        condicoes: condicoes,
        porCondicao: porCondicao,
        base: base,
        ilusao: ilusao,
        ilusaoRotulo: (window.ILUSAO_SANIDADE_OPCOES || [])
            .filter(function (o) { return o[0] === ilusao; }).map(function (o) { return o[1]; })[0] || '',
        tetoPct: tetoPct,
        teto: teto,
        // Só vale a pena desenhar o cartão se houver alguma coisa a dizer.
        temAlgo: condicoes.length > 0 || !!ilusao,
    };
};

// ── Resultados de Falhas de Ênfase ───────────────────────────────────────────
// A Ênfase já concedia a Ação Protagonista ao falhar, mas o outro lado do trato
// — "traz impactos negativos imediatos" — não existia. Na prática a Ênfase era
// uma aposta sem risco: o jogador escolhia o modo mais extremo do jogo e, na
// falha, só ganhava coisa.
//
// A consequência depende do que a ação ERA, e isso o app não tem como saber:
// a mesma rolagem de Carisma pode ser uma negociação ou um blefe no meio do
// combate. Por isso ele pergunta, uma vez, no instante da falha.
window.ENFASE_FALHA_TIPOS = [
    { id: 'social', icone: '💬', rotulo: 'Ação Social',
      texto: 'Sua fala e compreensão ficam confusas e você continua piorando as coisas. As próximas 3 interações (com alvos diferentes ou falas importantes) são mal expressadas e interpretadas, gerando desconfiança e hostilidade sempre que possível.',
      sanidade: 0, rodadas: 0, penalidade: 0, interacoes: 3 },
    { id: 'combate_ativa', icone: '⚔️', rotulo: 'Ação Ativa em Combate',
      texto: 'Além de falhar no ataque/ação, suas próximas ações em combate recebem penalidade de −3 por 3 rodadas e você perde 7 de sanidade.',
      sanidade: -7, rodadas: 3, penalidade: -3, interacoes: 0 },
    { id: 'combate_passiva', icone: '🛡', rotulo: 'Ação Passiva/Reativa em Combate',
      texto: 'Os inimigos envolvidos no combate causam dano dobrado sobre você por 3 rodadas e recebem +3 em ataques e testes.',
      sanidade: 0, rodadas: 3, penalidade: 0, interacoes: 0 },
    { id: 'ambiental', icone: '🌍', rotulo: 'Ação Ambiental/Contextual',
      texto: 'O mestre rola na tabela de consequências do contexto da cena.',
      sanidade: 0, rodadas: 0, penalidade: 0, interacoes: 0, tabela: true },
];
window.ENFASE_FALHA_AMBIENTAL = [
    'Você deixa pistas da sua presença.',
    'O ambiente muda contra você.',
    'Você perde tempo ou um item precioso.',
    'Um detalhe importante passa despercebido.',
    'Você recebe informação demais e se confunde.',
    'Surge um custo financeiro ou material inesperado.',
    'Uma testemunha entende errado o ocorrido.',
    'Você atrai alguém curioso.',
    'Seu objetivo atual gera outro problema imediato.',
    'Surge um inimigo de poder similar ao último.',
];
window.tipoFalhaEnfase = function (id) {
    return (window.ENFASE_FALHA_TIPOS || []).filter(function (t) { return t.id === id; })[0] || null;
};

// A penalidade de −3 da Ação Ativa em Combate, enquanto durar. Fica fora da
// inversão da Ênfase de propósito: penalidade é penalidade, e inverter uma
// penalidade a transformaria em prêmio justamente na rolagem seguinte à falha.
window.calcPenalidadeEnfase = function (char) {
    const f = (char || {}).enfaseFalha;
    if (!f || !(f.rodadas > 0) || !(f.penalidade < 0)) return 0;
    return f.penalidade;
};

// ── Ação Protagonista ────────────────────────────────────────────────────────
// "Sempre que um personagem falhar em uma Jogada de Ênfase... ele recebe uma Ação
//  Protagonista."
//
// A economia não é por sessão nem por descanso: ela nasce do risco da Ênfase. E
// não acumula — enquanto a anterior não for gasta, uma nova falha não concede
// outra, e o app avisa isso ANTES de rolar (decisão do Lucas).
window.ACAO_PROTAGONISTA_MAX = 1;
window.ENFASE_FALHA_ABAIXO_DE = 10;

window.temAcaoProtagonista = function (char) {
    return ((parseInt((char || {}).acaoProtagonista) || 0) > 0);
};

// Chamado depois de cada rolagem em Ênfase. Devolve 'ganhou', 'jaTinha' (falhou
// mas já tem uma guardada) ou null (não falhou, ou não era Ênfase).
window.resolverEnfase = function (char, modo, total) {
    if (!char || modo !== 'ÊNFASE') return null;
    if (total >= (window.ENFASE_FALHA_ABAIXO_DE || 10)) return null;
    const atual = parseInt(char.acaoProtagonista) || 0;
    if (atual >= (window.ACAO_PROTAGONISTA_MAX || 1)) return 'jaTinha';
    char.acaoProtagonista = atual + 1;
    return 'ganhou';
};

// As TRÊS opções do livro. As duas primeiras são REROLAGENS com Vantagem ou
// Desvantagem (2d20), e não a troca por um único d20 — é uma diferença grande de
// probabilidade, e foi onde a primeira versão deste código errou.
//
// "Penalizar" e "subtrair do inimigo" rolam e mostram o número, mas não aplicam
// nada sozinhas: a ficha não tem a rolagem do inimigo em mãos — quem tem é o
// mestre. Elas entregam o dado pronto, no histórico e no Discord.
window.ACAO_PROTAGONISTA_USOS = [
    { id: 'virada', icone: '🎲', dado: '2d20', modo: 'VANTAGEM', alvo: 'voce',
      rotulo: 'Virada do Protagonista',
      nota: 'Role a SUA rolagem de novo, com Vantagem.' },
    { id: 'penalizar', icone: '⬇️', dado: '2d20', modo: 'DESVANTAGEM', alvo: 'inimigo',
      rotulo: 'Penalizar Ação do Inimigo',
      nota: 'O inimigo rola de novo, com Desvantagem. O mestre aplica.' },
    { id: 'impulso_somar', icone: '➕', dado: '3d6', modo: null, alvo: 'voce',
      rotulo: 'Impulso Dramático — somar',
      nota: 'Role 3d6 e SOME o resultado à sua rolagem anterior.' },
    { id: 'impulso_subtrair', icone: '➖', dado: '3d6', modo: null, alvo: 'inimigo',
      rotulo: 'Impulso Dramático — subtrair',
      nota: 'Role 3d6 e SUBTRAIA o resultado da rolagem de um inimigo.' },
];
window.usoAcaoProtagonista = function (id) {
    return (window.ACAO_PROTAGONISTA_USOS || []).filter(function (u) { return u.id === id; })[0] || null;
};

window.calcBonusAcerto = function (char) {
    const fontes = [];
    let total = 0;
    if (!char) return { total: 0, fontes: fontes };
    const add = function (nome, valor, condicao) {
        if (!(valor > 0)) return;
        total += valor;
        fontes.push({ nome: nome, valor: valor, condicao: condicao || '' });
    };

    // Instância Observador, nível 1: "+3 para acertar."
    const inst = char.instancias || {};
    if ((parseInt(inst.observador) || 0) >= 1) add('Instância Observador', 3);

    // A Decisiva SAIU daqui. O texto dela é "Ao utilizar uma ação protagonista, o
    // ataque ganha +2 no acerto e +1 grau de dano" — e o app somava os +2 em TODO
    // ataque, ignorando a condição. Era super-aplicação, não decoração: dava um
    // bônus que a regra condiciona.
    //
    // Agora ela é ARMADA quando o jogador gasta a Ação Protagonista (que até
    // ontem não existia no app, e é por isso que a condição não tinha como ser
    // verificada) e CONSUMIDA pelo ataque seguinte. Ver decisivaArmada, abaixo.
    //
    // O Observador fica: o nível 1 dele é "+3 para acertar", sem condição nenhuma.
    // (O nível 2 tem condição, e é um dos situacionais do painel novo.)

    // O RYU NÃO entra aqui. Esta função é compartilhada pela arma e pelo Hatsu, e o
    // RYU só vale em combate direto (corpo-a-corpo ou arremesso) — somar no cálculo
    // comum faria o bônus aparecer também num Hatsu de área a 30m. Quem decide é
    // cada ponto de rolagem, com a arma ou o Hatsu em mãos: ver calcBonusAcertoRyu
    // logo abaixo, e ryuAlcancaArma / ryuAlcancaHatsu (nen-affinity.js).

    return { total: total, fontes: fontes };
};

// ── A parte do acerto que depende de QUAL ataque é ───────────────────────────
// Separada de calcBonusAcerto porque aquela não sabe com o que o jogador está
// batendo, e o RYU precisa saber. Devolve 0 quando o princípio está desligado ou
// quando o ataque está fora do alcance dele, então os dois pontos de rolagem
// somam o resultado sem nenhum if por perto.
window.calcBonusAcertoRyu = function (char, alcanca) {
    const r = window.calcRyuAtivo ? window.calcRyuAtivo(char) : null;
    if (!r || !alcanca) return { total: 0, ryu: r };
    return { total: r.ataqueDano, ryu: r };
};


// ── Efeitos que prometiam número e não tinham gatilho ────────────────────────
// Cinco efeitos cujo texto traz um número e que, até aqui, eram lidos SÓ pelo
// banco: `grep` de cada id devolvia um arquivo só. O jogador pagava o P.N e
// recebia uma frase.
//
// Eles não são todos iguais, e é por isso que precisaram de desenhos diferentes:
//
//   ri_e24 Carga de Energia   — "dobra o dano do próximo ataque (1x por combate)"
//   ri_e31 Força Descomunal   — "gasta 15% de aura: dobra o bônus de Força"
//        → os dois são ARMADOS pelo jogador e consumidos pela rolagem seguinte,
//          como a Decisiva. Quem decide qual golpe é "o próximo" é ele.
//
//   ri_e26 Vitalidade Extra   — "recupera 1d6+CON ao cair abaixo de 50% da vida"
//   ri_e32 Resiliência Suprema— "quando cairia a 0 PV, recupera 30% do PV máximo"
//        → esses dois têm gatilho MECÂNICO: o app enxerga o PV cruzando o limiar
//          e aplica sozinho. Não há o que perguntar.
//
//   em_e8  Stalker            — "+1 para encontrar/acertar (máx. +3)"
//        → entra no acerto do próprio Hatsu, com teto, uma vez por compra.
window.EFEITOS_ARMAVEIS = [
    { id: 'ri_e24', icone: '⚡', nome: 'Carga de Energia', escopo: 'combate',
      custoAura: 0, rotulo: 'Dobra o dano do próximo ataque',
      nota: 'Uma vez por combate.' },
    { id: 'ri_e31', icone: '💪', nome: 'Força Descomunal', escopo: 'livre',
      custoAura: 15, rotulo: 'Dobra o bônus de Força no próximo Teste ou Ataque',
      nota: 'Custa 15% de aura por uso.' },
];
window.efeitoArmavel = function (id) {
    return (window.EFEITOS_ARMAVEIS || []).filter(function (e) { return e.id === id; })[0] || null;
};

// Quantas vezes o personagem comprou um efeito, somando TODOS os Hatsus. Um
// efeito comprado em dois Hatsus diferentes continua sendo o mesmo recurso do
// personagem — é ele que arma, não o Hatsu.
window.comprasDoEfeito = function (char, id) {
    let n = 0;
    ((char || {}).hatsus || []).forEach(function (h) {
        n += ((h || {}).efeitos || []).filter(function (x) { return x === id; }).length;
    });
    return n;
};
window.temEfeito = function (char, id) { return window.comprasDoEfeito(char, id) > 0; };

// Armados ficam em char.efeitosArmados. Usos gastos ficam em char.efeitosUsados,
// por escopo: 'combate' zera no botão de novo combate; 'dia' segue a data, no
// mesmo molde do uso grátis diário do REN (isRenFreeUsoDisponivel).
window.efeitoArmado = function (char, id) { return !!(((char || {}).efeitosArmados) || {})[id]; };
// O escopo pode estar em QUALQUER uma das duas listas — os armáveis e as
// recuperações automáticas. Procurar só na primeira fazia a Resiliência Suprema,
// que é de 1x por DIA, ser tratada como 1x por combate: uma vez usada, ela nunca
// mais voltava, porque a data gravada era lida como "usado" para sempre.
window.escopoDoEfeito = function (id) {
    const e = (window.EFEITOS_ARMAVEIS || []).concat(window.RECUPERACOES_PV || [])
        .filter(function (x) { return x.id === id; })[0];
    return (e && e.escopo) || 'combate';
};
window.efeitoUsado = function (char, id) {
    const u = ((char || {}).efeitosUsados) || {};
    const escopo = window.escopoDoEfeito(id);
    if (escopo === 'livre') return false;               // sem limite de uso: o limite é a aura
    if (escopo === 'dia') return u[id] === new Date().toLocaleDateString('pt-BR');
    return !!u[id];
};
window.marcarEfeitoUsado = function (char, id, escopo) {
    if (!char.efeitosUsados) char.efeitosUsados = {};
    char.efeitosUsados[id] = (escopo === 'dia') ? new Date().toLocaleDateString('pt-BR') : true;
};
window.armarEfeito = function (char, id) {
    const e = window.efeitoArmavel(id);
    if (!e || !window.temEfeito(char, id) || window.efeitoUsado(char, id)) return null;
    if (e.custoAura > 0 && (char.vitals.aura || 0) < e.custoAura) return 'semAura';
    if (e.custoAura > 0) char.vitals.aura = Math.max(0, (char.vitals.aura || 0) - e.custoAura);
    if (!char.efeitosArmados) char.efeitosArmados = {};
    char.efeitosArmados[id] = true;
    if (e.escopo !== 'livre') window.marcarEfeitoUsado(char, id, e.escopo);
    return 'ok';
};
window.consumirEfeito = function (char, id) {
    if (!window.efeitoArmado(char, id)) return false;
    delete char.efeitosArmados[id];
    return true;
};

// ── Recuperações automáticas ─────────────────────────────────────────────────
// Devolvem o quanto recuperar, ou 0. Quem chama é o updateVital, no instante em
// que o PV cruza o limiar — é só ali que a condição existe.
window.RECUPERACOES_PV = [
    { id: 'ri_e26', icone: '❤️', nome: 'Vitalidade Extra', escopo: 'combate',
      gatilho: 'abaixo de 50% da vida', formula: '1d6+CON' },
    { id: 'ri_e32', icone: '🛡', nome: 'Resiliência Suprema', escopo: 'dia',
      gatilho: 'quando cairia a 0 PV', formula: '30% do PV máximo' },
];
window.calcRecuperacaoPV = function (char, id, rng) {
    if (!char || !window.temEfeito(char, id) || window.efeitoUsado(char, id)) return 0;
    const r = rng || function (n) { return Math.floor(Math.random() * n) + 1; };
    const max = (char.vitals || {}).hpMax || 0;
    if (id === 'ri_e26') {
        const con = window.calcAtributoEfetivo
            ? window.calcAtributoEfetivo(char, 'CON').mod
            : Math.floor(((((char.attributes || {}).CON || {}).value || 10) - 10) / 2);
        return Math.max(1, r(6) + con);
    }
    if (id === 'ri_e32') return Math.max(1, Math.round(max * 0.3));
    return 0;
};

// ── em_e8 Stalker: +1 para acertar por compra, teto +3 ───────────────────────
// O texto é "Marca alvo e localiza-o por 1h ou 100m OU +1 para encontrar/acertar
// (máx. +3)". O "ou" é escolha de compra: cada cópia vale uma coisa ou a outra.
window.STALKER_TETO = 3;
window.STALKER_ESCOLHA_ACERTO = 'acerto';
window.bonusStalker = function (h) {
    if (!h) return 0;
    const sc = h.specialChoices || {};
    const copias = (h.efeitos || []).filter(function (id) { return id === 'em_e8'; }).length;
    let n = 0;
    for (let i = 0; i < copias; i++) {
        const k = (window.chaveCopia ? window.chaveCopia('em_e8', i) : (i ? 'em_e8#' + i : 'em_e8'));
        if (sc[k] === window.STALKER_ESCOLHA_ACERTO) n++;
    }
    return Math.min(window.STALKER_TETO, n);
};

// ── Decisiva: armada pela Ação Protagonista ──────────────────────────────────
// "Ao utilizar uma ação protagonista, o ataque ganha +2 no acerto e +1 grau de
//  dano (se acertar)."
// Fica guardada em char.decisivaArmada e vale para o PRÓXIMO ataque, seja com
// arma ou com Hatsu. É assim porque a ficha não tem como saber sozinha qual dos
// ataques do turno é "o da ação protagonista" — quem sabe é o jogador, e ele diz
// ao gastar o recurso.
window.DECISIVA_ACERTO = 2;
window.DECISIVA_GRAUS = 1;
window.temDecisiva = function (char) {
    return (parseInt(((char || {}).combatInclinations || {}).decisiva) || 0) >= 1;
};
window.decisivaArmada = function (char) { return !!((char || {}).decisivaArmada); };
window.armarDecisiva = function (char) {
    if (!window.temDecisiva(char)) return false;
    char.decisivaArmada = true;
    return true;
};
window.consumirDecisiva = function (char) {
    if (!window.decisivaArmada(char)) return false;
    delete char.decisivaArmada;
    return true;
};

// ── Bônus que dependem de uma situação ───────────────────────────────────────
// Seis promessas numéricas de Instância e de Inclinação que não eram lidas por
// cálculo nenhum — ficavam como texto no cartão e o jogador somava de cabeça, se
// lembrasse. Nenhuma delas pode entrar num total: todas dependem de algo que a
// ficha não enxerga (estar montado, o alvo estar agarrado, ter observado o alvo
// por uma rodada). Então elas seguem o padrão que o app já usa nas Reações e na
// margem de crítico: aparecem com o NÚMERO e com a CONDIÇÃO, para o jogador
// aplicar na mão sabendo exatamente quanto é.
//
// O que NÃO está aqui, de propósito:
//   Ágil N2       — virou CA de verdade (ver calcBonusCAInstancia)
//   Decisiva      — virou gatilho da Ação Protagonista (acima)
//   Observador N1 — é incondicional e já entra no calcBonusAcerto
window.calcBonusSituacionais = function (char) {
    const out = [];
    if (!char) return out;
    const inst = char.instancias || {};
    const ci = char.combatInclinations || {};
    const nvI = id => parseInt(inst[id]) || 0;
    const nvC = id => parseInt(ci[id]) || 0;

    if (nvI('domadora') >= 1) out.push({ nome: 'Domadora I', valor: '+2',
        onde: 'testes', condicao: 'escalar, montar e se manter sobre criaturas e veículos' });
    if (nvI('domadora') >= 2) out.push({ nome: 'Domadora II', valor: '+1 grau/passo',
        onde: 'dano', condicao: 'corpo a corpo contra a criatura em que você está montado' });
    if (nvI('observador') >= 2) out.push({ nome: 'Observador II', valor: '−3',
        onde: 'no ataque do inimigo', condicao: 'alvos que você observou por 1 rodada inteira' });
    if (nvC('investida_poderosa') >= 2) out.push({ nome: 'Investida Poderosa II', valor: '+5',
        onde: 'dano', condicao: 'no ataque de Ação Bônus após Disparada de 6 m — ou empurre 4 m, à escolha' });
    if (nvC('imobilizador') >= 2) out.push({ nome: 'Imobilizador (REN)', valor: '+2 graus/passos',
        onde: 'dano', condicao: 'gastando REN contra alvo agarrado, no lugar do +1 no ataque' });
    if (nvC('combate_montado') >= 3) out.push({ nome: 'Combate Montado III', valor: '+2',
        onde: 'CA ou dano', condicao: 'do veículo ou da montaria que você conduz, à sua escolha' });
    return out;
};

// ── +2 na CA da Instância Combatente Rápido ──────────────────────────────────
// A outra metade da escolha do nível 2: "+2 na CA ou Ações de Esquivas". Se o
// jogador escolheu CA, o bônus entra aqui; se escolheu Esquivas, entra no
// calcBonusReacao. Nunca nos dois.
window.calcBonusCAInstancia = function (char) {
    const fontes = [];
    let total = 0;
    if (!char) return { total: 0, fontes: fontes };
    const inst = char.instancias || {};
    if ((parseInt(inst.combatente_rapido) || 0) >= 2
        && ((char.instanciaEscolhas || {}).combatente_rapido_2 === 'ca')) {
        total += 2;
        fontes.push({ nome: 'Instância Combatente Rápido', valor: 2 });
    }
    // Ágil II: "quem te ataca tem −3 no acerto". O app não tem lado do atacante —
    // ele nunca rola o ataque do inimigo — e −3 na rolagem de quem ataca é a mesma
    // conta que +3 na CA de quem defende. É permanente e sem condição, então entra
    // no total, com o rótulo dizendo de onde vem para ninguém achar que é bug.
    if ((parseInt(inst.agil) || 0) >= 2) {
        total += 3;
        fontes.push({ nome: 'Instância Ágil II (quem te ataca tem −3)', valor: 3 });
    }
    return { total: total, fontes: fontes };
};

// ── CA vinda das Inclinações de Combate ──────────────────────────────────────
// Antes NENHUMA Inclinação chegava à CA: calcCAAtual somava armadura, escudo,
// Instância (Combatente Rápido) e princípios, e parava ali. Duas inclinações
// cobram CA como PREÇO do próprio nível Básico ("+1 grau ... e você fica com −1
// na CA") — esse desconto é permanente e entra no total, inclusive negativo.
//
// O resto é condicional e segue o padrão que o app já usa nas Reações e na margem
// de crítico: aparece na lista para o jogador aplicar na mão, mas fica FORA do
// total, porque a ficha não sabe quem é o alvo marcado nem se o REN está no ataque.
//
// As duas MAESTRIAS DE ARMADURA não entram aqui: elas mexem na CA DA ARMADURA e
// dependem de qual peça está vestida, então vivem em calcCAArmadura (sheet.js).
window.calcBonusCAInclinacao = function (char) {
    const fontes = [], condicionais = [];
    let total = 0;
    if (!char) return { total: 0, fontes: fontes, condicionais: condicionais };
    const ci = char.combatInclinations || {};
    const nv = function (id) { return parseInt(ci[id]) || 0; };

    if (nv('ofensiva_bruta') >= 1) {
        total -= 1;
        fontes.push({ nome: 'Ofensiva Bruta', valor: -1 });
    }
    if (nv('ofensiva_precisa') >= 1) {
        total -= 1;
        fontes.push({ nome: 'Ofensiva Precisa', valor: -1 });
    }

    if (nv('defensiva_precisa') >= 1) {
        condicionais.push({ nome: 'Defensiva Precisa', valor: 1, condicao: 'só contra o alvo marcado' });
    }
    if (nv('ofensiva_bruta') >= 1) {
        condicionais.push({ nome: 'Ofensiva Bruta (REN)', valor: -2, condicao: 'substitui o −1 nos turnos com REN (lá são +2 graus)' });
    }
    if (nv('ofensiva_precisa') >= 1) {
        condicionais.push({ nome: 'Ofensiva Precisa (SHU)', valor: -2, condicao: 'substitui o −1 nos turnos com SHU (lá são +2 graus)' });
    }
    if (nv('fluida') >= 1) {
        condicionais.push({ nome: 'Fluida', valor: 2, condicao: 'troque até 2 pontos entre acerto e CA no início do seu turno' });
    }
    return { total: total, fontes: fontes, condicionais: condicionais };
};

// Resumo para a ficha: todas as reações que têm algum bônus agora.
// [{ k, nome, formula, total, fontes }]
window.resumoBonusReacoes = function (char) {
    return (window.REACOES_HXH || []).map(function (r) {
        const b = window.calcBonusReacao(char, r.k);
        return { k: r.k, nome: r.n, formula: r.f, total: b.total, fontes: b.fontes };
    }).filter(function (r) { return r.total > 0; });
};

// Reações máximas do personagem. Já existia embutido na ficha (sheet.js); virou função
// para o contador de rodada poder somar as Reações concedidas pelo ZETSU ao completar.
window.calcReacoesMax = function (char) {
    if (!char || !char.attributes) return 7;
    const sab = ((char.attributes.SAB || {}).value) || 10;
    const analitica = ((char.combatInclinations || {}).analitica || 0) >= 1 ? 2 : 0;
    // Noção do Perigo soma +3 Reações — o bônus estava escrito na inclinação e
    // nunca era aplicado.
    let incl = 0;
    if (window.inclinacoesGeraisDoPersonagem) {
        window.inclinacoesGeraisDoPersonagem(char).forEach(function (n2) {
            incl += (window.INCLINACAO_REACOES || {})[n2] || 0;
        });
    }
    // ri_e23 Vigor Contínuo: "Reduz 1 grau de Exaustão em combate e adiciona 2
    // Reações". O +2 estava escrito no banco e nunca chegava aqui — calcReacoesMax
    // não olhava os Hatsus. Vale enquanto o Hatsu estiver ATIVO, pela regra geral de
    // que todo efeito dura pela duração do Hatsu. Cópias somam.
    let hatsu = 0;
    const _ativosR = (char.hatsusAtivos) || {};
    Object.keys(_ativosR).forEach(function (k) {
        const h = (char.hatsus || [])[parseInt(k)];
        if (!h) return;
        hatsu += (h.efeitos || []).filter(function (id) { return id === 'ri_e23'; }).length * 2;
    });
    // RYU nos Exemplos 4-6 (só com Superior): a linha da tabela concede Reações Extras,
    // e elas estavam escritas no banco sem nunca chegarem ao total. Nos Exemplos 1-3 a
    // coluna não existe e calcRyuAtivo devolve 0, então nada muda para quem não tem
    // Superior.
    const _ryuR = window.calcRyuAtivo ? window.calcRyuAtivo(char) : null;
    const ryu = (_ryuR && _ryuR.temReacoes) ? _ryuR.reacoes : 0;

    return 7 + Math.floor((sab - 10) / 2) + analitica + incl + hatsu + ryu;
};

// ── Bônus de Nen em atributos e perícias ──────────────────────────────────────
// Antes cada efeito aplicava seu bônus no lugar onde era exibido, o que gerava
// incoerência: o GYO subia o valor do atributo (e a CA acompanhava), mas o
// "Aumento de Atributo" (ri_e1) só somava na Jogada de Ataque e na CD do Hatsu —
// perícias, CA, iniciativa e TRs ficavam de fora, contrariando o livro, que diz
// "aumenta VALOR de atributo em 2 (mod. +1)".
//
// Agora existe um ponto único. Tudo que mexe em atributo passa por aqui, e quem
// desenha a ficha só pergunta o resultado.
//
// Há duas naturezas de bônus, e misturá-las dá número errado:
//   • bônus de VALOR  — ri_e1: +2 no valor, o que dá +1 no modificador
//   • bônus de MODIFICADOR — GYO: "+3 temporário ao MODIFICADOR de FOR, DES ou CON"
// ── Pool de Graus de Potência do Talento (Talentoso +2 / Ultimate +5) ───────
// O pool é do PERSONAGEM e gasto ao longo da criação dos Hatsus, não de um Hatsu só.
// Cada Hatsu guarda a sua fatia em h.grausTalento, na mesma forma de primeiroHatsuGraus
// — é de propósito: aquele formato já é aplicado em 8 das 9 características, então o
// pool herda os caminhos que já funcionam em vez de abrir um terceiro mecanismo.
window.grausTalentoPool = function (char) {
    const tb = (char || {}).talentBonus || {};
    return Math.max(0, parseInt(tb.pool) || 0);
};
window.grausTalentoUsados = function (char) {
    return ((char || {}).hatsus || []).reduce(function (soma, h) {
        const gt = (h || {}).grausTalento || {};
        return soma + ['dano', 'alcance', 'area', 'duracao', 'acerto', 'cd', 'atributos', 'custo', 'alvos']
            .reduce(function (s, k) { return s + (parseInt(gt[k]) || 0); }, 0);
    }, 0);
};
window.grausTalentoLivres = function (char) {
    return Math.max(0, window.grausTalentoPool(char) - window.grausTalentoUsados(char));
};

// Graus de Potência investidos em ATRIBUTOS, por Hatsu. Cada grau vale +2 no VALOR do
// atributo — a mesma conta do efeito Aumento de Atributo — e portanto +1 no modificador,
// que por consequência sobe as perícias daquele atributo.
// Devolve lista porque as duas fontes podem apontar para atributos diferentes.
window.grausAtributoDoHatsu = function (h, idx) {
    const out = [];
    if (!h) return out;
    const ph = h.primeiroHatsuGraus || {};
    if (idx === 0 && (parseInt(ph.atributos) || 0) > 0 && ph._atributosAttr) {
        out.push({ attr: ph._atributosAttr, graus: parseInt(ph.atributos), fonte: '⭐ 1º Hatsu' });
    }
    const gt = h.grausTalento || {};
    if ((parseInt(gt.atributos) || 0) > 0 && gt._atributosAttr) {
        out.push({ attr: gt._atributosAttr, graus: parseInt(gt.atributos), fonte: '💠 Talento' });
    }
    return out;
};

window.calcAtributoEfetivo = function (char, attr) {
    const base = (((char || {}).attributes || {})[attr] || {}).value || 10;
    let bonusValor = 0, bonusMod = 0;
    const fontes = [];

    // GYO ativo na parte do corpo: +3 no MODIFICADOR (livro v2.0, "GYO = Focar").
    // O livro ressalta que esse aumento NÃO provoca efeitos de Atributos Evoluídos.
    const at = (char && char.principiosAtivos) || {};
    if (at.gyo && char.gyoAlvo === attr) {
        const b = window.calcAvancadoBonus ? window.calcAvancadoBonus(char, 'gyo') : { attrBonus: 3 };
        const v = b.attrBonus || 3;
        bonusMod += v;
        fontes.push({ nome: 'GYO', valor: '+' + v + ' no mod.' });
    }

    // Aumento de Atributo (ri_e1) dos Hatsus ATIVOS: +2 no valor por cópia.
    // Só conta com o Hatsu ligado — é efeito de Hatsu, não traço permanente.
    const ativos = (char && char.hatsusAtivos) || {};
    ((char && char.hatsus) || []).forEach(function (h, i) {
        if (!ativos[i]) return;
        const sc = h.specialChoices || {};
        const copias = (h.efeitos || []).filter(function (id) { return id === 'ri_e1'; }).length;
        let n = 0;
        for (let c = 0; c < copias; c++) {
            const escolhido = sc[c > 0 ? ('ri_e1_attr#' + c) : 'ri_e1_attr'];
            if (escolhido === attr) n++;
        }
        if (n > 0) {
            bonusValor += n * 2;
            fontes.push({ nome: 'Aumento de Atributo (' + (h.nome || ('Hatsu ' + (i + 1))) + ')', valor: '+' + (n * 2) });
        }

        // Graus de Potência em Atributos: +2 no valor por grau, igual ao Aumento de
        // Atributo acima. Antes desta revisão o modal coletava os graus E o atributo
        // escolhido, e nada no app lia nenhum dos dois — o benefício não existia.
        // Mesma regra de ativação do ri_e1: é Grau do Hatsu, vale com o Hatsu ligado.
        (window.grausAtributoDoHatsu ? window.grausAtributoDoHatsu(h, i) : []).forEach(function (g) {
            if (g.attr !== attr) return;
            bonusValor += g.graus * 2;
            fontes.push({ nome: g.fonte + ' — Atributos (' + (h.nome || ('Hatsu ' + (i + 1))) + ')',
                          valor: '+' + (g.graus * 2) });
        });

        // Potencial Liberado (ri_e30): Torso → CON, Troglodita → FOR, Cirurgião → DES.
        // Mesma regra de ativação: é efeito de Hatsu, vale enquanto o Hatsu estiver
        // ligado. O Paladar/Dicção (PRE) fica FORA daqui porque é condicional — sai
        // em `condicionais` de bonusPotencialLiberado e aparece como nota, não no
        // valor do atributo.
        if (window.bonusPotencialLiberado) {
            const pl = window.bonusPotencialLiberado(h);
            const vPl = (pl.attrBonus || {})[attr] || 0;
            if (vPl > 0) {
                bonusValor += vPl;
                fontes.push({ nome: 'Potencial Liberado (' + (h.nome || ('Hatsu ' + (i + 1))) + ')', valor: '+' + vPl });
            }
        }
    });

    const valor = base + bonusValor;
    return {
        base: base, valor: valor,
        mod: Math.floor((valor - 10) / 2) + bonusMod,
        bonusValor: bonusValor, bonusMod: bonusMod, fontes: fontes,
    };
};

// ── Deslocamento efetivo ─────────────────────────────────────────────────────
// char.vitals.desl guarda o deslocamento terrestre (9m por padrão) e até agora era
// exibido cru, sem nenhum caminho de bônus. O Potencial Liberado "Velocista"
// (ri_e30 → pl_perna_desl) soma +3m na 1ª escolha e +1,5m em cada recompra, e vale
// enquanto o Hatsu estiver ativo — mesma regra do Aumento de Atributo.
// Devolve as fontes junto, para a ficha poder mostrar de onde vem.
window.calcDeslocamentoEfetivo = function (char) {
    const base = ((char && char.vitals && char.vitals.desl) != null) ? char.vitals.desl : 9;
    const fontes = [];
    let bonus = 0;
    const ativos = (char && char.hatsusAtivos) || {};
    ((char && char.hatsus) || []).forEach(function (h, i) {
        if (!ativos[i]) return;
        if (!window.bonusPotencialLiberado) return;
        const pl = window.bonusPotencialLiberado(h);
        if (pl.deslocamento > 0) {
            bonus += pl.deslocamento;
            fontes.push({ nome: 'Potencial Liberado (' + (h.nome || ('Hatsu ' + (i + 1))) + ')', valor: '+' + String(pl.deslocamento).replace('.', ',') + 'm' });
        }
    });
    return { base: base, bonus: bonus, total: base + bonus, fontes: fontes };
};

// Bônus de Nen em perícias específicas.
// REN (livro v2.0, Domínio de REN): 2º nível dá +3 em Intimidação ou
// Arcanismo/Religião; 3º nível dá +6, uma vez por dia sem gastar aura.
// ZETSU: +3/+3/+6 em Furtividade conforme o nível investido.
window.NEN_PERICIA_BONUS = {
    ren:   { pericias: ['Intimidação', 'Arcanismo', 'Religião'], porNivel: { 2: 3, 3: 6 } },
    zetsu: { pericias: ['Furtividade'] },
};

window.calcBonusPericiaNen = function (char, skillName) {
    if (!char) return { total: 0, fontes: [] };
    const at = char.principiosAtivos || {};
    const dom = char.nenDominio || {};
    const fontes = [];

    // REN ativo: vale nas três perícias da regra, do 2º nível para cima.
    if (at.ren && (window.NEN_PERICIA_BONUS.ren.pericias || []).indexOf(skillName) >= 0) {
        const nv = parseInt(dom.ren) || 0;
        const v = window.NEN_PERICIA_BONUS.ren.porNivel[nv >= 3 ? 3 : nv] || 0;
        if (v > 0) fontes.push({ nome: 'REN', valor: v });
    }

    // ZETSU concede Furtividade ao COMPLETAR a carga, então o bônus vale enquanto
    // ele estiver ligado (a contagem em andamento ou a rodada recém-concluída).
    if (at.zetsu && skillName === 'Furtividade' && window.calcZetsuBonus) {
        const z = window.calcZetsuBonus(char);
        if (z.furtividade > 0) fontes.push({ nome: 'ZETSU', valor: z.furtividade });
    }

    return { total: fontes.reduce(function (s, f) { return s + f.valor; }, 0), fontes: fontes };
};

// Custo de aura de cada Técnica avançada, para a restrição Técnica Elementar
// (rg_p14) poder devolver metade. Mesmos valores da barra de Princípios na ficha.
// KEN varia com o aprimoramento comprado, por isso fica de fora daqui e é lido
// na hora por calcAvancadoBonus.
window.NEN_CUSTO_TECNICA = {
    en: 10, inp: 5, gyo: 10, shu: 10, ko: 30, ryu: 30,
};

// ── Bônus passivos das Inclinações Gerais ─────────────────────────────────────
// Três inclinações concediam números que nunca eram aplicados em lugar nenhum:
//   Sentidos Aguçados    — +2 em testes de sentido (Percepção, Investigação, Intuição)
//   Resistência a Venenos — +10 em testes de CON contra veneno (situacional)
//   Noção do Perigo      — +3 em Percepção Passiva e +3 Reações
// A de veneno é situacional: só vale quando o teste é contra veneno, então ela é
// exposta como aviso e não somada automaticamente em todo TR de CON.
window.INCLINACAO_PERICIA_BONUS = {
    'Sentidos Aguçados': { valor: 2, pericias: ['Percepção', 'Investigação', 'Intuição'] },
    'Noção do Perigo':   { valor: 3, pericias: ['Percepção'] },
};
window.INCLINACAO_REACOES = { 'Noção do Perigo': 3 };
window.INCLINACAO_SITUACIONAL = {
    'Resistência a Venenos': '+10 em testes de CON contra venenos não produzidos por aura',
};

// ── Porta de entrada das Inclinações de Combate (livro v2.0, cap. 4) ──────────
// Antes, qualquer personagem de nível 2 ou mais comprava Inclinações de Combate
// usando só Pontos de Inclinação. A regra atualizada diz que o treino marcial do
// Shingen-Ryu acompanha o treino de Nen: o personagem gasta DOIS recursos ao longo
// da evolução — P.N nos Princípios/Técnicas (que é o que abre o acesso) e Pontos
// de Inclinação nas inclinações em si. Sem Nen, e sem nenhum princípio ou técnica
// desbloqueado, não há acesso.
window.temPrincipioOuTecnica = function (char) {
    const d = (char || {}).nenDominio || {};
    if ((d.ten || 0) > 0 || (d.ren || 0) > 0 || (d.zetsu || 0) > 0) return true;
    return (window.NEN_AVANCADOS || []).some(function (k) { return !!d[k]; });
};

// ── Quem pode comprar o mesmo efeito mais de uma vez no MESMO nível ──────────
// A regra normal é uma compra por nível: é assim que a evolução do personagem acontece.
// Mas o mestre precisa montar NPC já pronto em nível alto — simular quem evoluiu do 1 ao
// 10 sem subir de nível dez vezes na mão. Antes só a flag isNPC da ficha liberava isso,
// então o mestre tinha de marcar a ficha como NPC primeiro, e numa ficha de jogador não
// havia saída nenhuma.
//
// A mesma regra aparece em quatro pontos de hatsu-creator.js (texto do card, botão de
// remover cópia, compra e descompra). Virou função para os quatro lerem a mesma coisa.
window.podeRepetirEfeitoNoNivel = function (char) {
    if ((char || {}).isNPC) return true;
    const s = window.state || {};
    return !!(s.isMestre || s.isAdmin);
};

// Etiqueta da inclinação → o que precisa estar desbloqueado na ficha.
// As etiquetas do livro são os princípios usados nos acréscimos "Com aura" da inclinação.
// A regra do Lucas: não dá para treinar a inclinação sem ter o princípio que ela mostra.
window.ETIQUETA_REQUISITO = {
    TEN:   { tipo: 'fund', chave: 'ten',   nome: 'TEN' },
    REN:   { tipo: 'fund', chave: 'ren',   nome: 'REN' },
    ZETSU: { tipo: 'fund', chave: 'zetsu', nome: 'ZETSU' },
    EN:    { tipo: 'adv',  chave: 'en',    nome: 'EN' },
    IN:    { tipo: 'adv',  chave: 'inp',   nome: 'IN' },
    GYO:   { tipo: 'adv',  chave: 'gyo',   nome: 'GYO' },
    SHU:   { tipo: 'adv',  chave: 'shu',   nome: 'SHU' },
    KEN:   { tipo: 'adv',  chave: 'ken',   nome: 'KEN' },
    KO:    { tipo: 'adv',  chave: 'ko',    nome: 'KO' },
    RYU:   { tipo: 'adv',  chave: 'ryu',   nome: 'RYU' },
    HATSU: { tipo: 'hatsu',                nome: 'um Hatsu criado' },
};

window.temEtiquetaDesbloqueada = function (char, etiqueta) {
    const def = window.ETIQUETA_REQUISITO[etiqueta];
    if (!def) return true;                       // etiqueta desconhecida não bloqueia nada
    const c = char || {};
    if (def.tipo === 'hatsu') return ((c.hatsus || []).length > 0);
    const d = c.nenDominio || {};
    if (def.tipo === 'fund') return (parseInt(d[def.chave]) || 0) > 0;
    return !!d[def.chave];
};

// Porta de UM NÍVEL de uma inclinação. Retorna { ok, motivo }.
// O requisito é do nível, não da inclinação: cada nível usa o princípio do seu próprio
// bloco "Com aura" (ver auraEtq em combat-inclinations-db.js). Defensiva Precisa pede TEN
// no Básico e SHU no Intermediário — quem só tem TEN leva o Básico e para ali, em vez de
// a inclinação inteira liberar ou travar junto.
// Nível sem princípio exigido (auraEtq null) é treino marcial puro e libera para qualquer
// personagem, inclusive sem Nen: é o caso de Arsenal Militar e das Maestrias.
// Lista com mais de um princípio: basta um ("REN/GYO" do livro).
// tier é 0-based (0 = Básico, 1 = Intermediário, 2 = Maestria).
window.podeComprarNivelInclinacao = function (char, inc, tier) {
    const c = char || {};
    if ((parseInt(c.level) || 1) < 2) return { ok: false, motivo: 'Disponível a partir do Nível 2.' };
    const porNivel = (inc && inc.auraEtq) || null;
    // Sem a tabela por nível, cai no comportamento antigo: a etiqueta da inclinação inteira.
    const etq = porNivel ? (porNivel[tier] || []) : ((inc && inc.etiquetas) || []);
    if (!etq || etq.length === 0) return { ok: true, motivo: '' };
    const tem = etq.some(function (e) { return window.temEtiquetaDesbloqueada(c, e); });
    if (tem) return { ok: true, motivo: '' };
    const nomes = etq.map(function (e) {
        const d = window.ETIQUETA_REQUISITO[e];
        return (d && d.nome) || e;
    });
    const nomeNivel = (window.CI_NIVEL_NOME || [])[tier] || ('Nível ' + (tier + 1));
    return {
        ok: false,
        motivo: nomeNivel + ' exige ' + (nomes.length > 1 ? nomes.join(' ou ') : nomes[0]) + ' desbloqueado.',
    };
};

// A inclinação está disponível se ALGUM nível dela está. Usada para o selo do card e para
// decidir se a seção toda tem o que oferecer.
window.podeComprarInclinacao = function (char, inc) {
    const tiers = ((inc && inc.tiers) || []).length || 3;
    for (let i = 0; i < tiers; i++) {
        const r = window.podeComprarNivelInclinacao(char, inc, i);
        if (r.ok) return { ok: true, motivo: '' };
    }
    return window.podeComprarNivelInclinacao(char, inc, 0);
};

// Porta GERAL da seção. Era aqui que vivia a exigência de Nen e de princípio, mas isso
// travava Arsenal Militar, que não depende de nenhum princípio e é treino marcial comum.
// A exigência de princípio desceu para cada inclinação (podeComprarInclinacao); aqui fica
// só o nível, mais o aviso de quando NENHUMA inclinação está liberada.
window.podeComprarInclinacoes = function (char) {
    const c = char || {};
    if ((parseInt(c.level) || 1) < 2) {
        return { ok: false, motivo: 'Disponível a partir do Nível 2.' };
    }
    const db = window.COMBAT_INCLINATIONS_DB || [];
    const alguma = db.some(function (inc) { return window.podeComprarInclinacao(c, inc).ok; });
    if (db.length && !alguma) {
        return { ok: false, motivo: 'Nenhuma inclinação liberada: desbloqueie um Princípio ou Técnica de Nen.' };
    }
    return { ok: true, motivo: '' };
};

// Lista plana das inclinações gerais do personagem, de todas as origens.
window.inclinacoesGeraisDoPersonagem = function (char) {
    const nome = i => String((i && i.nome) || i || '').split(':')[0].trim();
    return [].concat(
        ((char || {}).inclinations || {}).positive || [],
        ((char || {}).inclinations || {}).negative || [],
        (char || {}).generalIncByPoints || [],
        (char || {}).generalNegByPoints || []
    ).map(nome);
};

// Bônus de perícia vindo das Inclinações Gerais.
window.calcBonusPericiaInclinacao = function (char, skillName) {
    const fontes = [];
    window.inclinacoesGeraisDoPersonagem(char).forEach(function (n) {
        const def = window.INCLINACAO_PERICIA_BONUS[n];
        if (def && def.pericias.indexOf(skillName) >= 0) fontes.push({ nome: n, valor: def.valor });
    });
    return { total: fontes.reduce(function (s, f) { return s + f.valor; }, 0), fontes: fontes };
};

/* ════════════════════════════════════════════════════════════════════════════
   CA, armadura e durabilidade — movidas de js/views/sheet.js, sem mudar uma conta.
   Motivo da mudança de casa: a Mesa Online carrega só config.js, nen-affinity.js,
   hatsu-db.js e bestiary-data.js. Enquanto estas funções moravam no sheet.js, a
   mesa não tinha como saber a CA de um PJ e se contentava com um 10 + CON que
   ignora armadura de propósito. Aqui elas ficam ao alcance das duas telas.
   Tudo o que elas chamam por fora (calcAtributoEfetivo, multiplicadorKen,
   calcAvancadoBonus, calcRyuAtivo, calcShuAtivo, calcBonusCAInstancia,
   calcBonusCAInclinacao, ITEM_DB) já é carregado pela mesa — a única exceção era
   o getMod, que vive em js/core/supabase.js e a mesa não carrega.
   ════════════════════════════════════════════════════════════════════════════ */
// Gêmeo local do getMod do supabase.js, com a MESMA semântica, inclusive o
// `val ? … : 0` — com 0 ou undefined devolve 0, e não −5. Mudar isso mudaria CA.
// O nome é outro de propósito: declarar `getMod` aqui colidiria com a declaração
// do supabase.js e derrubaria a ficha inteira com erro de sintaxe.
const _modCA = val => val ? Math.floor((val - 10) / 2) : 0;

// ── Item customizado ─────────────────────────────────────────────────────────
// Os campos moram PLANOS no próprio item do inventário, e não num objeto aninhado,
// seguindo o precedente que já existia: calcCAAtual lê item.ca direto do inventário
// ("peça com CA digitada à mão e fora do ITEM_DB"). O item ganha custom:true, que é
// o que distingue "digitei este item" de "comprei este nome na loja".
// Os 11 tipos de dano são os que o ITEM_DB já usa nos seus 135 itens — lista fechada
// porque a regra de meio dano na CA exata precisa reconhecer 'Perfuração'.
// Os dez tipos do livro (seção "Tipos de Dano"), mais os avulsos que o app já tinha.
// "Explosivo" virou "Explosão", que é como o livro escreve.
// Veneno, Psíquico, Necrótico e Aura entraram: faltavam, e três deles carregam regra
// forte — Necrótico sai do PV total, Veneno aplica Envenenado, e contra Aura a RD de
// equipamento comum não vale (é o tipo padrão do dano de Emissão).
// Químico/Fogo/Elétrico/Eletromagnético seguem soltos: no livro são a família
// "Elemental: X", e unificá-los é decisão de regra ainda em aberto.
window.TIPOS_DANO_ITEM = ['Corte', 'Impacto', 'Perfuração', 'Balístico', 'Explosão',
                          'Elemental: Ácido', 'Elemental: Água', 'Elemental: Ar',
                          'Elemental: Eletricidade', 'Elemental: Fogo', 'Elemental: Gelo',
                          'Elemental: Terra',
                          'Veneno', 'Psíquico', 'Necrótico', 'Aura',
                          'Químico', 'Fogo', 'Elétrico', 'Eletromagnético',
                          'Sensorial', 'Sem dano'];
// O livro descreve cada arma por QUATRO informações (seção "Propriedades das armas e
// equipamentos"): o dano e seu tipo (o que fere), o crítico (margem/multiplicador), as
// PROPRIEDADES (como a arma é usada) e os EFEITOS DE GOLPE (o que o golpe faz além do
// dano). As duas últimas são listas fechadas e diferentes — por isso são duas constantes
// aqui, e não um saco só. 'Finta' estava entre as propriedades e é Efeito de Golpe.
// Das propriedades, só 'Arremesso' move conta hoje (ryuAlcancaArma decide se o RYU
// alcança com arma arremessada, testando por PREFIXO). As outras entram com a grafia
// exata do livro, para a etiqueta sair igual à da loja e para já casarem quando
// passarem a mover conta.
// 'Distância' fica de fora: no livro ela não é etiqueta própria, é o que aparece entre
// parênteses depois de Arremesso ou Munição.
window.PROPRIEDADES_ITEM = ['Acuidade', 'Alcance', 'Arremesso (6m/18m)', 'Ataque Múltiplo',
                            'Bloqueio', 'Duas Mãos', 'Leve', 'Munição', 'Pesada',
                            'Recarregar', 'Retorno', 'Versátil'];
// Efeitos de Golpe do livro. 'Finta' e 'Oculto' são a MESMA regra: Finta para arma à
// vista, Oculto para arma escondida — por isso os dois estão aqui.
window.EFEITOS_GOLPE_ITEM = ['Agarrar/Prender', 'Arma de Cerco', 'Derrubar', 'Desarmar',
                             'Estocada', 'Finta', 'Oculto', 'Penetrante', 'Repulsão'];
// O que cada tipo de dano FAZ, em uma linha, direto da tabela "Tipos de Dano" do
// livro. Mora aqui, e não no dicionario-db.js, porque aquele arquivo é gerado e
// indexado por id de efeito — um tipo de dano não tem id. O modal do item mostra a
// linha do tipo escolhido: é a diferença entre o jogador saber e não saber que
// Necrótico não se cura em combate.
window.DICIONARIO_TIPOS_DANO = {
    'Corte': '20 ou mais de Corte no mesmo turno podem causar Sangramento. Reduzido pela RD do TEN.',
    'Impacto': 'Inclui o Esmagamento. Reduzido pela RD do TEN; dano de queda também pela RD do KEN.',
    'Perfuração': 'Aplica sempre o Efeito de Golpe Penetrante: no empate com a CA, causa o dano completo e não metade. Reduzido pela RD do TEN.',
    'Balístico': 'Combina perfuração e impacto. RD e resistências contra Perfuração ou Impacto NÃO valem contra ele; só as específicas contra Balístico. Reduzido pela RD do TEN e do KEN.',
    'Explosão': 'Normalmente em área. Reduz 2 da durabilidade das proteções. Reduzido pela RD do TEN e do KEN.',
    'Veneno': 'Normalmente pede TR de CON e aplica Envenenado. Objetos são imunes.',
    'Psíquico': 'Objetos são imunes.',
    'Necrótico': 'O dano sai do PV total e NÃO pode ser recuperado em combate — só com descanso e exorcismo.',
    'Aura': 'Aura pura, sem meio físico. RD e resistências de equipamento comum não valem: só defesas de Nen (TEN, KEN, RYU e Hatsus). É o tipo padrão do dano de Emissão.',
    'Sensorial': 'Não fere: marca o item que age sobre os sentidos.',
    'Sem dano': 'O item não causa dano — serve pelo efeito, pela condição ou pelo TR que provoca.',
};
// A família Elemental compartilha a mesma regra, muda só o elemento.
['Ácido', 'Água', 'Ar', 'Eletricidade', 'Fogo', 'Gelo', 'Terra'].forEach(function (el) {
    window.DICIONARIO_TIPOS_DANO['Elemental: ' + el] =
        'Elemental de ' + el + '. A resistência, a vulnerabilidade ou o benefício vêm da descrição do efeito.';
});
// Os quatro soltos que o app tem e o livro não: ficam, com o aviso de que o
// equivalente do livro é a família Elemental. Unificá-los é decisão de regra.
[['Químico', 'Ácido'], ['Fogo', 'Fogo'], ['Elétrico', 'Eletricidade'],
 ['Eletromagnético', 'Eletricidade']].forEach(function (par) {
    window.DICIONARIO_TIPOS_DANO[par[0]] =
        'Tipo próprio do app. No livro o equivalente é Elemental: ' + par[1] + '.';
});
window.verbeteTipoDano = function (t) { return (window.DICIONARIO_TIPOS_DANO || {})[t] || ''; };

// Terceira lista do livro, na seção "Área e Disparo": propriedades de armas
// científicas e explosivas. O ITEM_DB já usava Cobertura, Detonador e Dispersão sem
// que o modal soubesse oferecê-las. "Rajada" entra aqui e importa duas vezes: além do
// cone, é ela que reduz 2 da durabilidade da proteção, junto com dano de Explosão.
window.AREA_DISPARO_ITEM = ['Acionamento Duplo', 'Cobertura', 'Detonador', 'Dispersão',
                            'Persistência', 'Rajada', 'TR Múltiplo'];
// As três listas juntas: é o que o modal do item próprio trata como etiqueta "fixa"
// (botão marcável) em vez de jogar no campo de texto livre.
window.etiquetasFixasItem = function () {
    return (window.PROPRIEDADES_ITEM || [])
        .concat(window.EFEITOS_GOLPE_ITEM || [])
        .concat(window.AREA_DISPARO_ITEM || []);
};

// Escape de texto digitado pelo jogador. Mora aqui porque o sheet.js não tem um
// escapeHtml próprio, e o nome/detalhe do item customizado vai para dentro de HTML.
window.escItem = function (v) {
    return String(v == null ? '' : v)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
};

// Dados de um item do inventário. O customizado responde por si; o de loja continua
// resolvido pelo nome no ITEM_DB. Devolve sempre a MESMA forma de um item do ITEM_DB,
// para quem consome não precisar saber de qual dos dois veio.
window.dadosDoItem = function (item) {
    if (!item) return null;
    if (!item.custom) return (typeof findItemData === 'function') ? findItemData(item.name) : null;
    return {
        nome: item.name,
        dano: item.dano || '',
        tipo_dano: item.tipo_dano || '',
        peso: parseFloat(item.peso) || 0,
        custo: parseInt(item.custo) || 0,
        tags: Array.isArray(item.tags) ? item.tags : [],
        detalhe: item.detalhe || '',
        ca: item.ca || '',
        custom: true,
    };
};

// Quando só o NOME está em mão (as três telas do RYU e o SHU), procura o customizado
// no inventário antes de cair no ITEM_DB. Sem char, degrada para o ITEM_DB sozinho.
window.dadosDoItemPorNome = function (char, nome) {
    const achado = ((char && char.inventory) || []).find(function (i) {
        return i && i.custom && i.name === nome;
    });
    if (achado) return window.dadosDoItem(achado);
    return (typeof findItemData === 'function') ? findItemData(nome) : null;
};

function findItemData(itemName) {
    const cleanName = itemName.toLowerCase();
    for (const cat in ITEM_DB.armas) { const found = ITEM_DB.armas[cat].find(i => i.nome.toLowerCase() === cleanName || cleanName.includes(i.nome.toLowerCase())); if(found) return { ...found, category: 'Armas', sub: cat }; }
    for (const cat in ITEM_DB.armaduras) { const found = ITEM_DB.armaduras[cat].find(i => i.nome.toLowerCase() === cleanName || cleanName.includes(i.nome.toLowerCase())); if(found) return { ...found, category: 'Armaduras', sub: cat }; }
    const foundMun = ITEM_DB.municoes.find(i => i.nome.toLowerCase() === cleanName); if(foundMun) return { ...foundMun, category: 'Munições' };
    const foundMed = ITEM_DB.itens_medicos.find(i => i.nome.toLowerCase() === cleanName); if(foundMed) return { ...foundMed, category: 'Médicos' };
    const foundKit = ITEM_DB.kits.find(i => i.nome.toLowerCase() === cleanName); if(foundKit) return { ...foundKit, category: 'Kits' };
    for (const cat in ITEM_DB.equipamentos_gerais) { const found = ITEM_DB.equipamentos_gerais[cat].find(i => i.nome.toLowerCase() === cleanName); if(found) return { ...found, category: 'Gerais', sub: cat }; }
    return null;
}
// ── CA calculada na hora, nunca gravada ──────────────────────────────────────
// Antes a CA era gravada em char.vitals.ca na criação (10 + mod CON) e nunca mais
// recalculada: se o CON subisse, a CA continuava a mesma. Agora é sempre conta.
// Sem armadura: 10 + mod CON. Com armadura: vale a MAIOR das duas.
// CA de objeto de Hatsu não entra aqui — ela tem lugar próprio na ficha do Hatsu.
// A CA sem armadura usa o modificador EFETIVO de CON, que já inclui GYO (+3 no
// modificador, conforme o livro) e Aumento de Atributo dos Hatsus ativos (+2 no
// valor). Antes o GYO era somado ao valor, o que dava só +1 de modificador.
function calcCASemArmadura(char) {
    const ef = window.calcAtributoEfetivo ? window.calcAtributoEfetivo(char, 'CON') : null;
    return 10 + (ef ? ef.mod : _modCA(((char.attributes || {}).CON || {}).value || 10));
}
// O campo ca do ITEM_DB é texto: "16", "12 + DES", "14 + DES (max. 3)" para armaduras
// e "+1", "+3", "+5" para escudos. Escudo é BÔNUS: soma por cima, com armadura ou sem.
function _parseCAItem(txt) {
    const s = String(txt || '').trim();
    if (!s) return null;
    if (s[0] === '+') {
        const b = parseInt(s.slice(1));
        return isNaN(b) ? null : { tipo: 'escudo', bonus: b };
    }
    const base = parseInt(s);
    if (isNaN(base)) return null;
    const usaDes = /DES/i.test(s);
    const mx = s.match(/max\.?\s*(\d+)/i);
    return { tipo: 'armadura', base: base, usaDes: usaDes, teto: mx ? parseInt(mx[1]) : null };
}
// Melhor armadura vestida (uma só) + soma de TODOS os escudos do inventário.
function calcCAArmadura(char) {
    const modDes = _modCA(((char.attributes || {}).DES || {}).value || 10);
    // Maestrias de armadura, que até aqui não chegavam à CA. As duas mexem na CA
    // DA PEÇA, então entram ANTES da escolha da "melhor armadura": aplicadas depois,
    // uma média com o teto de DES ampliado poderia perder a comparação para uma
    // pesada sem o +2 e o jogador veria a CA errada.
    // O tipo da peça vem do findItemData, que devolve sub = 'leves'|'medias'|'pesadas'.
    // Peça com CA digitada à mão e fora do ITEM_DB não tem sub: as maestrias não
    // se aplicam, porque não há como saber o tipo.
    const _ci = (char && char.combatInclinations) || {};
    const _mMedia  = (parseInt(_ci.maestria_armadura_media) || 0) >= 2;   // tier 2
    const _mPesada = (parseInt(_ci.maestria_armadura_pesada) || 0) >= 1;  // tier 1
    let melhorArmadura = 0, bonusEscudo = 0;
    (char.inventory || []).forEach(function (item) {
        const data = window.dadosDoItem ? window.dadosDoItem(item)
                   : ((typeof findItemData === 'function') ? findItemData(item && item.name) : null);
        const info = _parseCAItem((item && item.ca) || (data && data.ca));
        if (!info) return;
        if (info.tipo === 'escudo') { bonusEscudo += info.bonus; return; }
        const sub = (data && data.sub) || '';
        let total = info.base;
        let teto = info.teto;
        // "Some até 4 de DES na CA, em vez do máximo 3." O livro assume que média
        // tem teto 3; o ITEM_DB também tem médias de teto 2. Subimos 1, com 4 de
        // limite: dá exatamente o 4 do livro no caso dele e nunca mais de +1.
        if (_mMedia && sub === 'medias' && teto != null) teto = Math.min(4, teto + 1);
        if (info.usaDes) total += (teto != null) ? Math.min(modDes, teto) : modDes;
        if (_mPesada && sub === 'pesadas') total += 2;   // "+2 na CA da armadura"
        if (total > melhorArmadura) melhorArmadura = total;
    });
    return { armadura: melhorArmadura, escudo: bonusEscudo };
}
// ── Princípios ativos que mexem na CA ───────────────────────────────────────
// KEN multiplica a CA, KO reduz 80%, RYU soma a linha da tabela do turno e SHU
// soma o 1d4 rolado na ativação. (O comentário antigo descrevia duas médias que
// não existem mais: nem o RYU é fixo em 3, nem o SHU usa a média 2 do 1d4.)
// O GYO concentrado em CON entra pela porta normal, no 10 + modificador.
function calcCAPrincipios(char, caBase) {
    const at = (char && char.principiosAtivos) || {};
    const fontes = [];
    let ca = caBase;
    if (at.ken) {
        // 1 pacote dobra, 2 triplicam, 3 quadruplicam — "gastar o dobro de aura e
        // Reações para triplicar a CA original no lugar de dobrar".
        const _mk = window.multiplicadorKen ? window.multiplicadorKen(char) : 2;
        ca = ca * _mk; fontes.push('KEN (×' + _mk + ')');
    }
    if (at.ko) {
        const koB = window.calcAvancadoBonus ? window.calcAvancadoBonus(char, 'ko') : { caBonus: 0 };
        ca = Math.round(ca * 0.2) + (koB.caBonus || 0);
        fontes.push('KO (−80%' + ((koB.caBonus || 0) > 0 ? ', +' + koB.caBonus : '') + ')');
    }
    if (at.ryu) {
        // Era +3 fixo, o valor dos 3 turnos iniciais, para sempre. Agora vem da
        // linha vigente: nos turnos 4-6 ela vale 3, 4 ou 5 conforme a ordem da
        // tabela que o jogador escolheu.
        const _r = window.calcRyuAtivo ? window.calcRyuAtivo(char) : null;
        const v = _r ? _r.ca : 3;
        ca += v;
        fontes.push('RYU (+' + v + (_r ? ', ' + _r.tabela + ' turno ' + _r.turno : '') + ')');
    }
    if (at.shu) {
        // Antes era fixo em 2, a média do 1d4. O livro manda somar o RESULTADO do
        // 1d4, que agora é rolado na ativação (char.shuCaRolado), mais +1 por cada
        // 5% do item 1 do menu. No SHU Superior esse +1 vem junto com o degrau
        // de escada do Dano, sem precisar escolher entre os dois.
        const _s = window.calcShuAtivo ? window.calcShuAtivo(char) : { caBonus: 0, caRolado: 0, caPasso: 0 };
        ca += _s.caBonus;
        fontes.push('SHU (1d4 rolou ' + _s.caRolado
            + (_s.caPasso > 0 ? ' +' + _s.caPasso : '') + ')');
    }
    return { ca: Math.max(0, ca), fontes: fontes };
}

function calcCAAtual(char) {
    if (!char) return 10;
    const arm = calcCAArmadura(char);
    // ── Armadura quebrada não protege mais ──────────────────────────────────
    // A durabilidade é o número de golpes que a armadura aguenta, e esse número
    // É a CA que ela concede: uma armadura de CA 13 aguenta 13 golpes. Zerada,
    // o personagem cai para a CA natural. Antes a durabilidade era só um
    // contador na tela — dava para zerar e a CA não mudava um ponto.
    // Sem recursão: getDurabilidade chama calcCAArmadura, nunca calcCAAtual.
    const _dur = getDurabilidade(char);
    const _caArmadura = _dur.quebrada ? 0 : arm.armadura;
    // A maior entre "sem armadura" e a armadura vestida, e o escudo soma dos dois
    // jeitos — escudo é item à parte e não tem durabilidade.
    const base = Math.max(calcCASemArmadura(char), _caArmadura) + arm.escudo;
    // Instância Combatente Rápido nível 2, quando o jogador escolheu CA.
    // Primeiro bônus de CA vindo de Instância/Inclinação a entrar no cálculo —
    // antes nada disso chegava aqui (ver a lacuna de CA no backlog).
    const _bci = window.calcBonusCAInstancia ? window.calcBonusCAInstancia(char).total : 0;
    // Inclinações: só o que é permanente. O condicional fica no painel da Ficha.
    const _bcl = window.calcBonusCAInclinacao ? window.calcBonusCAInclinacao(char).total : 0;
    return calcCAPrincipios(char, base + _bci + _bcl).ca;
}
// ── Durabilidade de Equipamentos de Proteção ─────────────────────────────────
// Regra: a durabilidade de uma armadura é igual à CA que ela concede — Colete de
// Resposta Rápida (CA 15) aguenta 15 golpes, Colete Fino de Kevlar (CA 12+DES) é
// destruído em 12. Reduz 1 por golpe recebido sem TEN, KEN ou RYU; golpes de rajada
// ou explosivos reduzem 2. Escudos NÃO entram: só quebram por balístico, explosivo,
// arma de cerco ou golpe mirado com aura.
// Por decisão de mesa, a redução é MANUAL: clicar no ícone tira 1. Nada automático,
// porque o app não acompanha a rodada e clicar no PV não significa golpe recebido.
function calcDurabilidadeMax(char) {
    const arm = calcCAArmadura(char);
    return arm.armadura > 0 ? arm.armadura : 0;
}
function getDurabilidade(char) {
    const max = calcDurabilidadeMax(char);
    if (max <= 0) return { max: 0, atual: 0, quebrada: false, temArmadura: false };
    const atual = (char.armorDurability != null) ? char.armorDurability : max;
    return { max: max, atual: Math.max(0, Math.min(atual, max)), quebrada: atual <= 0, temArmadura: true };
}

// Exportações: a ficha já usava window.calcCAAtual; as outras passam a estar
// disponíveis para a mesa pelo mesmo caminho.
window.findItemData = findItemData;
window.calcCASemArmadura = calcCASemArmadura;
window.calcCAArmadura = calcCAArmadura;
window.calcCAPrincipios = calcCAPrincipios;
window.calcCAAtual = calcCAAtual;
window.calcDurabilidadeMax = calcDurabilidadeMax;
window.getDurabilidade = getDurabilidade;
