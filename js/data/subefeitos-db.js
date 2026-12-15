// GERADO AUTOMATICAMENTE a partir do Livro 3.0 — não edite à mão.
// Os sub-efeitos de Especialização que o app guardava apenas como prosa dentro do
// `desc` do efeito pai. Aqui cada um é um registro com nome, nível e texto, para a
// escolha do jogador poder ser gravada, exibida e cobrada pelo nível.
// Refazer com: python3 -I extrator/gera_subefeitos.py extrator/tabelas.json ./a
window.SUBEFEITOS_DB = {
  re_e3: { pai:'Mente Aberta', opcoes:[
    { grupo:'Memórias', nome:'Acesso Liberado', nivel:1, req:'Nível 1 (Restrição de Toque ou Contato Visual)', desc:'Você consegue ler as memórias superficiais (últimos 30min) de um alvo. Ou informações específicas ao fazer perguntas diretamente relacionadas.' },
    { grupo:'Memórias', nome:'Acesso Profundo', nivel:4, req:'Nível 4', desc:'Você pode ler memórias mais profundas (até as últimas 24 horas) e emoções subjacentes.' },
    { grupo:'Memórias', nome:'Tribo de 3 Olhos', nivel:8, req:'Nível 8', desc:'Você pode ler as memórias de um alvo mesmo sem contato físico direto, apenas focando sua aura a até 3 metros e mantendo concentração. Pode implantar uma pequena sugestão ou sentimento (não um comando complexo) na mente do alvo.' },
    { grupo:'Memórias', nome:'Grande Roteirista', nivel:12, req:'Nível 12', desc:'Com acesso quase irrestrito às memórias do alvo como um "arquivo" mental. Não é necessária restrição física ou mental ativa. Você pode projetar sua consciência brevemente em uma memória como observador (max. 30 segundos). Além disso, pode criar uma falsa memória simples ou alterar um detalhe menor de uma memória existente (limitado a um evento por alvo)' }
  ] },
  re_e17: { pai:'Oráculo', opcoes:[
    { grupo:'Previsões e Clarividência', nome:'Vidente (Sharingan)', nivel:1, req:'Hatsu com duração não Instantânea', desc:'Você consegue prever por milissegundos as ações dos oponentes, tendo mais tempo para organizar suas ações e reações. Adicione +3 em todas as rolagens pela duração do Hatsu' },
    { grupo:'Previsões e Clarividência', nome:'Profeta', nivel:4, req:'Nível 4', desc:'Preveja (APENAS PARA O MESTRE) em um papel/chat privado a próxima ação de um alvo. Ações de Ataque devem ser mais detalhadas. Errar uma das previsões já inutiliza o efeito no turno. Com sucesso, você prova seu controle sobre a linha do tempo e pode "profetizar" as próximas ações do alvo o obrigando a seguir aquela linha de ação pela duração.' },
    { grupo:'Previsões e Clarividência', nome:'Cego de Tebas', nivel:6, req:'Nível 6', desc:'1x por dia o Mestre concede uma informação relevante para o personagem em relação a um aliado, alvo, missão ou objeto. Essa informação precisa ser relevante, mas não necessariamente benéfica. Se trata de uma clarividência "avulsa". O mínimo de informações que o mestre pode dar é 1 e o máximo = metade do nível do personagem.' },
    { grupo:'Previsões e Clarividência', nome:'Joia do Tempo', nivel:8, req:'Nível 8', desc:'Fora de combate, ao se concentrar por uma rodada, você pode ver centenas de possibilidades para superar um desafio (Teste de Perícia ou TR). Role com Vantagem+5' },
    { grupo:'Previsões e Clarividência', nome:'Olho de Agamoto', nivel:10, req:'Nível 10', desc:'Você abre totalmente a percepção temporal e vê múltiplas linhas do tempo ao mesmo tempo. Pela duração, você pode usar Reações contra qualquer ação (principal, movimento ou ação bônus) de alvos engajados contra você sem limite de vezes enquanto possuir reações disponíveis, mas sofre 1 nível de exaustão ao utilizar 3 ou mais dentro de uma rodada.' }
  ] },
  re_e16: { pai:'Controle do Tempo', opcoes:[
    { grupo:'Fluxo Temporal', nome:'Visões da Raven', nivel:1, req:'Controle do Tempo Hatsu com duração Instantânea', desc:'Você consegue voltar para o fim de seu último turno. Os eventos (Ex: Golpes/Hatsus ou Efeitos) até seu presente turno continuam os mesmos, mas ao recebê-los, há uma nova chance de superá-los reagindo e refazendo testes.' },
    { grupo:'Fluxo Temporal', nome:'Cronos', nivel:4, req:'Nível 4 Visões da Raven', desc:'O benefício pode ser expandido a um alvo escolhido com toque ou na área do EN' },
    { grupo:'Fluxo Temporal', nome:'Senhor do Tempo', nivel:6, req:'Nível 6', desc:'Você pode "rebobinar" um evento (Ex: Golpes/Hatsus ou Efeitos) que ocorreria com falha ou sucesso na presente rodada e adicionar ou subtrair 2d6 em seu resultado. Isso requer que você seja o único ou principal agente ou receptor da ação.' },
    { grupo:'Fluxo Temporal', nome:'Kairós', nivel:8, req:'Nível 8 2 Restrições Pesadas', desc:'Você volta o tempo e aplica pequenos ajustes na trama temporal pendendo a realidade a seu favor. Retorne ao Início do seu último turno. Todas as ações e efeitos de aliados possuem vantagem e inimigos possuem desvantagem. Quantidade de usos = proficiência por dia (máx.)' },
    { grupo:'Fluxo Temporal', nome:'De volta pro Futuro', nivel:10, req:'Nível 10', desc:'Remove um alvo do combate ou cena por 3 rodadas (combate) ou 1 min (cena).' },
    { grupo:'Fluxo Temporal', nome:'Tic Tac', nivel:12, req:'Nível 12 Adicione 1 rodada por restrição pesada adicionada.', desc:'Pausa no tempo por 1 rodada (recebendo um novo turno) não podendo interagir ou afetar pessoas, mas sim tudo ao redor. Mecanicamente, considere como se todos ao redor estivessem Atordoados.' },
    { grupo:'Tempo de Vida Longo', nome:'Envelhecimento ou Rejuvenescimento', nivel:1, req:'Controle do Tempo TR', desc:'Role 1d10. O resultado x2 é a quantidade em anos que um alvo altera seu tempo de vida pela duração do Hatsu. Observe a tabela de resultado de envelhecimento' },
    { grupo:'Tempo de Vida Longo', nome:'Deteriorar', nivel:1, req:'Envelhecimento TR', desc:'Ao falhar em um TR o alvo tem envelhecida determinada característica física, cognitiva ou sensorial' },
    { grupo:'Tempo de Vida Curto', nome:'Pequena distração', nivel:1, req:'Controle do Tempo TR', desc:'Role 1d10. O resultado é a quantidade em rodadas (x6 segundos) que se passam para o alvo afetado de maneira instantânea ou ao fim da duração. Escolher esse efeito outra vez garante +1 no resultado mínimo' },
    { grupo:'Tempo de Vida Curto', nome:'Sala de espera', nivel:4, req:'Controle do Tempo TR Nível 4', desc:'Role 1d10. O resultado é a quantidade em minutos (x10 rodadas) que se passam para o alvo afetado de maneira instantânea ou ao fim da duração. Escolher esse efeito outra vez garante +1 no resultado mínimo.' },
    { grupo:'Tempo de Vida Curto', nome:'Repartição Pública', nivel:10, req:'Controle do Tempo TR Nível 10', desc:'Role 1d10. O resultado é a quantidade em horas (x60 min) que se passam para o alvo afetado de maneira instantânea ou ao fim da duração. Escolher esse efeito outra vez garante +1 no resultado mínimo.' }
  ] },
};

// O sub-efeito escolhido, ou null. A escolha mora em specialChoices[<id do pai> + '_sub'],
// pelo NOME do livro — do mesmo jeito que a progressão elemental se endereça pelo nome.
window.subefeitoEscolhido = function (itemId, specialChoices) {
    const t = (window.SUBEFEITOS_DB || {})[itemId]; if (!t) return null;
    const nome = (specialChoices || {})[itemId + '_sub'];
    if (!nome) return null;
    return t.opcoes.find(function (o) { return o.nome === nome; }) || null;
};
