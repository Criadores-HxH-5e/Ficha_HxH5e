window.HATSU_DB = {

  // ── RESTRIÇÕES GERAIS ────────────────────────────────── (rev. Manual 2.0 — atualização de graus/pesos)
  restricoes_gerais: {
    leves: [
      { id:'rg_l1',  nome:"Cálculo Pensado Básico 1",  desc:"Gasta +10% de aura na ativação",                                              bnf:"+1(-1) em Jogadas de Acerto ou +1 Grau/Passo de Dano/Cura", lore:"A restrição provoca um gasto de aura maior do que o padrão em cada ativação." },
      { id:'rg_l2',  nome:"Cálculo Pensado Básico 2",  desc:"Reduz 2 Grau/Passos de dano",                                                 bnf:"Reduz em 5% o custo de aura do Hatsu", lore:"A restrição limita o impacto de dano/cura do Hatsu em troca de custar menos aura. Por consequência só é aplicável em Hatsus que causem dano ou curem." },
      { id:'rg_l3',  nome:"Cálculo Pensado Básico 3",  desc:"-1 Grau de Potência",                                                         bnf:"+1(-1) em Teste de Concentração", lore:"A restrição reduz qualquer característica (uma) do Hatsu em um grau de potência demonstrando o foco do usuário no que deseja como benefício." },
      { id:'rg_l17', nome:"Condição Levemente Hostil", desc:"Só pode ativar o Hatsu ou manter caso alguém inicie um conflito direto ou indireto com o alvo (contra aliados)", bnf:"+1 em Acerto/Dano Contra o Alvo ou -1 em Acerto/Dano do Alvo", lore:"A restrição limita o usuário a tomar uma atitude mais defensiva ou reativa em suas interações. Não iniciando qualquer conflito e limitando o uso a ativações apenas a outros iniciarem os conflitos." },
      { id:'rg_l4',  nome:"Conhecimento do Alvo",      desc:"Saber nome ou histórico (contado pelo alvo) ou ter interação prévia com o alvo (mínimo 1 min.)", bnf:"+1(-1) na CD do TR", lore:"A restrição obriga o usuário a ter uma interação mínima e significante com o alvo. Não apenas vendo ou ouvindo. Interessante para personagens construídos com foco em infiltração, espionagem, disfarce e comunicação." },
      { id:'rg_l5',  nome:"Calibragem",                desc:"Impõe um Teste ou TR próprio para ativar o Hatsu",                            bnf:"+1(-1) em Testes e TRs Realizados", lore:"A restrição obriga o personagem a provar suas próprias capacidades, sejam físicas ou mentais, ao superar um desafio/teste próprio antes de ativar o Hatsu. O valor mínimo do teste sempre será o cálculo padrão de TR, mas é possível combinar com restrições variadas e impor faixas de fracasso ou sucesso para alcançar outros benefícios." },
      { id:'rg_l6',  nome:"Dano Antes de Usar",        desc:"Deve sofrer 15% de dano em Vida ou Sanidade para ativar",                     bnf:"+1(-1) em Testes de Concentração (TR de CON)", lore:"A restrição limita o usuário a ativar o Hatsu apenas após sofrer algum tipo de dano. Revelando um personagem mais confiante de suas capacidades de resistência física e talvez ganhando tempo enquanto analisa seu alvo." },
      { id:'rg_l7',  nome:'"Diálogo"',                 desc:"A ativação e a duração do Hatsu dependem de uma Arma Específica em posse constante", bnf:"+1 Grau/Passo de Dano com esta arma no Hatsu", lore:"A restrição obriga o personagem a possuir uma arma específica para ativar e manter o Hatsu, ocasionando em um risco constante contra ação de desarmar ou até ataques mirados contra o objeto." },
      { id:'rg_l8',  nome:"Efeitos Negativos Pré-Ativação 1",desc:"Receber condições leves/fracas",                                             bnf:"Após ter falhado no TR, a condição funciona por 1 rodada sem o alvo realizar testes para se libertar ao fim de seu turno", lore:"A restrição limita o usuário a ativar o Hatsu apenas após sofrer algum tipo de condição leve/fraca. Revelando um personagem mais confiante de lutar em desvantagem ou que se expõe sem muito medo logo no início de seus conflitos." },
      { id:'rg_l9',  nome:"Efeitos Negativos Exaustão 1",   desc:"Receber 1 nível de exaustão após, durante ou antes da ativação",              bnf:"+1(-1) Grau/Passo no Alcance ou +1(-1) Grau/Passo na Área", lore:"A restrição obriga o personagem a sofrer a exaustão, mas permite que o usuário escolha essa limitação como algo prévio ou como consequência de seus esforços durante ou após o Hatsu." },
      { id:'rg_m9',  nome:"Golpe/Toque",               desc:"O Hatsu depende de acertar/receber um golpe físico (ou toque hostil/indesejado) de seu alvo para ativar", bnf:"+1(-1) na CD do TR", lore:'A restrição limita o usuário a ativar o Hatsu apenas após ter atingido ou tocado de forma hostil/indesejada um alvo. O próprio toque pode funcionar como um ataque, mas não "carrega" o poder do Hatsu ainda — o Hatsu é ativado depois que esse golpe/toque funcionar. A maioria dos manipuladores coercitivos age com essa restrição ao "marcar" seus alvos.' },
      { id:'rg_l10', nome:"Interação Sensorial Simples",desc:"Ver, ouvir, tocar o alvo (forma não hostil) ou falar, ser visto, ouvido, tocado pelo alvo", bnf:"Aplica 2 Grau/Passo no Alcance (3m) ou 1 Grau/Passo na Área (1,5m)", lore:"A restrição limita o usuário a ativar ou manter o Hatsu apenas se/enquanto uma das interações sensoriais forem cumpridas ou mantidas (à escolha do usuário). Deve ser considerada no máximo como nos últimos 30 segundos (5 rodadas) antes da ativação do Hatsu.", nota:"Não se aplica duas vezes — uma para a visão e outra para ser ouvido. A mesma restrição vale uma vez, para um aspecto ou para ambos. Restrições que pesam sobre o mesmo aspecto não somam: a maior sobrepõe as outras." },
      { id:'rg_l11', nome:"Limitação de Alvos",        desc:"Limitar alvos entre 3–5 com Hatsus contínuos ou de alcance/área superior a 6m", bnf:"+1 Grau/Passo de dano/cura ou Aplica +1 condição", lore:"A restrição reduz as capacidades do Hatsu em quantidade de alvos (seja por um Hatsu de longa duração ou Alcance/Área) para ser mais efetivo sobre um grupo específico/menor de pessoas." },
      { id:'rg_l12', nome:"Limitação de Movimento 1",  desc:"Cumprir ação livre e não se mover no turno",                                  bnf:"+1(-1) Jogadas de Acerto", lore:"A restrição limita o usuário a ativar o Hatsu apenas após cumprir uma ação livre (como soltar um objeto, falar, piscar ou qualquer ação menos significante) e não se mover no turno." },
      { id:'rg_l13', nome:"Limitação de Movimento 2",  desc:"Consome movimento + Teste de Aptidão (perícia)",                              bnf:"+1(-1) em Jogadas de Acerto ou +1(-1) na CD do TR", lore:"A restrição limita o usuário a ativar o Hatsu apenas após se mover (deslocamento) e ainda realizar um teste de perícia (qualquer teste imposto pelo usuário). O valor mínimo do teste sempre será o cálculo padrão de TR." },
      { id:'rg_l14', nome:"Objeto Canalizador",        desc:"Só ativa ou se mantém com objeto específico em posse",                       bnf:"Objeto recebe +2 CA ou Objeto recebe +5 PV", lore:"A restrição obriga o personagem a possuir um objeto específico para ativar ou manter o Hatsu, ocasionando em um risco constante contra ação de desarmar ou até ataques mirados contra o objeto. Se o objeto for para manter a duração (não a ativação), normalmente se trata de um objeto conjurado." },
      { id:'rg_l15', nome:"Posição Corporal",          desc:"Manter pose específica (ex: mãos juntas) para ativar ou durante o uso",       bnf:"+1(-1) em Testes de Resistência para manter o efeito", lore:"A restrição limita o usuário a ativar o Hatsu apenas após assumir uma pose específica ou durante o uso/duração do Hatsu. Hatsus semelhantes aos sinais de mãos de ninjas ou magias de telecinese em obras de fantasia." },
      { id:'rg_l16', nome:"Tempo de Carregamento",     desc:"Ativa 1 rodada após declaração de ativação",                                  bnf:"+1 Grau/Passo de dano/cura ou +1 em Testes de Concentração (TR de CON)", lore:"A restrição obriga o personagem a se expor declarando a ativação do Hatsu, mas apenas podendo utilizá-lo ou receber seus benefícios após uma rodada." },
      { id:'rg_l18', nome:"Mãos Livres",               desc:"O usuário não pode estar segurando ou portando nada em suas mãos",           bnf:"+1(-1) em Jogadas de Acerto ou Reações Defensivas", lore:"A restrição obriga o usuário a manter suas mãos livres para ativação do Hatsu. Isso conta não segurar armas ou objetos em qualquer mão disponível." },
    ],
    moderadas: [
      { id:'rg_m1',  nome:"Alvo Único em combate",     desc:"Só pode usar o Hatsu em um único alvo (até vencê-lo ou acabar o combate)",   bnf:"+2(-2) Grau/Passo de Dano/Cura", lore:"A restrição limita o usuário a utilizar o Hatsu contra apenas uma pessoa mesmo que existam diversos em combate, impossibilitando o Hatsu de ser de suporte. Caso outra pessoa além do alvo se envolva em combate, o Hatsu é desfeito (permitindo lutar com todos com outros recursos) ou o usuário precisa sustentar o combate com diversos alvos mesmo que só um seja afetado." },
      { id:'rg_m2',  nome:"Área Definida",             desc:"Hatsu só funciona em 1/3 ou menos da área ou alcance total",                  bnf:"Reduz custo de ativação em 10% ou Anula manutenção (Munições e/ou Efeito Vínculo Sustentado)", lore:"A restrição limita o usuário a reduzir seu alcance máximo para 1/3 com o objetivo de ter maior controle da aura (reduzindo o custo de ativação) ou anulando o custo de manutenções. Ex.: possuir 9m de alcance/efeito resulta em utilizar o Hatsu em apenas 3m; para funcionar em 6m deve ter comprado 18m, e assim por diante." },
      { id:'rg_m3',  nome:"Chuck Norris",              desc:"O personagem não pode utilizar armas de fogo ou comuns dentro ou fora do Hatsu", bnf:"Dano em Golpes Desarmados recebe a propriedade de Mortal x4", lore:"A restrição obriga o usuário a limitar seu modo de combate a golpes desarmados ou a utilizar armas incomuns e improvisadas (fora das tabelas de armas e equipamentos), como Iô-Iô e vara de pescar, por exemplo." },
      { id:'rg_m4',  nome:"Conhecimento Profundo",     desc:"Entender de forma competente ou completa o funcionamento e funções de um objeto, criatura ou mecanismo que será utilizado no próprio Hatsu (pode requerer um Teste)", bnf:"Habilita Materialização com Alterações Físicas de Funções", lore:"A restrição obriga o usuário a provar seu conhecimento sobre o que se deseja \"reproduzir\". Recomenda-se descrever narrativamente o personagem investindo no estudo/pesquisa sobre o que se irá materializar." },
      { id:'rg_m5',  nome:"Conhecimento Profundo do Alvo",desc:"Entender/Descobrir o funcionamento do Hatsu do alvo (restrições e descrição narrativa geral de funcionamento)", bnf:"Ignora Resistências Físicas (naturais e com aura) ou +2 na CD do TR", lore:"Entende-se por \"Entender/Descobrir\" como compreender mais da metade das restrições e efeitos (explicando para o jogador ou mestre de maneira similar à descrição do Hatsu do alvo)." },
      { id:'rg_p9',  nome:"Perda de Membros (Temporário)",desc:"Perder/inutilizar temporariamente (Descanso Longo) um membro(s) do usuário", bnf:"A cada Acerto ou TR imposto com sucesso, recupera 10% da aura gasta no Hatsu", lore:"A restrição limita o usuário a inutilizar momentaneamente determinado membro assim que utiliza o Hatsu, representando uma determinação extrema (Shoot [olho]) ou a simples perda por esforço excessivo.", nota:"A perda precisa ser autoimposta: um Desmembramento sofrido ao chegar a 0 PV (veja Morrendo) não conta como esta restrição." },
      { id:'rg_m6',  nome:"Efeitos Negativos Pré-Ativação 2",desc:"Estar amedrontado, imóvel, ou qualquer outra condição média, física ou mentalmente prejudicial (enquanto consciente)", bnf:"Pode refazer 2 rolagens de ataque ou pode refazer 2 rolagens de defesa, enquanto o Hatsu estiver ativo", lore:"A restrição limita o usuário a ativar o Hatsu apenas após sofrer algum tipo de condição média. Revela a forte força de vontade de se expor a uma situação bem desfavorável para então ativar seu Hatsu." },
      { id:'rg_m7',  nome:"Efeitos Negativos Exaustão 2",   desc:"Receber 2 níveis de exaustão durante ou antes da ativação",                   bnf:"Pode escolher 1 Efeito novo (fixo) de até 2 níveis acima", lore:"A restrição obriga o personagem a sofrer Exaustão, mas permite que o usuário escolha essa limitação como algo prévio ou como consequência de seus esforços durante ou após o Hatsu." },
      { id:'rg_m8',  nome:"Explicar o Hatsu",          desc:"Requer explicar o funcionamento do Hatsu e seus efeitos (descrição narrativa geral) e restrições (nomes e pesos) antes da ativação. Dura 1 turno pelo menos", bnf:"Ao acertar e/ou impor TR com sucesso, aplica Condição Média coerente com o efeito do Hatsu", lore:"Restrição detalhada em sua própria descrição." },
      { id:'rg_m14', nome:"Princípio Elementar",       desc:"O Hatsu depende de um Princípio de nen para funcionamento",                  bnf:"O princípio dura por +2 Rodadas", lore:"A restrição obriga o usuário a utilizar um princípio de nen (TEN ou REN) durante o uso do Hatsu, o que continua a consumir aura no decorrer da duração. É possível utilizar a restrição de maneira repetida ao selecionar diferentes princípios como requisitos." },
      { id:'rg_m11', nome:"Limite Emocional",          desc:"Só ativa com emoção intensa (falhando em um TR individual de SAB contra raiva, medo, etc. imposto por outro alvo)", bnf:"+2(-2) em Jogadas de Acerto", lore:"A restrição limita o usuário a tomar uma atitude apenas quando não consegue mais controlar, demonstrando um Hatsu muito mais instintivo e espontâneo do que premeditado. Não basta ser provocado — é necessário falhar em controlar a raiva, medo, etc." },
      { id:'rg_p10', nome:"Produto Frágil",            desc:"O personagem é vulnerável a 3 tipos de dano (mesmo fora do Hatsu)",           bnf:"Torna o usuário e alvos do Hatsu resistentes a um tipo de dano", lore:"A restrição impõe ao usuário uma penalidade considerável de vulnerabilidade (condição extrema) em troca de resistência (condição forte) a si e aliados." },
      { id:'rg_m12', nome:"Tempo Marcado",             desc:"Só pode ser ativado após 4 rodadas em combate ou iniciativa marcada",         bnf:"Dobra o alcance do Hatsu ou Dobra a duração do Hatsu", lore:"A restrição obriga o personagem a se expor em combate (não necessariamente declarando a ativação do Hatsu), mas apenas podendo utilizá-lo ou receber seus benefícios após as quatro rodadas iniciais." },
      { id:'rg_m13', nome:"Zetsu protetivo",           desc:"O(s) alvo(s) utilizar(em) Zetsu interrompe ou anula o efeito do Hatsu",       bnf:"+2 Grau/Passo em Rodadas ou +2 Grau/Passo em Acerto ou +2 Grau/Passo em Dano", lore:"A restrição limita o potencial do Hatsu a uma simples técnica que qualquer usuário pode cumprir, mas em troca disso recebe maior capacidade de acerto, dano ou duração enquanto não descobrirem para se protegerem." },
    ],
    pesadas: [
      { id:'rg_p1',  nome:"Alto Risco...",             desc:"Ter perdido 50% (não auto-imposto) do PV para ativar o Hatsu",              bnf:"Adicione 3 Graus de Potência em qualquer característica da Categoria no Hatsu", lore:"A restrição limita o usuário a sofrer diretamente em combate por tempo ou quantidade considerável em um conflito para ser permitido utilizar o Hatsu." },
      { id:'rg_p2',  nome:"Boneca Russa",              desc:"O Hatsu depende de outro Hatsu para sua ativação, ou o Hatsu é requerido para ativação de outro Hatsu", bnf:"O Hatsu dependente e o dependido recebem +3 rodadas de duração. Caso a ativação do Hatsu dependente não ocorra dentro da duração do inicial, 30% de aura é consumida ao fim da duração", lore:"A restrição obriga o usuário a utilizar outro Hatsu, causando um desgaste maior de Aura e Tempo em Combate, além da necessidade de cumprir restrições do outro Hatsu (caso possua)." },
      { id:'rg_p3',  nome:"Dano Permanente",           desc:"Perder 1d10 de vida/sanidade permanentemente",                               bnf:"Adicione 3 Graus de Potência em qualquer característica da Categoria no Hatsu", lore:"A restrição impõe uma perda progressiva nos pontos de vida do usuário, representando uma deterioração gradual de seu corpo/mente a cada uso do Hatsu, ou uma perda do tempo/expectativa de vida." },
      { id:'rg_p5',  nome:"Efeitos Aleatórios",        desc:"Efeitos são \"comprados\" e pré-definidos para ativarem separadamente, mas não escolhidos na ativação (ativação aleatória)", bnf:"Margem de Crítico reduz em 1 (mín. 18) ou Adicione 3 Graus de Potência em qualquer característica da Categoria no Hatsu", lore:"A restrição obriga o usuário a \"perder o controle\" do que seu Hatsu irá fazer. Normalmente utilizado por conjuradores, mas pode ser utilizada para aplicar forçadamente diferentes \"modos de Hatsu\" sem comprar \"Efeito Alternativo\"." },
      { id:'rg_p6',  nome:"Limite de Eficiência de Aura",     desc:"Não aplica eficiência de aura em princípios e Técnicas de Nen",              bnf:"Hatsu ignora efeitos defensivos de nen com RD e/ou CA", lore:"A restrição limita o usuário a perder o grande benefício de Eficiência de Aura em qualquer circunstância." },
      { id:'rg_p7',  nome:"Limite de Princípios de Nen",   desc:"Não pode usar os princípios e técnicas de Nen na Maestria ou modo Superior", bnf:"+3 ou -3 na CD de TRs Impostos ou Enfrentados", lore:"A restrição impossibilita o usuário de fazer uso dos princípios e técnicas de nen na maestria. Isso limita o usuário a utilizar princípios e técnicas de nen apenas ao gastar 2 P.N com seus respectivos benefícios e, por consequência, ter técnicas bloqueadas." },
      { id:'rg_m10', nome:"Limite de Uso Definitivo",  desc:"Só pode ser usado 1x por combate",                                          bnf:"+3 Rodadas ou -15% de aura", lore:"A restrição limita o usuário a utilizar seu Hatsu apenas 1x por combate independente da quantidade de inimigos enfrentados." },
      { id:'rg_p8',  nome:"Local / Condição Específica", desc:"Hatsu só funciona em local ou condição específica não descrita em outras restrições", bnf:"Aura usada é reduzida pela metade (mínimo 5%)", lore:'Restrição mais aberta e abstrata para circunstâncias específicas. Ex.1: Franky estabeleceu a restrição de que, se mata um alvo, deve comê-lo. Ex.2: Yokotani apenas pode utilizar seu Hatsu dentro do esconderijo dos Heil Li onde Morena está presente. Ex.3: a duração máxima da mudança corporal de Bonolenov se limita pelo tempo que passou com o alvo.' },
      { id:'rg_p11', nome:"Proibição Permanente",      desc:"Após duração, não pode usá-lo novamente no combate/dia",                    bnf:"Rolar um crítico durante o uso permite utilizá-lo sem custo de aura (cumprindo demais restrições normalmente)", lore:"Impõe limitação superior à restrição \"Alvo Único em Combate\": aqui o Hatsu em si se limita a um uso por combate ou até mesmo por dia, mesmo que o alvo seja vencido." },
      { id:'rg_p12', nome:"Segredo Mortal",            desc:"Se descoberto, visto ou percebido, o Hatsu se torna inutilizável contra o alvo", bnf:"Enquanto secreto, Jogadas de acerto e Concentração funcionam com vantagem", lore:"A restrição limita o usuário a ter um Hatsu furtivo ou instantaneamente decisivo, normalmente em um uso. Caso seja descoberto, visto ou percebido, o alvo se torna imune contra o Hatsu do usuário." },
      { id:'rg_p14', nome:"Técnica Elementar",         desc:"O Hatsu depende de uma Técnica de nen para funcionamento",                  bnf:"A técnica custa metade da aura", lore:"A restrição obriga o usuário a utilizar uma das técnicas conhecidas de nen (EN, IN, GYO, SHU, KO ou RYU) para ativação do Hatsu, o que continua a consumir aura no decorrer da duração." },
    ],
    variaveis: [
      { id:'rg_v11', nome:"Cálculo Pensado Variável 1",desc:"Gasta +x% de aura",                                                          bnf:"+1(-1) em Jogadas de Acerto para cada 10% gasto ou +1 Grau/Passo de Dano/Cura para cada 10% gasto", lore:"A restrição provoca um gasto de aura maior do que o padrão em cada ativação." },
      { id:'rg_v12', nome:"Cálculo Pensado Variável 2",desc:"Reduz x Grau/Passos de dano/cura",                                            bnf:"Reduz em 5% o custo de aura do Hatsu para cada 2 Graus/Passos reduzidos", lore:"A restrição limita o impacto de dano/cura do Hatsu em troca de custar menos aura. Por consequência só é aplicável em Hatsus que causem dano ou curem." },
      { id:'rg_v13', nome:"Cálculo Pensado Variável 3",desc:"-x Grau de Potência",                                                         bnf:"+1(-1) em Teste de Concentração para cada Grau de Potência removido", lore:"A restrição reduz qualquer característica (uma) do Hatsu em um grau de potência demonstrando o foco do usuário no que deseja como benefício." },
      { id:'rg_v1',  nome:"Canalizar rodadas em Zetsu",desc:"Ficar X rodadas em Zetsu (em combate) antes de ativar",                       bnf:"+X Grau de Potência (característica variável por uso)", lore:"A restrição obriga o usuário a se expor ao risco em combate com Zetsu para gerar graus de potência quando conseguir ativar seu Hatsu. Se o usuário estiver furtivo, as rodadas só contam se antes ele já tiver sido exposto ou a partir de uma ação que poderia expô-lo e os alvos falharam." },
      { id:'rg_v2',  nome:"Canalizar com Concentração",desc:"Canalizar por x rodadas sem ser interrompido (em combate)",                    bnf:"Adiciona +x Rodadas na Duração após ativação ou +x(-x) Grau/Passo de Dano/Cura", lore:"A restrição obriga o usuário a canalizar sua aura para gerar poder. O alvo pode se mover, mas não pode realizar ações de combate além de se manter concentrado — normalmente exige um aliado para protegê-lo ou a garantia de não ser atingido." },
      { id:'rg_v3',  nome:"Confirmação de duas etapas",desc:"Impõe um Teste ou TR próprio a cada rodada pela duração do Hatsu",             bnf:"Aumenta a duração do Hatsu e/ou de uma condição em 1 rodada por sucesso", lore:"Evolução em peso da restrição Calibragem: obriga o personagem a provar suas capacidades a cada rodada pela duração do Hatsu. O valor mínimo do teste sempre será o cálculo padrão de TR." },
      { id:'rg_v4',  nome:"Contrato Simples",          desc:"Estabelecer um acordo verbal ou escrito que liga os participantes a cumprirem o acordo ao custo de ficarem em Zetsu como penalidade ao descumprirem", bnf:"O tempo em Zetsu dependerá da definição do acordo. Essa restrição não pode ser forçada a outros diretamente", lore:"Restrição normalmente de garantia de aliados, mais comum em Hatsus de suporte que concedem poder aos outros. O contrato mais comum garante que o poder não será usado contra o próprio usuário, mas pode ter variações diversas, como um simples impasse ou combinado de não agressão." },
      { id:'rg_v5',  nome:"Dano Momentâneo Variável",  desc:"Perder 1d10 de vida/sanidade máxima temporariamente a) para ativar ou b) por rodadas", bnf:"a) Em um Ataque (incluso TR) ou b) A cada ataque", lore:"A restrição obriga o usuário a perder de forma recuperável seus PVs ou Sanidade em troca de mais poder bruto." },
      { id:'rg_p4',  nome:"Efeito Rebote",             desc:"Usuário sofre até 3 efeitos ou condições do Hatsu",                          bnf:"Por até 3 rodadas, alvos rolam com desvantagem para superar seus TRs impostos", lore:"A restrição impõe automaticamente sobre o usuário parte das condições (escolha fixa) que o Hatsu impõe sobre outros ao falharem em testes." },
      { id:'rg_v6',  nome:"Exposição Desnecessária",   desc:"Os alvos recebem +x (máx. = nível/2) em 2 características contra o usuário (escolha do alvo) entre: Acerto, CA, Reação (rolagens) e TR. Só faz sentido para Hatsus hostis, onde o alvo direto recebe os benefícios escolhidos por ele mesmo contra o usuário", bnf:"O usuário adiciona +x Grau de Potência no Hatsu (máx. = nível/2)", lore:"A restrição aplica uma exposição de aura ou intenção do usuário tão evidente ao alvo que ele é capaz de se preparar para lidar melhor durante o ataque/combate." },
      { id:'rg_v7',  nome:"Limite de Uso Contínuo",    desc:"O Hatsu só pode ser usado X vezes (até 4) pela duração do efeito, ou você deve repetir uma restrição a cada X rodadas", bnf:"X=1 -> 4 P.N | X=2 -> 3 P.N | X=3 -> 2 P.N | X=4 -> 1 P.N", lore:"A restrição limita o uso do Hatsu a uma quantidade de 4 vezes ou rodadas (máx.), mesmo que o custo em aura ou a duração permita utilizar mais vezes ou por mais tempo." },
      { id:'rg_v8',  nome:"Sorte ou Revés",            desc:"Ao receber uma falha crítica, role 1d4: 1) O Hatsu é desativado; 2) +25% da aura é gasto (podendo gerar desmaio ou desativação do Hatsu); 3) Recebe dano próprio e crítico; 4) Reduz 30 da Sanidade", bnf:"Ao receber um sucesso crítico, role 1d4: 1) Permite mais um uso/alvo na rodada; 2) Recupera 25% da aura; 3) Utiliza um Princípio de NEN desbloqueado à escolha por 2 rodadas; 4) Reduz a sanidade do alvo em 5", lore:"A restrição obriga o usuário a depender completamente da sorte — a restrição não é cumprida por todo o tempo, e sim dentro do Hatsu e de forma pontual." },
      { id:'rg_v9',  nome:"Troca Perigosa Reações (Recurso)",  desc:"O Hatsu consome suas reações como Recurso para sua ativação além de consumir aura", bnf:"Custo de aura reduzido/aumentado em 5% por reação ou +1 Alvo por 2 reações (mesma rolagem)", lore:"A restrição obriga o usuário a gastar suas reações (o recurso, não o tempo de ativação), como se demonstrasse uma drenagem da estamina do personagem. O benefício varia de acordo com a quantidade de Reações \"drenadas\" (escolha do personagem a cada uso)." },
      { id:'rg_p13', nome:"Zetsu Penalizante",         desc:"Após duração, fica em Zetsu por horas correspondentes à duração (em rodadas) ou até o fim de uma batalha contra mais de um alvo", bnf:"Reduz em x os resultados de TR dos alvos (limite de Grau de Potência do Nível)", lore:"A restrição impõe Zetsu sobre o próprio usuário após utilizar o Hatsu, seja ainda durante o combate ou após (escolha fixa do usuário na construção)." },
      { id:'rg_v10', nome:"Zetsu por falha",           desc:"Impõe Zetsu no usuário caso o Hatsu não seja concluído com sucesso (o objetivo precisa ser definido ao ativar, como acertar, superar um teste ou durar até o fim da duração)", bnf:"Quantidade de Grau/Passo em Alcance/Área adicionados = Quantidade de Rodadas em Zetsu obrigado a realizar após a falha", lore:"A restrição impõe Zetsu sobre o próprio usuário caso o objetivo do Hatsu falhe. O objetivo depende diretamente da construção do Hatsu e deve ser declarado: causar dano, manipular, destruir, convencer, aplicar uma condição, etc." },
    ],
    extremas: [
      { id:'rg_e1',  nome:"Condição Alheia ou Simbiótica",desc:"O Hatsu só pode ser ativado, desativado ou mantido utilizando aura de um aliado, podendo superar o custo de 100%", bnf:"+4 Rodadas por membro da condição ou -10% de custo por membro", lore:"Impõe a necessidade de outros aliados para ativar, desativar ou manter um Hatsu — todos os envolvidos precisam estar vivos e dispostos a compartilhar suas auras, senão o Hatsu é impedido. O custo é dividido entre todos os membros (rebalanceável), com custo mínimo de 5% por participante. Também serve para desativar Hatsus com característica de Maldição (duração indeterminada/permanente). Combinável com \"Contrato Simples\" para cláusulas de inclusão/liberação de pessoas.", nota:"É possível usar a restrição \"Contrato Simples\" para combinar uma cláusula de inclusão ou de liberação de pessoas desta restrição." },
      { id:'rg_e2',  nome:"Condição Hostil",           desc:"O Hatsu só pode ser ativado se um aliado morrer ou sofrer dano pré-letal como desmembramento, 10% de vida, sangramento extremo ou inconsciência (enquanto consciente)", bnf:"Os dados de dano são maximizados (não rolados) e a área de efeito é dobrada" },
      { id:'rg_e3',  nome:"Condição Única de Ativação",desc:"O Hatsu só pode ser usado uma única vez em toda a vida do usuário",           bnf:"Permite ao Hatsu uma Reencarnação/Ressuscitação (não considerado Nen-Post-Morten). Após isso, perde-se o Hatsu" },
      { id:'rg_e4',  nome:"Dano Permanente Constante", desc:"Perder 5 de vida/sanidade (por ativação) permanentemente",                   bnf:"+4 em Testes de Concentração (TR de CON) ou +4 Rodadas", lore:"A restrição obriga o usuário a reduzir permanentemente seus recursos de PV ou Sanidade. A perda pode ser escolhida entre PV ou Sanidade." },
      { id:'rg_e5',  nome:"Juramento Imutável",        desc:"O usuário precisa fazer um voto limitador e mecanicamente e/ou narrativamente relevante, público, inviolável e absoluto sobre seu foco de caça/objetivo. A quebra do voto causa morte instantânea", bnf:"+4 Graus de potência em todas as características possíveis de sua categoria", lore:"Essa limitação precisa restringir o usuário de forma constante, não eventual. O benefício só é recebido após 3 níveis cumprindo a restrição. Ex.: Kurapika está limitado a usar o modo Chain Jail apenas contra a Trupe Fantasma — os P.N gastos nesse modo ficam inúteis enquanto ele não encontra o grupo." },
      { id:'rg_e6',  nome:"Kamikaze",                  desc:"O usuário deve rolar Acertos com Desvantagem e TRs provocados são rolados com vantagem pelo(s) alvo(s)", bnf:"Ignore pré-requisitos de efeitos (exceto requisitos de níveis)", lore:"Impõe ao usuário a limitação constante de Acertos e TRs com prejuízos mecânicos. Seu benefício significa que um Efeito que dependa de outro deixa de depender — respeitando ainda o limite de nível do personagem." },
      { id:'rg_e10', nome:"Perda de Membros",          desc:"Perder/inutilizar permanentemente um membro(s) do usuário", bnf:"A cada Acerto ou TR imposto com sucesso, recupera metade da aura gasta no Hatsu", lore:"A restrição limita o usuário a não possuir um membro (ou narrativamente se desfazer dele) para utilizar o Hatsu (Franklin [dedos] e Shoot [braço]).", nota:"A perda precisa ser autoimposta: um Desmembramento sofrido ao chegar a 0 PV (veja Morrendo) não conta como esta restrição." },
      { id:'rg_e7',  nome:"Sacrifício de Nen",         desc:"O usuário perde permanentemente todos os princípios e Técnicas de Nen (exceto Hatsus)", bnf:"O efeito do Hatsu ignora qualquer regra de resistência e imunidade", lore:"A restrição limita o usuário a não poder desbloquear qualquer princípio ou técnica de nen, ou a perder o que já foi desbloqueado." },
      { id:'rg_e8',  nome:"Vida ou Morte",             desc:"Só ativa enquanto o usuário estiver com menos de 10% PV ou Sanidade",         bnf:"Dobra o resultado de todos os dados de dano (dano contado como crítico)", lore:"A restrição limita o usuário a demonstrar sua coragem ou loucura em limites extremos, podendo ativar o Hatsu apenas com seus 10% restantes de Vida ou Sanidade (já exposto a surtos de loucura)." },
      { id:'rg_e9',  nome:"Vida por Poder",            desc:"O usuário regride 1 nível ao usar o Hatsu. Os P.N não são perdidos, mas os efeitos do nível superior são bloqueados ao regredir", bnf:"Selecione 4 Efeitos da Categoria e 3 Efeitos Gerais" },
    ],
  },

  // ── EFEITOS GERAIS ─────────────────────────────────────
  efeitos_gerais: [
    { id:'eg1',  nome:"Aumento de Alcance",      desc:"Aumenta o alcance em +1,5m (Máx. 3 usos). Em níveis superiores: +1,5m",               req:"Nível 1", pn:1, repetivel:true, maxUsos:3 },
    { id:'eg2',  nome:"Aumento de Duração",      desc:"+1 rodada extra de duração por escolha. Ao atingir 10 rodadas: evolui em minutos",     req:"Nível 1", pn:1, repetivel:true },
    { id:'eg3',  nome:"Condição Perigosa",       desc:"Aplica 1 condição por 1 rodada (mín.). Níveis sup.: outra condição ou +1 rodada",       req:"Nível 1", pn:1, nota:"Quase todas as condições exigem um TR. Forma alternativa e independente de aplicar condições, pelo Acesso do Personagem a Níveis de Efeito (que varia com Restrições Extremas):\nNível 1-3 → Condições Fracas · Nível 4-6 → Médias · Nível 7-9 → Fortes · Nível 10-12 → Extremas." },
    { id:'eg4',  nome:"Efeito Alternativo",      desc:"Cria diferentes 'modos' de uso do Hatsu (ex: Gon — Pedra, Papel, Tesoura). Selecione o efeito do modo alternativo — não cobra P.N extra.", req:"Nível 1", pn:0, nota:"Materializações Complexas (um Hatsu manifestado através de outro Hatsu) EXIGEM a restrição \"Boneca Russa\" e/ou este efeito." },
    { id:'eg5',  nome:"Esforço Sacrificial (Memória Esgotada)",     desc:"Acessa graus de potência de outra categoria: gasta 15% aura ou 5 de sanidade por grau", req:"Nível 1", pn:1 },
    { id:'eg6',  nome:"Poder é Intenção",        desc:"O efeito selecionado é direcionado a inimigo(s). Selecione o efeito desejado — não cobra P.N extra.", req:"Nível 1", pn:0 },
    { id:'eg7',  nome:"Poder Valioso",           desc:"+1 Grau de potência na ativação (respeitando a Mecânica da Categoria)",                req:"Nível 1", pn:2 },
    { id:'eg8',  nome:"Redução de custo",        desc:"Reduz 5% do custo do Hatsu. Com 2+ Restr. Pesadas: -10%. Com Extrema: -25%",            req:"Nível 1 — custo > 10%", pn:1 },
    { id:'eg9',  nome:"Ajuste de Forma (Área)",  desc:"Aplica área de 1,5m (cone, linha ou esfera). Máx. 3 usos. Evolui em +1,5m ou nova forma", req:"Nível 2", pn:1, repetivel:true, maxUsos:3 },
    { id:'eg10', nome:"Flagelo da Mente",        desc:"O Hatsu causa dano psíquico (Reduzindo a sanidade). Hatsus de dano já começam com 1d10+Atributo por padrão. Sendo escolhido como efeito secundário, cause 1d8 de dano psíquico. Verifique condições que também reduzem sanidade",  req:"Nível 2", pn:1 },
    { id:'eg11', nome:"Ativação Rápida",         desc:"Usa o Hatsu como Ação Bônus em vez de Ação Principal, à escolha",                      req:"Nível 3 (ou Nível 1 via 5 Graus iniciais)", pn:1 },
    { id:'eg12', nome:"Efeito Cuidadoso",        desc:"Hatsu em área pode selecionar alvos específicos dentro dela",                           req:"Nível 3", pn:1 },
    { id:'eg13', nome:"Reação Defensiva",        desc:"Usa o Hatsu como reação para se defender ou proteger aliado",                           req:"Nível 3 — SAB 3+", pn:1 },
    { id:'eg14', nome:"Reação Ofensiva",         desc:"Usa o Hatsu como reação ao ser atacado, causando efeito imediatamente",                 req:"Nível 3 — SAB 4+", pn:1 },
    { id:'eg15', nome:"Dano/Cura Focal",         desc:"+1 grau/passo no dano/cura básico do Hatsu (base: 2d6+Atributo)",                      req:"Nível 1", pn:1, nota:"Aumenta apenas o Dano/Cura Básicos, não os dados somados por outros efeitos. Esse valor ainda pode ser aumentado com REN e Graus de Potência.\n\nComprar este efeito não aumenta diretamente a vida do constructo, apesar de aumentar o dano. Para isso, compre o efeito de novo e selecione aumentar a vida." },
    { id:'eg20', nome:"Aura tática",             desc:"Permite imbuir e aplicar EN ou GYO no Hatsu",                                           req:"Nível 6", pn:1 },
    { id:'eg16', nome:"Exército de um homem só", desc:"Alterna efeitos entre alvos marcados ou divide dano/cura entre alvos afetados",         req:"Nível 5 + efeito de Emissão ou Manipulação", pn:1 },
    { id:'eg17', nome:"Dor pra disgrama!",       desc:"Último dano torna-se contínuo (repete/acumula). Reduz duração em 1/3 ou -5 no TR de Concentração", req:"Nível 5 — duração > 3 rodadas", pn:1, nota:"Hatsus que causam dano NÃO aplicam o dano repetidas vezes pela duração: o dano comprado é por acerto/toque. Pela duração, cada ataque individual aplica o dano. Para dano contínuo ao longo da duração é preciso justamente este efeito." },
    { id:'eg18', nome:"Experiência Comprovada",  desc:"Evolui a duração: Minutos → Horas → Dias → Semanas → Meses → Anos",                    req:"Nível 6", pn:3 },
    { id:'eg19', nome:"Visão Seletiva",          desc:"Propriedade Furtiva passiva: oculto para alvo específico ou visível só para ele",       req:"Nível 7", pn:1 },
  ],

  // ── DADOS POR CATEGORIA ────────────────────────────────
  categorias: {

    // ─── INTENSIFICAÇÃO / REFORÇO ────────────────────────
    'INTENSIFICAÇÃO': {
      cor: '#00ff9d',
      attr_princ: 'FORÇA',
      attr_sec: 'DES / SAB / CON',
      graus: 'Acerto | Atributos e Perícias | Redução de Custo',
      desc: 'Aumentar habilidades naturais do próprio corpo ou de um objeto. Categoria mais equilibrada entre ataque e defesa.',
      restricoes: [
        { id:'ri_l1', peso:'leve',    nome:"PV < 75%",                   desc:"Só pode usar com menos de 75% dos PV",                               bnf:"+1 grau/passo no dano do Hatsu (Ex: 1d6 → 1d8)" },
        { id:'ri_l2', peso:'leve',    nome:"Corpo a Corpo Obrigatório",   desc:"Exige ataque corpo a corpo para ativar o Hatsu",                     bnf:"Alvo sofre desvantagem em reação contra o Hatsu" },
        { id:'ri_l3', peso:'leve',    nome:"Sem Defesas",                 desc:"Não pode usar habilidades ou reações defensivas durante o uso",      bnf:"+1 na jogada de ataque com o Hatsu" },
        { id:'ri_m1', peso:'moderada',nome:"Aumento por Rodada",          desc:"Efeitos de atributo, dano, cura ou RD ativados parcialmente (não de uma vez)", bnf:"+2 Graus de Potência no efeito escolhido" },
        { id:'ri_m2', peso:'moderada',nome:"Sem Buffs Ativos",            desc:"Só pode ser usado sem buffs ativos",                                 bnf:"Ignora resistências a dano físico do alvo (uso/dia = proficiência)" },
        { id:'ri_m3', peso:'moderada',nome:"Inutilizável c/ +50% Aura",   desc:"Não pode usar com mais de 50% da aura",                             bnf:"+1 Grau de Potência no Hatsu" },
        { id:'ri_p1', peso:'pesada',  nome:"Dano de Aura",                desc:"Causa 5% da aura como dano ao usuário (≈1d6 com REN). +1 grau por dado rerolado", bnf:"Pode rerrolar um dos dados de dano" },
        { id:'ri_p2', peso:'pesada',  nome:"Desvantagem em TRs Pós-Uso",  desc:"Desvantagem em testes de resistência após uso (resto do dia)",       bnf:"Hatsu ignora imunidade a dano (uso/dia = proficiência)" },
        { id:'ri_p3', peso:'pesada',  nome:"1x por Combate",              desc:"Só pode ser usado 1x por combate",                                   bnf:"+3 Pontos de Nen (P.N)" },
      ],
      efeitos: [
        { id:'ri_e1',  nome:"Aumento de Atributo",    desc:"Aumenta valor de atributo em 2 (mod. +1). Máximo: bônus +5",                 req:"Nível 1",  pn:1 },
        { id:'ri_e2',  nome:"Intensificação",          desc:"+1 Grau de Potência no Hatsu (Acerto, Atributos ou Redução de Custo)",       req:"Nível 1",  pn:1 },
        { id:'ri_e3',  nome:"Recuperação Veloz",       desc:"Cura 1d8 + CON de um alvo",                                                 req:"Nível 1",  pn:1 },
        { id:'ri_e4',  nome:"Mais de 8000",            desc:"Sua aura pode ser dada a outras pessoas (5% por escolha do efeito). A aura dada SE PERDE mesmo que o alvo não a utilize, e só pode ser recuperada com Zetsu", req:"Nível 1",  pn:1 },
        { id:'ri_e5',  nome:"Estabilizar Aliado",      desc:"Impede morte de aliado adjacente, mantendo-o em 1 PV ao consumir 1 Reação", req:"Nível 2 — Recuperação Veloz", pn:1 },
        { id:'ri_e6',  nome:"Impacto Pesado",          desc:"TR de FOR: empurra em 3m alvo(s) que falhem, independente do dano",         req:"Nível 2",  pn:1 },
        { id:'ri_e7',  nome:"Pele de Pedra",           desc:"3 RD contra danos de Impacto, Perfurante e Cortante",                       req:"Nível 2",  pn:1 },
        { id:'ri_e8',  nome:"Postura de Ferro",        desc:"Imune a ser empurrado ou derrubado",                                        req:"Nível 2",  pn:1 },
        { id:'ri_e9',  nome:"Aura Afiada",             desc:"Reduz margem de crítico em 1 (máx. 2 usos)",                                req:"Nível 3",  pn:1, repetivel:true, maxUsos:2 },
        { id:'ri_e10', nome:"Explosão de Aura",        desc:"Causa dano em área de pelo menos 1,5m ao redor",                            req:"Nível 3",  pn:1 },
        { id:'ri_e11', nome:"Golpe Reforçado",         desc:"Adiciona 1d8 extra ao dano do Hatsu",                                       req:"Nível 3",  pn:1, repetivel:true },
        { id:'ri_e12', nome:"Penetração Dolorosa",     desc:"+5 dano perfurante e desvantagem na próxima resistência física do alvo",    req:"Nível 3",  pn:1 },
        { id:'ri_e13', nome:"Onda Surda",              desc:"Seus golpes e ataques ignoram parte da defesa física (bloqueio armado/desarmado) ou defesa com aura. Role um dos dados de dano apenas após o cálculo de RD ou bloqueio (máximo de dados = metade dos dados disponíveis)", req:"Nível 4",  pn:1 },
        { id:'ri_e14', nome:"Socos e Chutes",          desc:"a) Perfurante nos punhos ou b) Aplica Atordoado ao tirar 18+ no acerto",    req:"Nível 4",  pn:1 },
        { id:'ri_e15', nome:"Concentração Total",      desc:"+1 rodada por acerto ininterrupto ou +1 Grau/Passo de dano por acerto",     req:"Nível 4 — SAB 3+", pn:1 },
        { id:'ri_e16', nome:"Barreira Interna",        desc:"5 RD contra danos de Energia e Elementais (+2 a cada nova escolha)",        req:"Nível 5",  pn:1 },
        { id:'ri_e17', nome:"Cérebro Evoluído",        desc:"Durante o uso: usa efeitos de um atributo evoluído (INT, SAB ou PRE)",      req:"Nível 5",  pn:1 },
        { id:'ri_e18', nome:"Estabilização de Aura",   desc:"Diminui custo de aura do Hatsu em 15% (mínimo 10%)",                        req:"Nível 5",  pn:1 },
        { id:'ri_e19', nome:"Soco Demolidor",          desc:"Gasta 10% aura: vantagem no próximo ataque e ignora resistências físicas",  req:"Nível 5",  pn:1 },
        { id:'ri_e20', nome:"Fúria Potencializada",    desc:"Ataques causam +1d6 de dano",                                               req:"Nível 6",  pn:1, repetivel:true },
        { id:'ri_e21', nome:"Fôlego Infinito",         desc:"Imunidade à Exaustão até o fim do combate",                                 req:"Nível 6",  pn:1, nota:"Não é possível pegar uma restrição que cause Exaustão e anulá-la com este efeito — não faria sentido receber o benefício da restrição e ficar imune ao ônus dela." },
        { id:'ri_e22', nome:"Equiparação",             desc:"Equipara um atributo escolhido ao do alvo engajado pela duração",           req:"Nível 7 — INT ou SAB 3+ ou 3 restrições pesadas", pn:1 },
        { id:'ri_e23', nome:"Vigor Contínuo",          desc:"Reduz 1 grau de Exaustão em combate e adiciona 2 Reações",                  req:"Nível 7",  pn:1, nota:"Não é possível pegar uma restrição que cause Exaustão e anulá-la com este efeito. É possível, porém, usá-lo para se beneficiar APENAS do ganho de reações, se quiser: nesse caso a redução de Exaustão não se aplica." },
        { id:'ri_e24', nome:"Carga de Energia",        desc:"Armazena energia e dobra dano do próximo ataque (1x por combate)",          req:"Nível 8",  pn:1 },
        { id:'ri_e25', nome:"Corpo de Aço",            desc:"10 RD contra Explosivo, Balístico ou Mortal (escolha um)",                  req:"Nível 8",  pn:1 },
        { id:'ri_e26', nome:"Vitalidade Extra",        desc:"Recupera 1d6+CON PV ao cair abaixo de 50% da vida (1x por combate)",        req:"Nível 8",  pn:1 },
        { id:'ri_e27', nome:"Força Titânica",          desc:"Ataques físicos recebem +5 de dano",                                        req:"Nível 9",  pn:1 },
        { id:'ri_e28', nome:"Trabalho em Equipe/Simbiose",      desc:"Trabalho em Equipe: usa aura de aliados (10%) para AMPLIAR dano/cura ou REDUZIR TRs e danos de inimigos em 1 Grau de Potência. Simbiose: concede a um objeto ou criatura até 2 pontos de atributo, Reações ou 5% de aura", req:"Nível 9", pn:1 },
        { id:'ri_e29', nome:"Dano Fragilizante",       desc:"Dano >20: a)-3 durabilidade armadura b)-2 ataques c)-2 reações defensivas", req:"Nível 10", pn:1 },
        { id:'ri_e30', nome:"Potencial Liberado",      desc:"Escolha um efeito da tabela de Potencial Liberado por P.N gasto neste efeito. Comprar o MESMO efeito da tabela aumenta seu grau/passo",           req:"Nível 10", pn:1 },
        { id:'ri_e31', nome:"Força Descomunal",        desc:"Gasta 15% aura: dobra Força (bônus) em Testes ou Ataques",                  req:"Nível 12", pn:1 },
        { id:'ri_e32', nome:"Resiliência Suprema",     desc:"1x por dia, quando cairia a 0 PV (ou até metade do PV negativo), recupera imediatamente 30% da vida máxima",         req:"Nível 12", pn:1 },
      ]
    },

    // ─── TRANSMUTAÇÃO ────────────────────────────────────
    'TRANSMUTAÇÃO': {
      cor: '#d946ef',
      attr_princ: 'SAB / INT',
      attr_sec: 'FOR / PRE',
      graus: 'Dano | Redução de Custo',
      desc: 'Mudar as propriedades da aura para imitar outra substância. Transmutadores são caprichosos e adaptáveis.',
      restricoes: [
        { id:'rt_l1', peso:'leve',    nome:"Preparação Obrigatória",     desc:"Precisa preparar o Hatsu por 1 turno",                              bnf:"+1 Grau de Potência no Hatsu" },
        { id:'rt_l2', peso:'leve',    nome:"Sem Movimento no Turno",     desc:"Não pode se mover no turno",                                        bnf:"Hatsu ganha +2 Grau/Passo de Alcance adicional (3m)" },
        { id:'rt_l3', peso:'leve',    nome:"Alvo Único em Área",         desc:"Afeta apenas 1 alvo mesmo sendo em área",                           bnf:"Alvo afetado sofre desvantagem na resistência" },
        { id:'rt_m1', peso:'moderada',nome:"Erra = Gasta Aura Extra",    desc:"Perde 5% de aura extra ao errar",                                   bnf:"Se atingir, causa 1 Condição fraca adicional (Abalado, Desorientado, Caído, Desprevenido ou Sangramento fraco 2d4)" },
        { id:'rt_m2', peso:'moderada',nome:"Sem Aliados a 3m",           desc:"Não pode usar se houver aliados a 3m",                              bnf:"O Hatsu ganha +1 Grau/Passo de Área (1,5m a mais)" },
        { id:'rt_m3', peso:'moderada',nome:"Condição no Usuário",        desc:"Causa 1 Condição fraca no próprio usuário",                         bnf:"+1 Grau/Passo de dano ou cura" },
        { id:'rt_p1', peso:'pesada',  nome:"Só Funciona Afetando Aliados", desc:"O Hatsu só funciona ao afetar aliados dentro da área (com dano ou condição)", bnf:"Alvos que não são aliados rolam TRs ou Reações com Desvantagem" },
        { id:'rt_p2', peso:'pesada',  nome:"Abalado Após Uso",           desc:"Recebe condição Abalado após uso",                                  bnf:"O Hatsu ignora resistência de área (barreiras simples, portas, janelas, grades)" },
        { id:'rt_p3', peso:'pesada',  nome:"Custo Duplo se Resistido",   desc:"Custa o dobro de aura se não acertar ou for resistido",             bnf:"Pode repetir a rolagem de ataque/acerto com o Hatsu" },
      ],
      efeitos: [
        { id:'rt_e1',  nome:"Aura Perigosa Comum",       desc:"Hatsu recebe propriedade: Cortante, Perfurante, Concussivo ou Energia (Aura pura)",  req:"Nível 1", pn:1 },
        { id:'rt_e2',  nome:"Memory Card",               desc:"Grava até 5s de estímulo sensorial e reproduz como projeção. Máx. 3 gravações",       req:"Nível 1", pn:1, repetivel:true },
        { id:'rt_e3',  nome:"Polígrafo",                 desc:"Percebe micro-oscilação de emoções e mentiras ao interagir com um ou mais alvos (conforme alcance/área). A descoberta é automática: você NÃO pode ser enganado enquanto o Hatsu estiver ativo", req:"Nível 1", pn:1 },
        { id:'rt_e4',  nome:"Transmutação Elemental",    desc:"Escolha um elemento, adicionando sua propriedade inicial. Evolui com novas escolhas",  req:"Nível 1", pn:1 },
        { id:'rt_e5',  nome:"Transmutação Versátil",     desc:"Escolha uma Propriedade de Utilidade (máx. 2). Evolui com novas escolhas",             req:"Nível 1", pn:1 },
        { id:'rt_e6',  nome:"Forma Esculpida Maleável",  desc:"Aura assume qualquer forma de até 1,5mx1,5m com densidade dos estados físicos",        req:"Nível 2", pn:1 },
        { id:'rt_e7',  nome:"Superfície Adesiva",        desc:"Aura 'cola' superfícies. Escala paredes (9m, 5% aura/3m) e cria Terreno Difícil",      req:"Nível 2", pn:1 },
        { id:'rt_e8',  nome:"Anticoagulante",            desc:"O golpe aplica sangramento leve (2d4) em alvo ferido",                                 req:"Nível 3", pn:1 },
        { id:'rt_e9',  nome:"Concussão Leve",            desc:"Em golpes bem-sucedidos: TR de CON. Falha: -2 em Percepção e Reações",                  req:"Nível 3 + Aura Perigosa (Concussivo)", pn:1 },
        { id:'rt_e10', nome:"Corte Irritante",           desc:"Feridas causam ardência e penalizam concentração em -2 para cada corte",               req:"Nível 3 + Aura Perigosa (Cortante)", pn:1 },
        { id:'rt_e11', nome:"Estaca Furadeira",          desc:"Ignora RD em 5 e 1/2 Cobertura",                                                       req:"Nível 3 + Aura Perigosa (Perfurante)", pn:1 },
        { id:'rt_e12', nome:"Pegar ou Largar",           desc:"Adiciona propriedade Agarrar/Prender ao Hatsu (TR de FOR)",                            req:"Nível 3 + Superfície Adesiva ou Forma Esculpida", pn:1 },
        { id:'rt_e13', nome:"Condutividade de Aura",     desc:"Hatsu percorre superfícies (5% aura a cada 3m em linha, Cone ou Esfera)",              req:"Nível 4", pn:1 },
        { id:'rt_e14', nome:"Aura Perigosa Incomum",     desc:"Rigidez (Bloqueio+1), Dispersão (Spray 1,5m) ou Explosivo (TR para não cair)",         req:"Nível 6", pn:1 },
        { id:'rt_e15', nome:"Hemorragia Oculta",         desc:"Ferimentos parecem superficiais mas causam hemorragia interna média (2d8)",            req:"Nível 6 + Anticoagulante", pn:1 },
        { id:'rt_e16', nome:"Ferida Interna",            desc:"Alvo com <50% PV: +5 dano e TR de CON. Falha: Sangramento Forte (2d10)",               req:"Nível 8 + Anticoagulante", pn:1 },
        { id:'rt_e17', nome:"Golpe de Perfuração Mortal",   desc:"Ao acertar superando CA em 5: prende parte do alvo em superfície adjacente",           req:"Nível 10 + Aura Perigosa (Perfurante)", pn:1 },
      ]
    },

    // ─── MATERIALIZAÇÃO ──────────────────────────────────
    'MATERIALIZAÇÃO': {
      cor: '#ff0055',
      attr_princ: 'INT',
      attr_sec: 'SAB / FOR',
      graus: 'Alcance/Área | Duração | Redução de Custo',
      desc: 'Criar objetos físicos a partir da aura. Materializadores são perfeccionistas e obcecados com seus poderes.',
      restricoes: [
        { id:'rm_l1', peso:'leve',    nome:"Alcance Máximo 6m",           desc:"A conjuração não pode se afastar mais de 6 metros do conjurador",    bnf:"Conjuração recebe +1 na CA" },
        { id:'rm_l2', peso:'leve',    nome:"Sem Dano Direto",             desc:"Conjuração não causa dano direto",                                   bnf:"+2 bônus em suporte (cura, sensor, defesa)" },
        { id:'rm_l3', peso:'leve',    nome:"1 Item por Combate",          desc:"Só pode conjurar 1 item do mesmo tipo por combate",                  bnf:"O item ganha +2 rodadas de duração" },
        { id:'rm_m1', peso:'moderada',nome:"5% de Aura por Rodada",       desc:"Conjuração consome 5% de aura por rodada",                           bnf:"Pode realizar 1 ação bônus extra em seu turno" },
        { id:'rm_m2', peso:'moderada',nome:"Dano ao Destruir",            desc:"Usuário sofre dano = metade da vida da conjuração se ela for destruída", bnf:"A criatura explode ao morrer causando 1d6 em 3m de área" },
        { id:'rm_m3', peso:'moderada',nome:"Local Fixo ou Calmo",         desc:"Só conjura em local fixo ou calmo predeterminado (ex: em casa/carro ou fora de combate)", bnf:"Conjurador ganha vantagem no primeiro teste que realizar" },
        { id:'rm_p1', peso:'pesada',  nome:"Perde Ação Principal",        desc:"Perde Ação Principal enquanto a Conjuração estiver ativa",           bnf:"A criatura age com +4 em testes ofensivos" },
        { id:'rm_p2', peso:'pesada',  nome:"Conjuração Controlável",      desc:"Conjuração pode ser manipulada/usada por outros contra a vontade do usuário (reverter: 1 teste SAB CD 15)", bnf:"Dado de dano máximo ou alcance dobra ou custo -15% ou dura +2 rodadas" },
        { id:'rm_p3', peso:'pesada',  nome:"Componentes Materiais",       desc:"O Hatsu depende de componentes materiais que são consumidos ao conjurar", bnf:"A criatura tem +2 em CA e +10 PV ao ser criada" },
        // ── rc_l1..rc_p3 REMOVIDAS (dedup MATERIALIZAÇÃO × CONJURAÇÃO) ──────────
        // Quando as duas categorias foram unificadas, as 9 restrições de CONJURAÇÃO
        // (rc_*) ficaram no array junto com as 9 de MATERIALIZAÇÃO (rm_*). Eram as
        // MESMAS nove limitações com outro nome e o MESMO benefício — e, sem exclusão
        // mútua, o jogador podia marcar as duas e receber o benefício e o desconto de
        // aura em dobro pela mesma limitação. O livro tem 9 linhas; o app agora também.
        // NÃO reaproveitar os ids rc_l*/rc_m*/rc_p*: Hatsus salvos podem carregá-los e
        // são convertidos para o rm_* equivalente por ID_DEDUP_CONJURACAO (abaixo).
        // Os EFEITOS rc_e* continuam válidos — a remoção é só das restrições.
      ],
      efeitos: [
        // ── Nível 1 ──────────────────────────────────────────────
        { id:'rm_e1',  nome:"Forjar Objeto, Arma ou Equipamento Conjurada(o)", desc:"Cria um objeto, equipamento ou arma com as mesmas propriedades de um real, que pode ser \"alimentado\" por aura (ao usar munições). Causa 2d6 de dano ao escolher arma.", req:"Nível 1", pn:1 },
        { id:'rm_e2',  nome:"Golem de Aura",             desc:"Cria um constructo pequeno com o material escolhido (PV = 5 + CON ×2, 1 ação por rodada e 1 Característica de Invocação).", req:"Nível 1", pn:1 },
        { id:'rm_e3',  nome:"Características Básicas",   desc:"Adiciona uma Característica de Invocação. A cada P.N, adicione uma característica NOVA ou melhore uma já escolhida.", req:"Nível 1", pn:1 },
        { id:'rm_e4',  nome:"Dimensão de bolso",         desc:"Envia até 3 objetos ou criaturas para a Dimensão em até o dobro de tamanho/peso do alvo (cada). Cada P.N gasto neste efeito aumenta a quantidade em +3 — escala própria, diferente do aumento padrão de grau/passo. No nível 12, comprando em todos os níveis, chega a 36.", req:"Nível 1 — Característica Dimensão", pn:1 },
        { id:'rm_e5',  nome:"Aparências Enganam",        desc:"Permite acessar a Tabela de Materialização com Alterações Físicas.", req:"Nível 1", pn:1 },
        // ── Nível 2 ──────────────────────────────────────────────
        { id:'rm_e6',  nome:"Materialização Modular",   desc:"As Materializações podem ser diferentes cada vez que conjura. Alternar entre elas depois de materializadas requer Ação bônus ou Reação (exceto por restrições).", req:"Nível 2 + Forjar Objeto, Arma ou Equipamento Conjurada(o) ou Golem de Aura", pn:1 },
        { id:'rm_e7',  nome:"Cópia Perfeita",            desc:"Permite copiar, por Materialização, 1 objeto OU criatura marcado(s) ou tocado(s) POR RESTRIÇÕES, com todas as suas propriedades originais, EXCETO Dano, CA e PV. Para armas e objetos simples copia tipo e natureza de dano, alcance, área, durabilidade do material, PV, tamanho (espaço/peso) e resistências. Para criaturas copia tudo da ficha, exceto Dano, CA e PV. Se esses três não forem comprados por efeitos, valem: Dano 1d8, CA 10 e PV = nível do usuário + 10.", req:"Nível 2", pn:1 },
        { id:'rm_e8',  nome:"Imbuir Materialização",    desc:"Adiciona um efeito de qualquer categoria até seu nível que não possua pré-requisitos (como outro efeito dependente ou determinado valor de atributo). Não aplicável a efeitos de Especialização.", req:"Nível 2", pn:1 },
        { id:'rm_e9',  nome:"Pesos e Medidas",           desc:"Permite reduzir e/ou aumentar o peso e/ou tamanho da Materialização na metade (reduzindo) ou no dobro (aumentando).", req:"Nível 2", pn:1 },
        // ── Nível 4 ──────────────────────────────────────────────
        // rm_e10 NÃO EXISTE, e é de propósito. Era o "Vínculo Persistente" (manter o Hatsu
        // ao perder a consciência, como os prédios de Kortopi). O efeito foi removido do livro:
        // a mesma função passou a ser coberta pela compra de Duração + Experiência Comprovada +
        // Evolução de Conjuração. Não reaproveite este id: um Hatsu salvo antes da remoção pode
        // tê-lo em h.efeitos, e reusar o número o transformaria em outro efeito silenciosamente.
        { id:'rm_e11', nome:"Vínculo Sustentado",        desc:"O Hatsu dura enquanto o usuário mantiver concentração e gastar 5% de aura a cada 2 rodadas. Para compartilhar sentidos, o gasto passa a ser por rodada.", req:"Nível 4", pn:1 },
        // ── Nível 5 ──────────────────────────────────────────────
        { id:'rm_e12', nome:"Aura Condensada",           desc:"O item armazena entre 5% e 25% da aura, escolhidos na compra, para liberar depois como impulso de dano ou de defesa (RD). Escala: 5% = 1d8, 10% = 1d10, 15% = 1d12, 20% = 2d6, 25% = 2d8. A aura é consumida no momento do uso.", req:"Nível 5", pn:1 },
        { id:'rm_e13', nome:"Forja Avançada",            desc:"Ao gastar uma ação bônus, a arma ganha +1d8 de dano. Um uso por rodada. Não é aumento de grau: é transformar a Ação Bônus em +1d8, e o benefício não se mantém.", req:"Nível 5", pn:1 },
        // ── Nível 6 ──────────────────────────────────────────────
        { id:'rm_e14', nome:"Forma Evoluída",            desc:"10 PV, +2 CA e uma Característica de Invocação adicional.", req:"Nível 6", pn:1 },
        { id:'rm_e15', nome:"Lugar secreto/Pique esconde", desc:"A Dimensão pode ser usada como um espaço de 12×12m com a composição (ambiente, aparência, mobília) que o usuário pré-definir.", req:"Nível 6 — Característica Dimensão", pn:1 },
        { id:'rm_e16', nome:"Invencível",                desc:"Não pode ser destruída ou desfeita a não ser pelo usuário ou pela duração. Adiciona temporariamente o valor máximo natural em 2 atributos. Requer consciência.", req:"Nível 6 + Restrições Específicas", pn:1,
          // A regra vivia só na prosa da desc, e por isso o app deixava comprar dano e rolar.
          // Agora ela é um CAMPO que o código lê (semDanoDireto) e um texto que o jogador
          // vê no (i), em vez de uma frase perdida no meio da descrição.
          nota:"Req. especial: o Hatsu não pode causar dano direto pelo usuário. Requer 2 Restrições Pesadas OU 1 Restrição Extrema.",
          semDanoDireto:true },
        // ── Nível 7 ──────────────────────────────────────────────
        { id:'rm_e17', nome:"Proativo",                  desc:"A Materialização pode realizar um ataque a mais no turno, consumindo reações do usuário.", req:"Nível 7", pn:1 },
        // ── Nível 8 ──────────────────────────────────────────────
        { id:'rm_e18', nome:"Encantamento Especializado", desc:"Escolhe uma das propriedades: Desarmar, Mortal ×3, Oculto/Finta.", req:"Nível 8", pn:1 },
        { id:'rm_e19', nome:"Fusão ou Divisão de Constructos", desc:"Ao fundir duas criaturas materializadas: +10 PV, unindo suas habilidades e +1 grau/passo em acerto ou dano. Ao dividir: -10 PV, -5 CA e -1 grau/passo em acerto ou dano.", req:"Nível 8 + Forjar Objeto, Arma ou Equipamento Conjurada(o) ou Golem de Aura", pn:1 },
        // ── Nível 11 ─────────────────────────────────────────────
        { id:'rm_e20', nome:"Constructo Apex",           desc:"Sua criatura ganha +1 Ação Principal e um efeito de outra categoria (respeitando a tabela de acesso).", req:"Nível 11", pn:1 },
        // ── Nível 12 ─────────────────────────────────────────────
        { id:'rm_e21', nome:"Relíquia Viva",             desc:"Artefato se torna permanente SEM custar aura por rodada, independente do tempo de duração ou concentração. Pode ser desfeito apenas ao ser destruído.", req:"Nível 12", pn:1 },
        // ── Conjuração com Alterações Físicas (via Aparências Enganam) ──
        { id:'rm_e22', nome:"Aparência por Partes",      desc:"Permite simular, imitar ou reproduzir até no máximo 3 características (voz, cor da pele, olhos, tamanho e peso da mesma categoria, cabelo, roupas e detalhes menores) de uma criatura qualquer ou objeto/material. Custo de aura +10% por categoria de tamanho acima do usuário.", req:"Nível 1 + Aparências Enganam + Interação Sensorial Simples sobre o alvo", pn:1 },
        { id:'rm_e23', nome:"Aparência Completa",        desc:"Permite simular, imitar ou reproduzir completamente a aparência de uma criatura qualquer ou objeto/material (da mesma categoria de tamanho). Custo de aura +10% por categoria de tamanho acima do usuário.", req:"Nível 5 + Aparências Enganam + Interação Sensorial Simples + Conhecimento do Alvo", pn:1 },
        { id:'rm_e24', nome:"Funções em Partes",         desc:"Permite simular, imitar ou reproduzir outras partes físicas (extras ou não) de uma criatura qualquer ou objeto/material por suas funções. Ex.: guelras para respirar embaixo d'água, asas para voar, braço que se transforma em corda. Custo de aura +10% por categoria de tamanho acima do usuário.", req:"Nível 1 + Aparências Enganam + conhecimento profundo das dimensões e propriedades (interações constantes/profundas ou algo específico como ferimento)", pn:1 },
        { id:'rm_e25', nome:"Funções Completas",         desc:"Permite simular, imitar ou reproduzir completamente funções de uma criatura qualquer ou objeto/material. Normalmente requer alteração na categoria de tamanho. Ex.: transformar-se em moto ou pequeno avião. Custo de aura +10% por categoria de tamanho acima do usuário.", req:"Nível 5 + Aparências Enganam + conhecimento profundo com interações profundas/constantes ou pontuais mas importantes (como um trauma)", pn:1 },
        { id:'rm_e26', nome:"Ben 10",                   desc:"A Materialização pode assumir os Atributos Físicos além das funções no caso de seres vivos.", req:"Nível 6 + Funções em Partes ou Funções Completas", pn:1 },
        { id:'rc_e1',  nome:"Invocar Criatura",        desc:"Invoca uma criatura pequena de aura (PV = 5 + CON, ataque 1d6). Controla com 1 ação por rodada",                       req:"Nível 1",  pn:1 },
        { id:'rc_e2',  nome:"Corpo Evoluído 1",        desc:"A criatura conjurada recebe +5 PV e +1 CA",                                                                              req:"Nível 1",  pn:1 },
        { id:'rc_e3',  nome:"Propriedade Natural",     desc:"A criatura recebe uma propriedade natural (veneno, fogo, gelo, elétrico...)",                                             req:"Nível 2",  pn:1 },
        { id:'rc_e4',  nome:"Criatura Independente",   desc:"A criatura pode se mover e agir por conta própria (movimento = SAB do usuário)",                                          req:"Nível 3",  pn:1 },
        { id:'rc_e5',  nome:"Corpo Evoluído 2",        desc:"+10 PV, +2 CA e uma Característica de Invocação adicional",                                                              req:"Nível 4 + Corpo Evoluído 1", pn:1 },
        { id:'rc_e6',  nome:"Escudo Vivo",             desc:"A criatura pode interromper ataques (Reação): absorve dano até seus PV",                                                 req:"Nível 4",  pn:1 },
        { id:'rc_e7',  nome:"Corpo Evoluído 3",        desc:"+10 PV, +2 CA e Característica de Invocação adicional",                                                                  req:"Nível 6 + Corpo Evoluído 2", pn:1 },
        { id:'rc_e8',  nome:"Ataque Autônomo",         desc:"A criatura realiza 1 Ataque por rodada usando INT do usuário",                                                            req:"Nível 6 + Criatura Independente", pn:1 },
        { id:'rc_e9',  nome:"Metamorfose Corporal",    desc:"Conjura partes de criatura no próprio corpo (membros, asas, armadura natural — 1d8 de dano)",                            req:"Nível 7",  pn:1 },
        { id:'rc_e10', nome:"Corpo Evoluído 4",        desc:"+15 PV, +2 CA e duas Características de Invocação adicionais",                                                           req:"Nível 8 + Corpo Evoluído 3", pn:1 },
        { id:'rc_e11', nome:"Criatura Complexa",       desc:"Conjura criatura senciente com atributos próprios baseados em INT do usuário",                                           req:"Nível 9",  pn:1 },
        { id:'rc_e12', nome:"Dimensão Viva",           desc:"Cria espaço dimensional ligado a uma criatura ou ser conjurado (abrigo ou armadilha)",                                  req:"Nível 10", pn:1 },
        { id:'rc_e13', nome:"Forma Suprema",           desc:"+20 PV, +3 CA, 2 Ataques extras e Invulnerabilidade a 1 tipo de dano",                                                   req:"Nível 12 + Corpo Evoluído 4", pn:1 },
      ]
    },

    // ─── ESPECIALIZAÇÃO ──────────────────────────────────
    'ESPECIALIZAÇÃO': {
      cor: '#00f0ff',
      attr_princ: '(PRE+INT+1)/2',
      attr_sec: 'SAB',
      graus: 'Alcance/Área | Dano | Duração | CD do TR | Redução de Custo',
      desc: 'Categoria única — habilidades completamente únicas que não se enquadram em nenhuma outra. A mais misteriosa e imprevisível.',
      restricoes: [
        { id:'re_l1', peso:'leve',    nome:"1x por Combate no Alvo",      desc:"Só pode usar contra o mesmo alvo 1x por combate",                    bnf:"Pode copiar um efeito geral extra da tabela de efeitos gerais" },
        { id:'re_l2', peso:'leve',    nome:"Nome Verdadeiro do Alvo",      desc:"Precisa conhecer o nome verdadeiro do alvo",                         bnf:"+2 Graus de Potência no Hatsu contra o alvo específico" },
        { id:'re_l3', peso:'leve',    nome:"Terreno Específico",           desc:"Só ativa em terreno específico predeterminado",                      bnf:"+1 Grau de Potência no Hatsu" },
        { id:'re_m1', peso:'moderada',nome:"Alvo Único",                   desc:"Não funciona com múltiplos alvos",                                   bnf:"Pode aplicar uma condição secundária ao alvo" },
        { id:'re_m2', peso:'moderada',nome:"Só Após Falhar Antes",         desc:"Só ativa após ter falhado anteriormente com o Hatsu",                bnf:"Se ativar, o Hatsu ignora resistências" },
        { id:'re_m3', peso:'moderada',nome:"Requer Aura de Aliado",        desc:"Requer aura de outro aliado para ativar",                            bnf:"+1 efeito temporário da categoria do aliado (se ele colaborar voluntariamente)" },
        { id:'re_p1', peso:'pesada',  nome:"Inconsciente Após Uso",        desc:"Fica inconsciente (ou perde controle do corpo) durante ou após uso", bnf:"Aplica 2 efeitos simultâneos de categorias diferentes ou gerais" },
        { id:'re_p2', peso:'pesada',  nome:"Uso Único por Sessão",         desc:"Uso único por sessão de jogo",                                       bnf:"+2 Graus de Potência no Hatsu" },
        { id:'re_p3', peso:'pesada',  nome:"Esquece o Hatsu",              desc:"Esquece o Hatsu por 1 dia (sessão participada) após uso",            bnf:"O efeito é considerado 'Irrefutável' — sem resistência possível" },
      ],
      efeitos: [
        { id:'re_e2',  nome:"Combinação Perigosa",     desc:"Selecione até 3 efeitos de até 3 categorias diferentes num mesmo Hatsu (observando pré-requisitos). Escolhas extras adicionam +1 efeito.", req:"Nível 1", pn:1, nota:"Deve ser usado com criatividade, para de fato criar algo NOVO.\n\nEscolher o efeito só para comprar 3 efeitos com 1 P.N, ou juntar efeitos que fazem coisas parecidas para \"combinar\" e aumentar o poder, não é criar algo novo — e portanto não é este efeito." },
        { id:'re_e3',  nome:"Mente Aberta",            desc:"Escolha um dos efeitos da tabela de Memórias (Acesso Liberado, Acesso Profundo, Tribo de 3 Olhos, Grande Roteirista).",                   req:"Nível 1", pn:1 },
        { id:'re_e17', nome:"Oráculo",                 desc:"Escolha um dos efeitos da tabela de Previsões e Clarividência (Vidente, Profeta, Cego de Tebas, Joia do Tempo, Olho de Agamoto).",        req:"Nível 1", pn:1 },
        { id:'re_e16', nome:"Controle do Tempo",       desc:"Escolha um dos efeitos da tabela de Fluxo Temporal (Visões da Raven, Cronos, Senhor do Tempo, Kairós…) ou Tempo de Vida.",               req:"Nível 1", pn:1 },
        { id:'re_e18', nome:"Refração de Aura",        desc:"Ao ser alvo de Hatsu com dano, gasta uma Reação para desviar 50% do dano para outro alvo próximo (até 3m).",                              req:"Nível 1", pn:1 },
        { id:'re_e6',  nome:"Ajuste Improvisado",      desc:"Usa temporariamente um efeito específico de outra categoria por 1 rodada. Cada nova escolha: +1 rodada de duração.",                      req:"Nível 1", pn:1 },
        { id:'re_e14', nome:"Imitação Temporária",     desc:"Copia um Hatsu para 1 uso 'descartável' ao sofrê-lo ou compreendê-lo. Novo uso libera o espaço. Escolhas extras +1 espaço ou +1 uso.",   req:"Nível 1", pn:1 },
        { id:'re_e5',  nome:"Afinidade Temporária",    desc:"Considere-se pertencente a outra categoria para um único Hatsu e crie-o seguindo essa regra (facilita acesso a Transmutação e Emissão).", req:"Nível 1", pn:1 },
        { id:'re_e1',  nome:"Necromancia",             desc:"Desperta alvo morto (consciência e memória) por 1 rodada para interrogatório sem TR. Para manipular, usa efeitos de Manipulação.",        req:"Nível 1", pn:1 },
        { id:'re_e12', nome:"Forçar Destino",          desc:"Role 1d20 e guarde o número. Substitui qualquer rolagem sua ou de inimigo (1x/dia). Escolhas extras: +usos até proficiência.",            req:"Nível 2", pn:1 },
        { id:'re_e7',  nome:"Corrupção de Aura",       desc:"Seus danos com aura pura causam dano de sanidade com limite de 1/2 nível (mín. 1) +1 de dano máximo por rodada.",                        req:"Nível 3", pn:1 },
        { id:'re_e19', nome:"Reprodução Imperfeita",   desc:"Copia permanentemente um Hatsu com penalidade de −1d6 no dano/cura OU −2 em TRs, CDs, Acertos e Efeitos. Escolhas extras: +1 Hatsu.",   req:"Nível 3 + Imitação Temporária", pn:1 },
        { id:'re_e20', nome:"Tomar Efeito Extra",      desc:"Receba 2 efeitos gerais adicionais OU repita um efeito no mesmo nível (máx. 2 usos).",                                                    req:"Nível 3", pn:1 },
        { id:'re_e8',  nome:"Destino Vinculado",       desc:"Quando sofre um efeito externo de outro Hatsu, o alvo sob efeito do seu Hatsu também sofre o mesmo efeito.",                              req:"Nível 4", pn:1 },
        { id:'re_e10', nome:"Empréstimo",              desc:"Por contrato verbal ou textual selado em Nen, empresta ou recebe emprestado 1 Hatsu. O Hatsu mantém efeitos e restrições do momento.",    req:"Nível 5", pn:1 },
        { id:'re_e11', nome:"Falsificação de Aura",    desc:"Sua aura simula outra categoria, recebendo benefícios nos princípios e técnicas de Nen. Escolhas extras: +1 categoria diferente.",        req:"Nível 5", pn:1 },
        { id:'re_e21', nome:"Palavra Proibida",        desc:"Ao ser afetado (TR de PRE) o alvo fica impedido de usar um Hatsu que você tenha visto.",                                                  req:"Nível 5", pn:1 },
        { id:'re_e13', nome:"Ignorar Limites de Duração/Alcance/Área (1x/dia)",         desc:"Excede em 3 graus/passos os limites de Duração, Alcance ou Área do Hatsu (1x/dia). Escolhas extras: +usos (máx. proficiência) ou +1 característica.", req:"Nível 7", pn:1 },
        { id:'re_e15', nome:"Resultado Efetivo",       desc:"Copia permanentemente uma característica (alcance, dano, ativação ou duração) no estado máximo de 1 Hatsu sofrido ou compreendido.",      req:"Nível 10", pn:1 },
        { id:'re_e9',  nome:"Drenar Aura",             desc:"O Hatsu pode drenar 5% da aura de um alvo ao contato físico direto.",                                                                     req:"Nível 12", pn:1 },
      ]
    },

    // ─── MANIPULAÇÃO ─────────────────────────────────────
    'MANIPULAÇÃO': {
      cor: '#9ca3af',
      attr_princ: 'PRE (pessoas) / INT (objetos)',
      attr_sec: 'DES',
      graus: 'Alcance/Área | Número de Alvos | Duração | CD do TR | Redução de Custo',
      desc: 'Controlar seres vivos ou objetos inanimados. Manipuladores são analíticos e tendem a seguir regras rígidas.',
      restricoes: [
        { id:'rma_l1', peso:'leve',    nome:"Alvos Tocados",              desc:"Só funciona com alvos tocados",                                      bnf:"+1 na CD de resistência do alvo" },
        { id:'rma_l2', peso:'leve',    nome:"Dano Quebra o Efeito",       desc:"Perde o efeito se o alvo sofrer dano",                               bnf:"A manipulação dura +1 rodada" },
        { id:'rma_l3', peso:'leve',    nome:"Contato Visual Contínuo",    desc:"Requer contato visual contínuo com o alvo",                          bnf:"O alvo age com vantagem na primeira rodada sob controle" },
        { id:'rma_m1', peso:'moderada',nome:"1 Objeto/Alvo por Vez",      desc:"Só pode controlar 1 objeto/alvo por vez",                            bnf:"O objeto/ser controlado pode realizar 1 ação bônus extra em seu turno" },
        { id:'rma_m2', peso:'moderada',nome:"Zetsu Interrompe",           desc:"Hatsu interrompe ou falha em alvos quando ativam Zetsu",             bnf:"Alvo controlado sofre -2 em sanidade por rodada enquanto durar ou adiciona +2 em jogadas a favor do manipulador" },
        { id:'rma_m3', peso:'moderada',nome:"Imune por 5 Rodadas",        desc:"Alvo fica imune por 5 rodadas ao superar o TR",                      bnf:"+2 Grau/Passo na CD do TR" },
        { id:'rma_p1', peso:'pesada',  nome:"+10% Aura por Rodada",       desc:"Custa +10% de aura por rodada",                                      bnf:"+5 Grau/Passo na CD do TR" },
        { id:'rma_p2', peso:'pesada',  nome:"Mover Quebra o Efeito",      desc:"O usuário se mover (mesmo que obrigado) quebra o efeito",            bnf:"A manipulação ignora imunidade do alvo" },
        { id:'rma_p3', peso:'pesada',  nome:"Desorientado se Quebrar",    desc:"Fica Desorientado se o controle for quebrado",                       bnf:"Se o alvo for afetado novamente e falhar, o efeito se ativa automaticamente sem novo gasto de aura" },
      ],
      efeitos: [
        { id:'ma_e1',  nome:"Controle Simples de Objetos (C.S.O)", desc:"Controla até 2 objetos pequenos ou porções de matéria em posse do usuário. Ação principal, dura pela duração", req:"Nível 1 — INT ou SAB 3+", pn:1 },
        { id:'ma_e2',  nome:"Controle Simples de Criaturas (C.S.C)", desc:"Emite comando verbal que o alvo tenta obedecer. Novo comando como ação bônus. Não força Hatsus", req:"Nível 1 — requer TR", pn:1 },
        { id:'ma_e3',  nome:"Distorção Sensorial",   desc:"Alvo sofre condição: Cego, Surdo, Mudo ou Anosmico (sem olfato)",                   req:"Nível 1 — C.S.C", pn:1 },
        { id:'ma_e4',  nome:"Marcar Vontade",        desc:"Marca 1 alvo mentalmente para ter 1 uso de vantagem ou desvantagem em manipulações", req:"Nível 1 — C.S.C", pn:1 },
        { id:'ma_e5',  nome:"Comando Paralelo",      desc:"Dá comandos individuais simultâneos a objetos manipulados (ações especiais — AE)",   req:"Nível 2 — SAB ou INT 3+ e C.S.O", pn:1 },
        { id:'ma_e6',  nome:"Jogos Mentais",         desc:"Aplica 1 ilusão simples (até tamanho médio). Em combate: Furtivo no alvo e/ou Oculto a objetos/armas", req:"Nível 2", pn:1 },
        { id:'ma_e7',  nome:"Mente Frágil",          desc:"Alvo sofre condição Fragilizado, Desorientado ou perde Sanidade — o valor é o dano de sanidade que o próprio Hatsu já causa (Flagelo da Mente e afins), respeitando o teto do nível", req:"Nível 3 — C.S.C", pn:1 },
        { id:'ma_e8',  nome:"Ordem Forçada Sutil",   desc:"Comandos passam a ser mentais, permitindo comandar reações fora do turno do usuário", req:"Nível 4 — PRE 3+ e C.S.C ou C.S.O", pn:1 },
        { id:'ma_e9',  nome:"Encanto de Aura",       desc:"Alvo passa a considerá-lo como aliado",                                              req:"Nível 5 — PRE 4+ e C.S.C", pn:1 },
        { id:'ma_e10', nome:"Fadiga Induzida",        desc:"Alvo sofre condição: Abalado, Condenado, Enjoado ou Desorientado",                   req:"Nível 5 — C.S.C", pn:1 },
        { id:'ma_e11', nome:"Marionete", desc:"a) Controla o corpo do alvo como se o possuísse ou b) Controla como espectador (Controle Remoto). Usar aura com o corpo possuído (princípios, técnicas ou Hatsus) custa 5 de Sanidade do manipulador, a cada uso", req:"Nível 5 — C.S.C", pn:1 },
        { id:'ma_e12', nome:"Intensidade Temporal",  desc:"Gasta +10% de aura por carga para estender a manipulação para 1min em combate ou 2h fora dele; cada carga sobe mais um grau nessa escala. Esse gasto NÃO é reduzido por restrições", req:"Nível 7", pn:1 },
        { id:'ma_e13', nome:"Marionete Improvisada", desc:"Une até 2 objetos manipulados para agirem como criatura média com turno próprio",     req:"Nível 7 — C.S.O", pn:1 },
        { id:'ma_e14', nome:"Tamanho não é documento", desc:"Aplica C.S.O a 1 objeto médio",                                                    req:"Nível 7 — C.S.O", pn:1 },
        { id:'ma_e15', nome:"Controle Superior",     desc:"+1 novo comando aos objetos e +1 em Testes ou Ataques (+5 no máximo)",                req:"Nível 8 — Comando Paralelo", pn:1 },
        { id:'ma_e16', nome:"Marionete Tática",      desc:"Escolha 2 Características da Tabela de Materializações entre: Carapaça/Armadura, Curandeira, Defensor, Destruidor, Dimensão, Movimento Variável ou Robustez", req:"Nível 8 — Marionete Improvisada", pn:1 },
        { id:'ma_e17', nome:"Supressão da Personalidade", desc:"Impede o uso de reações e Hatsus do alvo",                                     req:"Nível 10 — PRE 5+", pn:1 },
        { id:'ma_e18', nome:"Toy Story",             desc:"Controle completo de um alvo (incluindo Hatsu) ou objeto, independente do tamanho",  req:"Nível 12 — Marionete ou Controle Superior", pn:1 },
      ]
    },

    // ─── EMISSÃO ─────────────────────────────────────────
    'EMISSÃO': {
      cor: '#ffe600',
      attr_princ: 'DES',
      attr_sec: 'FOR / INT',
      graus: 'Acerto | Alcance/Área | Dano | Duração | Redução de Custo',
      desc: 'Destacar a aura do corpo e projetá-la a distâncias. Emissores são impulsivos, impacientes e de pavio curto.',
      restricoes: [
        { id:'em_l1', peso:'leve',    nome:"Linha Reta Apenas",           desc:"Só pode ser lançado em linha reta",                                  bnf:"Aumenta +4 Grau/Passo de Alcance (6m)" },
        { id:'em_l2', peso:'leve',    nome:"Sem Movimento no Turno",      desc:"Não pode se mover no turno",                                        bnf:"Ignora cobertura total (atravessa barreiras)" },
        { id:'em_l3', peso:'leve',    nome:"Obstáculos Bloqueiam",        desc:"Obstáculos bloqueiam automaticamente",                               bnf:"O Hatsu causa dano dobrado em objetos (Arma de Cerco)" },
        { id:'em_m1', peso:'moderada',nome:"Atraso de 1 Rodada",         desc:"Tem atraso de 1 rodada para ativação do Hatsu",                      bnf:"Pode redirecionar quando errar 1x por combate (sem ação necessária)" },
        { id:'em_m2', peso:'moderada',nome:"Distância Reduzida ao Mover", desc:"Distância reduzida à metade se o usuário se mover (incluindo reações)", bnf:"+1 Grau de Potência" },
        { id:'em_m3', peso:'moderada',nome:"-2 CA Durante o Uso",         desc:"Usuário sofre -2 CA durante o uso do Hatsu",                        bnf:"Alvo sofre desvantagem no teste de resistência" },
        { id:'em_p1', peso:'pesada',  nome:"Só com Aura Cheia",           desc:"Só pode ser usado com aura cheia",                                  bnf:"O Hatsu ignora resistência física e de energia" },
        { id:'em_p2', peso:'pesada',  nome:"Imóvel Após Uso",             desc:"Fica Imóvel após uso",                                               bnf:"Pode repetir o ataque 1x por combate se errar (com metade do custo de aura)" },
        { id:'em_p3', peso:'pesada',  nome:"Ricochete em Aliado",         desc:"Ricocheteia em aliado se errar",                                    bnf:"Acerto automático contra alvo Desprevenido" },
      ],
      efeitos: [
        { id:'em_e1',  nome:"Aura Viva",              desc:"Cria até 2 massas de aura com turno em combate: a) Portais (indestrutiveis por padrão) ou b) Criaturas/Objetos médios (CA 10, PV 1d6 cheio, dano 1d6). Constructos rolam 1d20 cru de iniciativa e usam o acerto do usuário", req:"Nível 1", pn:1 },
        { id:'em_e2',  nome:"Distância Segura",       desc:"Adiciona 4 Grau/Passo de Alcance (6m) ou 2 Grau/Passo de Área (3m)",                    req:"Nível 1", pn:1 },
        { id:'em_e3',  nome:"Plano Avançado (Detonador)", desc:"Aplica 'marca' prévia (restrição de ativação, 5% aura). Não conta no tempo ou duração do Hatsu", req:"Nível 1", pn:1 },
        { id:'em_e4',  nome:"Projétil de Aura",       desc:"Desprende aura em projétil de aura pura, balístico. Hatsu hostil inicia em 2d6; suporte e demais tipos iniciam em 1d8. Alternativa: cria munições para armas (5% de aura por carga)", req:"Nível 1", pn:1 },
        { id:'em_e5',  nome:"Transporte Abstrato",    desc:"Transfere informações ou sensações/condições ou efeitos (dano) a algo/alguém vinculado", req:"Nível 1", pn:1 },
        { id:'em_e6',  nome:"Transporte de Cargas",   desc:"Transporta a si e/ou alvos e objetos marcados ou na área/alcance, cada um com no máximo 3x seu peso ou tamanho, para 3m (mínimo). Dobro em metros gastando toda a ação de movimento", req:"Nível 1", pn:1 },
        { id:'em_e7',  nome:"Empurrar e Puxar",       desc:"Marca de aura ou ataque permite empurrar ou puxar o alvo em 3m",                         req:"Nível 2", pn:1 },
        { id:'em_e8',  nome:"Stalker",                desc:"Marca alvo e localiza-o por 1h ou 100m ou +1 para encontrar/acertar (máx. +3)",           req:"Nível 2", pn:1 },
        { id:'em_e9',  nome:"Troca Estratégica",      desc:"Gasta 1 reação para trocar de lugar com constructo de aura ou ALVO marcado. Já embute o gasto da reação: não exige Reação Ofensiva/Defensiva", req:"Nível 2 — Aura Viva ou Plano Avançado", pn:1 },
        { id:'em_e10', nome:"Reformar Constructo",    desc:"Divide constructo em duas entidades menores ou reconstrói um destruído (metade dos PVs)", req:"Nível 3", pn:1 },
        { id:'em_e11', nome:"Unificação de Constructos", desc:"Dois ou mais constructos se fundem em um único ser maior até o fim do combate (soma PVs ou DANO). Se forem só de Emissão, o dano ganha a propriedade Mortal", req:"Nível 3 — Aura Viva", pn:1 },
        { id:'em_e12', nome:"Ancoragem",              desc:"Não pode ser movido por meios físicos. Também prende objeto no espaço (como flutuando)",  req:"Nível 4", pn:1 },
        { id:'em_e13', nome:"Lugar Marcado",          desc:"Aplica Ren em local/alvo (5%), marcando para teletransporte independente da distância",   req:"Nível 4", pn:1 },
        { id:'em_e14', nome:"Expansão de Domínio",    desc:"Adiciona ÁREA em cone, círculo, cilindro ou linha: a) 6m (4 Grau/Passo) quando o Hatsu não possui alcance além de toque, partindo de si ou de uma marca; ou b) 3m (2 Grau/Passo) quando já possui alcance", req:"Nível 5", pn:1 },
        { id:'em_e15', nome:"Mira Concentrada",       desc:"Vantagem no próximo ataque a distância com Hatsu a cada 10% de aura gasto (não redutível)", req:"Nível 5", pn:1 },
        { id:'em_e16', nome:"Mira Guiada",            desc:"Projétil contorna/atravessa obstáculos simples e alvos estáticos no caminho",             req:"Nível 5 — SAB 3+ e Projétil de Aura", pn:1 },
        { id:'em_e17', nome:"Troca Dimensional",      desc:"Troca de lugar com aliado, portal ou marca",                                              req:"Nível 6", pn:1 },
        { id:'em_e18', nome:"Núcleo Vinculante",      desc:"Constructo canaliza aura para amplificar ataque/defesa, sacrificando-se. Absorve ou Aumenta dano de acordo com PV restante", req:"Nível 8 — Aura Viva", pn:1 },
        { id:'em_e19', nome:"Espaço Reverso",         desc:"Rebate ataque de aura ou Hatsu com dano de volta ao alvo (1x/combate). Sem Reação Ofensiva/Defensiva, só funciona se o atacante mirar alvo/área já sob o efeito",                   req:"Nível 8 — SAB 5+", pn:1 },
        { id:'em_e20', nome:"Disparo Potente",        desc:"Aumenta dano em +2d6 e +12 Grau/Passo de Alcance ou +12 Grau/Passo de Área (18m)",       req:"Nível 10 — Projétil de Aura ou Rajada Canalizada", pn:1 },
        { id:'em_e21', nome:"Tão Tão Distante",       desc:"Depois de TODOS os cálculos de efeitos, dobra o alcance ou a área do Hatsu, ou muda de categoria (metros→km)", req:"Nível 10 — a segunda opção exige 2 Restrições Pesadas ou 1 Extrema", pn:1 },
      ]
    },

  } // fim categorias
}; // fim HATSU_DB
// Alias para compatibilidade retroativa: hatsus salvos com classe='CONJURAÇÃO' usam MATERIALIZAÇÃO
window.HATSU_DB.categorias['CONJURAÇÃO'] = window.HATSU_DB.categorias['MATERIALIZAÇÃO'];

// ── Dedup CONJURAÇÃO → MATERIALIZAÇÃO (restrições de categoria) ──────────────
// As 9 restrições rc_* saíram do banco por serem duplicatas exatas das rm_*. Hatsus
// já salvos no Supabase guardam o ID CRU em h.restricoes, então sem esta tabela a
// restrição simplesmente desapareceria da ficha — levando com ela o desconto de aura
// e os graus de potência que o jogador pagou. migrarRestricoesConjuracao() em
// sheet.js consome este mapa uma única vez por personagem.
window.ID_DEDUP_CONJURACAO = {
    'rc_l1': 'rm_l1',   // Vínculo de Alcance        → Alcance Máximo 6m
    'rc_l2': 'rm_l2',   // Criatura Pacífica         → Sem Dano Direto
    'rc_l3': 'rm_l3',   // Uma Invocação por Combate → 1 Item por Combate
    'rc_m1': 'rm_m1',   // Sustento de Aura          → 5% de Aura por Rodada
    'rc_m2': 'rm_m2',   // Vínculo de Alma           → Dano ao Destruir
    'rc_m3': 'rm_m3',   // Ritual de Invocação       → Local Fixo ou Calmo
    'rc_p1': 'rm_p1',   // Concentração Total        → Perde Ação Principal
    'rc_p2': 'rm_p2',   // Criatura Incontrolável    → Conjuração Controlável
    'rc_p3': 'rm_p3',   // Sacrifício Ritual         → Componentes Materiais
};


// ── ri_e29 "Dano Fragilizante" (Reforço) ─────────────────────────────────────
// "Um dano causado superior a 20 por ataque pode: a) reduzir a durabilidade da
//  armadura do alvo em 3; b) aplicar −2 nos ataques do oponente; c) aplicar −2
//  em reações defensivas."
//
// A escolha é NA COMPRA, e o efeito é repetível: comprando a+b+c o jogador recebe
// os três ao mesmo tempo quando o dano passa de 20. Comprar a MESMA opção de novo
// ACUMULA linearmente — duas compras de "−2 nos ataques" valem −4.
//
// Guarda o `id`, não o rótulo: a frase é longa e qualquer ajuste de texto no livro
// quebraria as escolhas já salvas. O `base` fica aqui para a escala ser calculada
// em um lugar só, em vez de extraída do texto.
window.DANO_FRAGILIZANTE_OPCOES = [
    { id: 'df_armadura', base: 3, alvo: 'na durabilidade da armadura do alvo',
      rotulo: '−3 na durabilidade da armadura do alvo' },
    { id: 'df_ataques',  base: 2, alvo: 'nos ataques do oponente',
      rotulo: '−2 nos ataques do oponente' },
    { id: 'df_reacoes',  base: 2, alvo: 'em reações defensivas',
      rotulo: '−2 em reações defensivas' },
];

window.danoFragilizantePorId = function (id) {
    return (window.DANO_FRAGILIZANTE_OPCOES || []).filter(function (o) { return o.id === id; })[0] || null;
};

window.chaveDanoFragilizante = function (i) { return i > 0 ? ('ri_e29#' + i) : 'ri_e29'; };

// O que o Dano Fragilizante aplica neste Hatsu, já somado:
// [{ opcao, vezes, total }] — uma entrada por opção escolhida, com o total acumulado.
// Aceita o Hatsu salvo (h.efeitos) e o rascunho do criador (hb.eg + hb.ec).
window.bonusDanoFragilizante = function (h) {
    const ids = Array.isArray((h || {}).efeitos) ? h.efeitos : [].concat((h || {}).eg || [], (h || {}).ec || []);
    const compras = ids.filter(function (id) { return id === 'ri_e29'; }).length;
    const sc = (h || {}).specialChoices || {};
    const vezes = {};
    for (let i = 0; i < compras; i++) {
        const v = sc[window.chaveDanoFragilizante(i)];
        if (v) vezes[v] = (vezes[v] || 0) + 1;
    }
    const out = [];
    (window.DANO_FRAGILIZANTE_OPCOES || []).forEach(function (o) {
        const n = vezes[o.id] || 0;
        if (n > 0) out.push({ opcao: o, vezes: n, total: o.base * n });
    });
    return out;
};


// ── ri_e30 "Potencial Liberado" (Reforço) ────────────────────────────────────
// "Escolha um efeito da tabela de Potencial Liberado POR P.N GASTO neste efeito.
//  Comprar o MESMO efeito da tabela aumenta seu grau/passo."
//
// Então: ri_e30 é repetível e cada compra (1 P.N) vale uma escolha. Escolher a
// MESMA linha duas vezes não dá duas cópias do benefício — sobe um grau/passo.
// Chaves por compra: 'ri_e30', 'ri_e30#1', 'ri_e30#2'… (padrão de rm_e2/eg15/ri_e1).
//
// As tabelas não existiam no app, então o efeito apontava para o nada. São duas:
// Físico (por parte do corpo) e Sentidos. Linhas com duas variantes nomeadas no
// livro (Troglodita × Cirurgião, Velocista × Ágil, Toph × "Hum, nem doeu",
// Olfato Aguçado × Apotecário) viraram duas opções próprias, porque é assim que
// se escolhe: uma por P.N.
//
// `aplica.grandeza` decide o que a recompra faz:
//   'atributo' | 'deslocamento' | 'reacoes'  → sobe pelo `passo` a cada recompra
//   'fixo'                                   → NÃO melhora (vantagem, imunidade,
//                                              sentido, alcance dobrado). Recomprar
//                                              não dá nada, e o app avisa.
// `base` é o valor da 1ª compra (o do livro) e `passo` o que cada recompra soma.
// POTENCIAL_LIBERADO_PASSO saiu em 29/10: o passo real vem do `aplica.passo` de cada
// entrada, e conferindo as 6 entradas uma a uma nenhuma divergia do mapa. Duas fontes
// para o mesmo número só criam chance de uma envelhecer.
window.POTENCIAL_LIBERADO_FISICO = [
    { id: 'pl_torso',      parte: 'Torso (Tronco)', variante: '',
      efeito: 'Adicione +2 ao seu bônus de Constituição',
      aplica: { grandeza: 'atributo', attr: 'CON', base: 2, passo: 1 } },
    { id: 'pl_braco_for',  parte: 'Mãos/Braços',    variante: 'Troglodita',
      efeito: 'Adicione +2 ao seu bônus de Força (acerto e dano físico)',
      aplica: { grandeza: 'atributo', attr: 'FOR', base: 2, passo: 1 } },
    { id: 'pl_braco_des',  parte: 'Mãos/Braços',    variante: 'Cirurgião',
      efeito: 'Adicione +2 ao seu bônus de Destreza (acerto e dano físico)',
      aplica: { grandeza: 'atributo', attr: 'DES', base: 2, passo: 1 } },
    { id: 'pl_perna_desl', parte: 'Pernas',         variante: 'Velocista',
      efeito: 'Adicione +3m em seu deslocamento',
      aplica: { grandeza: 'deslocamento', base: 3, passo: 1.5 } },
    { id: 'pl_perna_rea',  parte: 'Pernas',         variante: 'Ágil',
      efeito: 'Adicione +2 aos resultados das reações',
      aplica: { grandeza: 'reacoes', base: 2, passo: 1 } },
    { id: 'pl_cabeca',     parte: 'Cabeça',         variante: '',
      efeito: 'Vantagem contra efeitos que o deixem atordoado',
      aplica: { grandeza: 'fixo' } },
];

window.POTENCIAL_LIBERADO_SENTIDOS = [
    { id: 'pl_tato_sismico', parte: 'Tato',           variante: 'Toph',
      efeito: 'Adquire sentido sísmico ("enxerga" formas físicas pelas vibrações)',
      aplica: { grandeza: 'fixo' } },
    { id: 'pl_tato_dor',     parte: 'Tato',           variante: '"Hum, nem doeu"',
      efeito: 'Imunidade à redução de sanidade por efeito de dor física (como em torturas)',
      aplica: { grandeza: 'fixo' } },
    // Único bônus de atributo CONDICIONAL da tabela: vale só em fala e socialização,
    // então sobe de grau como os outros mas não entra na soma geral do atributo.
    { id: 'pl_paladar',      parte: 'Paladar/Dicção', variante: '',
      efeito: 'Adicione +2 ao seu bônus de Presença envolvendo fala e socialização',
      aplica: { grandeza: 'atributo', attr: 'PRE', base: 2, passo: 1, condicao: 'fala e socialização' } },
    { id: 'pl_olfato_furt',  parte: 'Olfato',         variante: 'Olfato Aguçado',
      efeito: 'Vantagem para perceber inimigos em furtividade baseado em olfato',
      aplica: { grandeza: 'fixo' } },
    { id: 'pl_olfato_venen', parte: 'Olfato',         variante: 'Apotecário',
      efeito: 'Vantagem para identificar venenos e substâncias perigosas',
      aplica: { grandeza: 'fixo' } },
    // As duas linhas de Visão são as únicas sem nome de variante no livro (as
    // células a) e b) estão vazias, enquanto Tato/Pernas/Olfato têm Toph,
    // Velocista, Apotecário etc.). Ficam com os marcadores a)/b) do livro para
    // não aparecerem idênticas na lista de escolha.
    { id: 'pl_visao_furt',   parte: 'Visão',          variante: 'a)',
      efeito: 'Vantagem para perceber inimigos baseado em visão',
      aplica: { grandeza: 'fixo' } },
    { id: 'pl_visao_alc',    parte: 'Visão',          variante: 'b)',
      efeito: 'Dobra o alcance de acerto com armas à distância sem penalidade',
      aplica: { grandeza: 'fixo' } },
    { id: 'pl_audicao',      parte: 'Audição',        variante: 'Audição Aguçada',
      efeito: 'Vantagem para perceber inimigos em furtividade baseado em audição',
      aplica: { grandeza: 'fixo' } },
];

// As 14 opções numa lista só, com o grupo marcado — é o que o picker consome.
window.potencialLiberadoTodos = function () {
    return [].concat(
        (window.POTENCIAL_LIBERADO_FISICO || []).map(function (o) { return Object.assign({ grupo: 'Físico' }, o); }),
        (window.POTENCIAL_LIBERADO_SENTIDOS || []).map(function (o) { return Object.assign({ grupo: 'Sentidos' }, o); })
    );
};

window.potencialLiberadoPorId = function (id) {
    return (window.potencialLiberadoTodos() || []).filter(function (o) { return o.id === id; })[0] || null;
};

// Rótulo curto: "Mãos/Braços — Troglodita" ou "Cabeça".
window.rotuloPotencialLiberado = function (o) {
    if (!o) return '';
    return o.parte + (o.variante ? ' — ' + o.variante : '');
};

// Recomprar melhora? Falso para vantagem, imunidade, sentido e alcance dobrado —
// aí o app avisa em vez de deixar o jogador gastar P.N em nada.
window.potencialLiberadoMelhora = function (o) {
    return !!(o && o.aplica && o.aplica.grandeza !== 'fixo');
};

// Valor da opção quando escolhida `vezes` vezes: base na 1ª, +passo em cada recompra.
window.valorPotencialLiberado = function (o, vezes) {
    if (!window.potencialLiberadoMelhora(o)) return null;
    const n = Math.max(1, parseInt(vezes) || 1);
    return o.aplica.base + o.aplica.passo * (n - 1);
};

// Quantas vezes cada opção foi escolhida neste Hatsu: { pl_torso: 2, pl_cabeca: 1 }.
// Aceita o Hatsu salvo (h.efeitos) e o rascunho do criador (hb.eg + hb.ec).
window.chavePotencialLiberado = function (i) { return i > 0 ? ('ri_e30#' + i) : 'ri_e30'; };
window.escolhasPotencialLiberado = function (h) {
    const ids = Array.isArray((h || {}).efeitos) ? h.efeitos : [].concat((h || {}).eg || [], (h || {}).ec || []);
    const compras = ids.filter(function (id) { return id === 'ri_e30'; }).length;
    const sc = (h || {}).specialChoices || {};
    const out = {};
    for (let i = 0; i < compras; i++) {
        const v = sc[window.chavePotencialLiberado(i)];
        if (v) out[v] = (out[v] || 0) + 1;
    }
    return out;
};

// O que o Potencial Liberado concede, já somado e pronto para entrar em cálculo.
// attrBonus  — soma geral de atributo (NÃO inclui o condicional do Paladar/Dicção)
// condicionais — bônus que valem só em certa situação, listados à parte
// deslocamento / resultadoReacoes — números
// fixos — os benefícios sem número, para exibir
window.bonusPotencialLiberado = function (h) {
    const esc = window.escolhasPotencialLiberado(h);
    const out = { attrBonus: {}, condicionais: [], deslocamento: 0, resultadoReacoes: 0, fixos: [] };
    Object.keys(esc).forEach(function (id) {
        const o = window.potencialLiberadoPorId(id);
        if (!o) return;
        const vezes = esc[id];
        if (!window.potencialLiberadoMelhora(o)) { out.fixos.push({ opcao: o, vezes: vezes }); return; }
        const v = window.valorPotencialLiberado(o, vezes);
        const a = o.aplica;
        if (a.grandeza === 'atributo') {
            if (a.condicao) out.condicionais.push({ opcao: o, attr: a.attr, valor: v, condicao: a.condicao, vezes: vezes });
            else out.attrBonus[a.attr] = (out.attrBonus[a.attr] || 0) + v;
        } else if (a.grandeza === 'deslocamento') {
            out.deslocamento += v;
        } else if (a.grandeza === 'reacoes') {
            out.resultadoReacoes += v;
        }
    });
    return out;
};


// ── rm_e7 "Cópia Perfeita" ───────────────────────────────────────────────────
// Copia um objeto OU criatura marcado por restrições, com TODAS as propriedades
// originais EXCETO Dano, CA e PV. O livro fecha a regra assim: "Se esses três não
// forem comprados por efeitos, valem: Dano 1d8, CA 10 e PV = nível do usuário + 10."
// Então a pergunta que decide cada um dos três é só uma: o Hatsu comprou um efeito
// (ou restrição) que concede aquilo? Se comprou, vale o valor do Hatsu/Constructo;
// se não, vale o padrão do livro.
// Chave do picker por cópia: 'rm_e7', 'rm_e7#1'… (rm_e7 é repetível).
window.chaveCopiaPerfeita = function (i) { return i > 0 ? ('rm_e7#' + i) : 'rm_e7'; };

window.COPIA_PERFEITA_PADRAO = { dano: '1d8', ca: 10, pvBonus: 10 };

// OBJETO e CRIATURA não copiam a mesma coisa — a diferença é do efeito, não errata:
//
//   Objeto/arma simples: "copia tipo e natureza de dano, alcance, área,
//     durabilidade do material, PV, tamanho (espaço/peso) e resistências".
//     → O PV É COPIADO (vem da tabela tamanho × durabilidade, que é a mesma coisa
//       que "durabilidade do material, PV, tamanho").
//     → De dano copia-se o TIPO e a NATUREZA, não o valor.
//     → CA não está na lista: fica no mínimo ou no comprado.
//
//   Criatura: "copia tudo da ficha, exceto Dano, CA e PV".
//     → Os três no mínimo (nota do dicionário) ou no comprado.
//
// PV de objeto copiado: a mesma tabela do constructo, porque é a mesma pergunta
// (que tamanho, e quão durável é o material).
window.pvObjetoCopiado = function (tamanho, durabilidade) {
    const t = (window.CONSTRUCTO_DB || {}).PV_POR_TAMANHO || {};
    const linha = t[tamanho];
    if (!linha) return null;
    return linha[durabilidade === 'resistente' ? 'resistente' : 'fragil'] || null;
};

// Decide os três campos excetuados. `dano` vem de fora (o dano já calculado do
// Hatsu), porque quem sabe disso é a tela de detalhe.
// Cada campo devolve { valor, padrao } — padrao:true significa "o Hatsu não comprou
// isso, então vale o valor do livro".
// `opcoes` (opcional): { objeto: true, pvObjeto: <número> } para o caminho de objeto.
window.excecoesCopiaPerfeita = function (h, char, danoDoHatsu, opcoes) {
    const CDB = window.CONSTRUCTO_DB || {};
    const ids = [].concat((h && h.efeitos) || [], (h && h.restricoes) || []);
    const comprou = function (mapaEfeito, mapaRestr) {
        return ids.some(function (id) {
            return (mapaEfeito || {})[id] !== undefined || (mapaRestr || {})[id] !== undefined;
        });
    };
    const temCA = comprou(CDB.EFEITO_CA, CDB.RESTRICAO_CA);
    const temPV = comprou(CDB.EFEITO_PV, CDB.RESTRICAO_PV);
    const nivel = parseInt((char || {}).level) || 1;
    return {
        dano: danoDoHatsu
            ? { valor: danoDoHatsu, padrao: false }
            : { valor: window.COPIA_PERFEITA_PADRAO.dano, padrao: true },
        ca: temCA
            ? { valor: null, padrao: false }      // null = ver a Ficha do Constructo
            : { valor: window.COPIA_PERFEITA_PADRAO.ca, padrao: true },
        // PV do OBJETO é copiado do original; o do animal/criatura não é.
        pv: (opcoes && opcoes.objeto && opcoes.pvObjeto)
            ? { valor: opcoes.pvObjeto, padrao: false, copiado: true }
            : (temPV
                ? { valor: null, padrao: false }
                : { valor: nivel + window.COPIA_PERFEITA_PADRAO.pvBonus, padrao: true }),
    };
};


// ── em_e1 "Aura Viva" e em_e11 "Unificação de Constructos" ───────────────────
// Dicionário da Emissão: "Em novas escolhas do efeito adicione 1 massa de aura OU um
// passo/grau no dado de dano e PV do Constructo, que por sua vez inicia cheia."
// E na Unificação: "em novas escolhas do efeito Dobre o PV(1), Adicione 1 à CA(2)."
//
// Até aqui as duas eram tratadas como efeito de valor fixo: cada cópia somava os
// mesmos +6 de PV, sem escolha nenhuma. O jogador comprava de novo e recebia sempre
// a mesma coisa, que não é o que o livro oferece.
//
// A PRIMEIRA compra é a base; a escolha existe a partir da SEGUNDA, e é por cópia —
// mesmo padrão de chave do resto do app ('em_e1', 'em_e1#1', 'em_e1#2'…).
// ── Notas de regra nos efeitos e restrições ─────────────────────────────────
// Campo `nota`: a ressalva que no livro aparece ao lado ou abaixo do efeito. Aqui ela
// ganha um (i) próprio, em vez de ficar diluída na descrição — onde o jogador não lê e
// o código não consegue ler. O nome do campo segue o que já se usa em config.js
// (tabelas de crítico) e nas entradas de RYU/SHU deste arquivo.
/* Endereco de um nivel de progressao elemental no dicionario. A normalizacao precisa
   ser a MESMA do extrator que gerou o dicionario-db.js (casa.js): tira o que esta entre
   parenteses, tira acento e deixa so letras e numeros, sem separador. "Corrosão de
   Proteção" no elemento acido vira "acido/corrosaodeprotecao". */
window.enderecoProgressao = function (elId, nome) {
    if (!elId || !nome) return '';
    const chave = String(nome).replace(/\([^)]*\)/g, '')
        .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().replace(/[^a-z0-9]+/g, '');
    return elId + '/' + chave;
};

/* O (i) de um nivel de progressao. Devolve '' quando nao ha verbete — e o caso dos 7
   niveis 1, que sao o proprio elemento ("Ácido", "Fogo", "Veneno") e nao um passo. */
window.notaIconeProgressao = function (elId, nome) {
    const end = window.enderecoProgressao(elId, nome);
    if (!end || !window.verbeteDoItem || !window.verbeteDoItem(end)) return '';
    return window.notaIcone({ id: end, nome: nome });
};

window.itemHatsuPorId = function (id) {
    if (!id) return null;
    // Endereco de progressao elemental ("acido/corrosaodeprotecao"): nao mora no
    // HATSU_DB, mora no TRANSMUTACAO_DB. Resolver aqui faz o notaIcone e o painel do
    // (i) funcionarem sem mudanca nenhuma neles — eles so precisam do nome.
    if (String(id).indexOf('/') > 0) {
        const parte = String(id).split('/');
        const el = ((window.TRANSMUTACAO_DB || {}).elemental || [])
            .find(function (e) { return e.id === parte[0]; });
        if (!el) return null;
        const p = (el.progressao || []).find(function (x) {
            return window.enderecoProgressao(el.id, x.nome) === id;
        });
        return p ? { id: id, nome: p.nome, desc: p.desc, nivel: p.nivel, elemento: el.nome } : null;
    }
    const DB = window.HATSU_DB || {};
    // Os contêineres não têm todos a mesma forma: efeitos_gerais e os das categorias são
    // arrays, mas restricoes_gerais é um objeto por peso ({leves, moderadas, pesadas,
    // variaveis, extremas}). Então achata em vez de supor array.
    const listas = [];
    const junta = function (v) {
        if (Array.isArray(v)) listas.push(v);
        else if (v && typeof v === 'object') Object.values(v).forEach(junta);
    };
    junta(DB.efeitos_gerais);
    junta(DB.restricoes_gerais);
    Object.values(DB.categorias || {}).forEach(function (c) {
        junta(c.efeitos); junta(c.restricoes);
    });
    for (let i = 0; i < listas.length; i++) {
        const achado = listas[i].find(function (x) { return x && x.id === id; });
        // Ids repetem entre categorias que compartilham efeito (rm_e16 em Materialização e
        // Conjuração), mas é o MESMO objeto por alias, então o primeiro serve.
        if (achado) return achado;
    }
    return null;
};

// O (i) ao lado do nome. Sai vazio para quem não tem nota, então pôr a chamada em todas
// as listas é inofensivo e o campo pode ser preenchido aos poucos.
window.notaIcone = function (item) {
    // Agora o (i) aparece para quem tem nota de regra OU verbete de dicionário.
    // São coisas diferentes: a nota é a ressalva mecânica ("não pode causar dano
    // direto"), o verbete é o comentário do livro sobre o efeito. Um item pode ter
    // os dois, e o painel mostra os dois, separados.
    if (!item || !item.id) return '';
    const temVerbete = !!(window.verbeteDoItem && window.verbeteDoItem(item.id));
    if (!item.nota && !temVerbete) return '';
    return '<button onclick="event.stopPropagation();window._verNotaRegra(\'' + item.id + '\')"'
        + ' title="Nota da regra"'
        + ' style="display:inline-flex;align-items:center;justify-content:center;width:13px;height:13px;'
        + 'border-radius:50%;background:#1e293b;border:1px solid #60a5fa66;color:#60a5fa;font-size:8px;'
        + 'font-weight:900;font-family:Georgia,serif;cursor:pointer;vertical-align:middle;margin-left:4px;'
        + 'flex-shrink:0;line-height:1">i</button>';
};

window._verNotaRegra = function (id) {
    const item = window.itemHatsuPorId(id);
    const verbete = window.verbeteDoItem ? window.verbeteDoItem(id) : null;
    if (!item && !verbete) return;
    if (item && !item.nota && !verbete) return;
    const anterior = document.getElementById('nota-regra-overlay');
    if (anterior) anterior.remove();
    const esc = window.escItem || function (v) { return String(v == null ? '' : v); };
    const o = document.createElement('div');
    o.id = 'nota-regra-overlay';
    o.style.cssText = 'position:fixed;inset:0;background:#000000dd;display:flex;align-items:center;'
        + 'justify-content:center;z-index:10000;padding:18px;font-family:Rajdhani,sans-serif';
    o.innerHTML = '<div style="background:#0d1117;border:2px solid #60a5fa88;border-radius:16px;padding:18px;'
        + 'width:100%;max-width:400px;max-height:80vh;overflow-y:auto">'
        + '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px">'
        +   '<div><div style="font-size:7px;font-weight:900;color:#60a5fa;text-transform:uppercase;letter-spacing:2px">'
        +     ((item && item.nota) ? (verbete ? 'Nota e dicionário' : 'Nota da regra') : 'Dicionário') + '</div>'
        +   '<div style="font-family:Orbitron,sans-serif;font-weight:900;font-size:12px;color:#e5e7eb;margin-top:3px">' + esc((item && item.nome) || '') + '</div></div>'
        +   '<button onclick="document.getElementById(\'nota-regra-overlay\').remove()" style="color:#6b7280;font-size:16px;line-height:1;cursor:pointer;flex-shrink:0">✕</button>'
        + '</div>'
        // A nota vem primeiro e destacada: ela restringe. O verbete explica.
        + ((item && item.nota)
            ? '<div style="font-size:10px;color:#fbbf24;line-height:1.7;white-space:pre-wrap;background:#1a1505;'
              + 'border-left:2px solid #fbbf2488;border-radius:0 6px 6px 0;padding:7px 9px;margin-bottom:' + (verbete ? '10px' : '0') + '">'
              + esc(item.nota) + '</div>'
            : '')
        + (verbete
            ? '<div style="font-size:10px;color:#9ca3af;line-height:1.7;white-space:pre-wrap">' + esc(verbete) + '</div>'
            : '')
        + '</div>';
    document.body.appendChild(o);
    o.addEventListener('click', function (e) { if (e.target === o) o.remove(); });
};

// Efeitos que PROIBEM o Hatsu de causar dano direto. Guiado por campo, não por lista de
// ids no código: marcar `semDanoDireto:true` num efeito novo já basta.
// ── Perda de Membros: quanta aura volta por acerto ──────────────────────────
// O livro 3.0 separou a restrição em duas, e o benefício das duas é devolução de
// aura, não grau de potência: a Moderada (temporária) devolve 10% do que foi pago
// na ativação, a Extrema (permanente) devolve metade. Função pura para a ficha e
// para os testes: recebe o Hatsu e a aura paga, devolve o ganho já arredondado.
// Com as duas restrições no mesmo Hatsu vale a maior, nunca a soma.
window.PERDA_MEMBROS_FRACAO = { rg_p9: 0.10, rg_e10: 0.50 };
window.auraRecuperadaPerdaMembros = function (h, auraPaga) {
    const ids = (h && h.restricoes) || [];
    let frac = 0, qual = null;
    Object.keys(window.PERDA_MEMBROS_FRACAO).forEach(function (id) {
        if (ids.indexOf(id) >= 0 && window.PERDA_MEMBROS_FRACAO[id] > frac) {
            frac = window.PERDA_MEMBROS_FRACAO[id]; qual = id;
        }
    });
    if (!frac) return null;
    const paga = Math.max(0, parseInt(auraPaga) || 0);
    return { id: qual, frac: frac, ganho: Math.round(paga * frac) };
};

window.migrarBeneficioForaDeFaixa = function (h) {
    const bc = (h || {}).beneficioChoices; if (!bc) return false;
    let mudou = false;
    Object.keys(bc).forEach(function (id) {
        const v = bc[id];
        if (typeof v !== 'number') return;
        const item = window.itemHatsuPorId(id);
        if (!item || !item.bnf) return;
        if (v >= item.bnf.split(/\s[Oo][Uu]\s/).length) { bc[id] = null; mudou = true; }
    });
    return mudou;
};

/* Exaustão: restrição que a causa × efeito que a anula (livro 3.0, 9135 e 9179).
   Fôlego Infinito bloqueia a combinação, porque ele só dá a imunidade — levar os dois é
   receber o benefício da restrição sem o ônus. Vigor Contínuo NÃO bloqueia: o livro
   permite leva-lo junto para aproveitar só o ganho de reações. */
window.RESTRICOES_EXAUSTAO = ['rg_l9', 'rg_m7'];
window.EFEITOS_ANTI_EXAUSTAO = { ri_e21: true, ri_e23: false };   // valor = bloqueia?

window.conflitoExaustao = function (hb) {
    if (!hb) return null;
    const efeitos = [].concat(hb.eg || [], hb.ec || []);
    const restr = [].concat(hb.rg || [], hb.rc || []);
    const achadas = window.RESTRICOES_EXAUSTAO.filter(function (r) { return restr.indexOf(r) >= 0; });
    if (!achadas.length) return null;
    const ids = Object.keys(window.EFEITOS_ANTI_EXAUSTAO).filter(function (e) { return efeitos.indexOf(e) >= 0; });
    if (!ids.length) return null;
    const nome = function (i) { return (window.itemHatsuPorId(i) || {}).nome || i; };
    return {
        efeitos: ids, restricoes: achadas,
        nomesEfeitos: ids.map(nome), nomesRestricoes: achadas.map(nome),
        bloqueia: ids.some(function (e) { return window.EFEITOS_ANTI_EXAUSTAO[e]; }),
    };
};

/* O conflito que a inclusao de `novo` CRIARIA, ou null. Serve para barrar antes de
   entrar, em vez de so avisar depois. */
window.conflitoExaustaoAoIncluir = function (hb, novo, tipo) {
    if (!hb || !novo) return null;
    const copia = { eg: (hb.eg || []).slice(), ec: (hb.ec || []).slice(),
                    rg: (hb.rg || []).slice(), rc: (hb.rc || []).slice() };
    if (!copia[tipo]) return null;
    if (copia[tipo].indexOf(novo) >= 0) return null;
    copia[tipo].push(novo);
    const c = window.conflitoExaustao(copia);
    return c && c.bloqueia ? c : null;
};

window.hatsuProibidoDanoDireto = function (h) {
    const ids = (h && h.efeitos) || [];
    for (let i = 0; i < ids.length; i++) {
        const it = window.itemHatsuPorId(ids[i]);
        if (it && it.semDanoDireto) return it;
    }
    return null;
};

window.AURA_VIVA_BASE = { massas: 2, dado: '1d6', ca: 10 };
window.AURA_VIVA_OPCOES = [
    { id: 'massa', rotulo: '+1 massa de aura' },
    { id: 'grau',  rotulo: '+1 grau/passo no dado de dano e PV' },
];
window.UNIFICACAO_OPCOES = [
    { id: 'pv', rotulo: 'Dobrar o PV' },
    { id: 'ca', rotulo: '+1 na CA' },
];
window.chaveCopia = function (id, i) { return i > 0 ? (id + '#' + i) : id; };

// "PV = 1d6 (cheio)": cheio é o valor MÁXIMO do dado, não uma rolagem.
window.dadoCheio = function (dado) {
    const m = String(dado || '').match(/^(\d+)d(\d+)$/);
    return m ? parseInt(m[1]) * parseInt(m[2]) : 0;
};

// Estado da Aura Viva neste Hatsu: massas, dado (dano e PV andam juntos) e PV cheio.
window.statusAuraViva = function (h) {
    const base = window.AURA_VIVA_BASE;
    const copias = ((h || {}).efeitos || []).filter(function (id) { return id === 'em_e1'; }).length;
    if (!copias) return null;
    const sc = (h || {}).specialChoices || {};
    const T = window.DAMAGE_TABLE || ['1d4', '1d6', '1d8', '1d10', '1d12'];
    let massas = base.massas, passos = 0;
    const escolhas = [];
    for (let i = 1; i < copias; i++) {               // a 1ª compra é a base
        const esc = sc[window.chaveCopia('em_e1', i)] || '';
        escolhas.push(esc);
        if (esc === 'grau') passos++;
        else if (esc === 'massa') massas++;
    }
    const i0 = Math.max(0, T.indexOf(base.dado));
    const dado = T[Math.min(i0 + passos, T.length - 1)];
    /* a) Portais × b) Criaturas/Objetos — o livro oferece as duas na 1ª compra e o app
       só conhecia a (b), por isso toda Aura Viva abria ficha de constructo.
       Portal é indestrutível por padrão: não tem CA, nem PV, nem dano próprio. Devolver
       pv: 0 e ca: 0 aqui faz as contribuições sumirem dos cálculos de PV e CA sem tocar
       em nenhum deles — eles já somam `_av.pv` e `_av.ca`.
       O que sobra do constructo é o registro (nome e imagem, para o portal aparecer na
       mesa) e o ataque: as massas rolam 1d20 e usam o acerto do usuário, porque o
       jogador pode comprar dano de saída do portal. */
    const portal = sc['em_e1_tipo'] === 'portal';
    return {
        copias: copias, massas: massas, passos: passos, escolhas: escolhas, portal: portal,
        dado: dado, pv: portal ? 0 : window.dadoCheio(dado), ca: portal ? 0 : base.ca,
        // Guarda o que o dado VALERIA, para a tela poder explicar o que o portal deixa de lado.
        pvSeCriatura: window.dadoCheio(dado), caSeCriatura: base.ca,
        // 1ª compra sem a escolha a)/b) feita: o criador avisa.
        semTipo: !sc['em_e1_tipo'],
        // Quantas cópias ainda não têm escolha marcada — o criador avisa.
        semEscolha: escolhas.filter(function (e) { return !e; }).length,
    };
};

// Unificação: cada cópia dobra o PV ou soma 1 na CA. Aplicada SOBRE o que a Aura Viva
// (ou outro efeito de constructo) já montou, por isso devolve multiplicador e soma.
window.statusUnificacao = function (h) {
    const copias = ((h || {}).efeitos || []).filter(function (id) { return id === 'em_e11'; }).length;
    if (!copias) return null;
    const sc = (h || {}).specialChoices || {};
    let dobras = 0, caExtra = 0;
    const escolhas = [];
    for (let i = 0; i < copias; i++) {
        const esc = sc[window.chaveCopia('em_e11', i)] || '';
        escolhas.push(esc);
        if (esc === 'pv') dobras++;
        else if (esc === 'ca') caExtra++;
    }
    return {
        copias: copias, dobras: dobras, caExtra: caExtra, escolhas: escolhas,
        multPV: Math.pow(2, dobras),
        semEscolha: escolhas.filter(function (e) { return !e; }).length,
    };
};

// ── rm_e12 "Aura Condensada" ─────────────────────────────────────────────────
// Como funciona na mesa:
//   • A COMPRA só habilita o efeito e levanta o teto. Não há % escolhida na compra.
//   • Com o Hatsu ATIVO, o botão "Reservar +5%" aparece na aba Ficha, junto do
//     "Desligar" daquele Hatsu, e cada clique tira 5% da aura do personagem e
//     guarda dentro do item.
//   • A reserva inteira vai para UM destino só, escolhido no momento do uso:
//       – Dano: cada 5% vale +1 Grau/Passo no dano DO PRÓPRIO HATSU. Por ser grau,
//               obedece ao teto de Grau de Potência do nível, igual a qualquer
//               outra fonte (mesma regra do REN).
//       – RD:   cada 5% vale 1 ponto de Redução de Dano, sem rolagem.
//   • Teto: 25% por compra (5 cliques). Duas compras = 50% / 10 graus ou 10 de RD.
//   • A reserva morre com a desativação do Hatsu: a aura já foi gasta para carregar.
// A tabela do livro (5%=1d8 · 10%=1d10 · 15%=1d12 · 20%=2d6 · 25%=2d8) é a MESMA
// regra lida na DAMAGE_TABLE: partindo de 1d6 (índice 1), cada 5% sobe um degrau e
// 25% chega em 2d8 (índice 6). Não é uma escala paralela.
window.AURA_CONDENSADA_PASSO = 5;    // % de aura por clique

// ── Marcas e cargas da Emissão ───────────────────────────────────────────────
// Três efeitos de Emissão cobram 5% de aura por unidade aplicada, e nenhum dos
// três tinha onde ser contado — o jogador pagava (ou esquecia de pagar) de
// cabeça, e nada na ficha dizia quantas marcas estavam no tabuleiro:
//
//   em_e3  Plano Avançado (Detonador) — "aplica marca prévia (5% aura)"
//   em_e13 Lugar Marcado             — "aplica Ren em local/alvo (5%)"
//   em_e4  Projétil de Aura          — "cria munições para armas (5% por carga)"
//
// Regras confirmadas com o Lucas (28/10):
//   • Só a AURA limita quantas existem ao mesmo tempo — não há teto por compra.
//   • Retirar uma marca DEVOLVE os 5%: dá para remanejar durante a cena.
//   • A marca do Plano Avançado é, por padrão, aplicada "com REN", mas também
//     pode ser um toque que suga 5%. É só o modo de aplicar: o REN aqui NÃO é o
//     princípio sendo ativado, e por isso o app não chama _activatePrincipio
//     nem começa contagem de rodadas de REN. Era a armadilha óbvia deste efeito.
// ── Aura por metro percorrido (Transmutação) ───────────────────────────────
// Dois efeitos cobram aura por DISTÂNCIA, e nenhum dos dois tinha onde cobrar:
//   rt_e7  Superfície Adesiva   — "escala superfícies verticais (9m), 5% aura/3m"
//   rt_e13 Condutividade de Aura — "5% aura a cada 3m em linha, Cone ou Esfera"
// O jogador pagava (ou esquecia de pagar) de cabeça. O molde é o mesmo das marcas
// de Emissão: um contador vivo por Hatsu, que debita ao avançar e devolve ao recuar.
// O teto do rt_e7 é do próprio texto (9m = 3 trechos); o rt_e13 não tem teto escrito,
// então quem limita é a aura.
window.AURA_POR_METRO_CUSTO = 5;
window.AURA_POR_METRO_TRECHO = 3;
window.AURA_POR_METRO = [
    { id: 'rt_e7',  icone: '🧗', nome: 'Superfície Adesiva',   verbo: 'Escalar',
      maxTrechos: 3, nota: 'Escala superfícies verticais até 9m, 5% de aura a cada 3m.' },
    { id: 'rt_e13', icone: '⚡', nome: 'Condutividade de Aura', verbo: 'Percorrer',
      maxTrechos: 0, nota: 'O Hatsu percorre superfícies em linha, Cone ou Esfera: 5% de aura a cada 3m.' },
];
window.auraPorMetro = function (id) {
    return (window.AURA_POR_METRO || []).filter(function (a) { return a.id === id; })[0] || null;
};
window.auraPorMetroDoHatsu = function (h) {
    if (!h) return [];
    const ids = Array.isArray(h.efeitos) ? h.efeitos : [].concat(h.eg || [], h.ec || []);
    return (window.AURA_POR_METRO || []).filter(function (a) { return ids.indexOf(a.id) >= 0; });
};
// Estado vivo em char.trechosAura[idx][id]. Fica fora de hatsusAtivos porque o
// jogador pode subir a parede e o Hatsu continuar ativo depois — o que conta é
// quanto ele já percorreu nesta cena.
window.trechosAura = function (char, idx, id) {
    const m = (((char || {}).trechosAura) || {})[idx] || {};
    return Math.max(0, parseInt(m[id]) || 0);
};
window.metrosAura = function (char, idx, id) {
    return window.trechosAura(char, idx, id) * (window.AURA_POR_METRO_TRECHO || 3);
};

window.MARCA_EMISSAO_CUSTO = 5;

window.MARCAS_EMISSAO = [
    { id: 'em_e3',  icone: '📍', nome: 'Plano Avançado',  unidade: 'marca',   plural: 'marcas',
      nota: 'Marca prévia de detonação. Não conta no tempo nem na duração do Hatsu.',
      modos: [['ren', 'com REN'], ['toque', 'por toque']] },
    { id: 'em_e13', icone: '🌀', nome: 'Lugar Marcado',   unidade: 'marca',   plural: 'marcas',
      nota: 'Marca um local ou alvo para teletransporte, a qualquer distância.' },
    { id: 'em_e4',  icone: '🔫', nome: 'Projétil de Aura', unidade: 'carga',  plural: 'cargas',
      nota: 'Munição para armas. Cada carga é um disparo carregado de aura.' },
];
window.marcaEmissao = function (id) {
    return (window.MARCAS_EMISSAO || []).filter(function (m) { return m.id === id; })[0] || null;
};

// Quais destes efeitos o Hatsu comprou. Aceita o Hatsu salvo (h.efeitos) e o
// rascunho do criador (hb.eg + hb.ec), como o comprasAuraCondensada faz.
window.marcasDoHatsu = function (h) {
    if (!h) return [];
    const ids = Array.isArray(h.efeitos) ? h.efeitos : [].concat(h.eg || [], h.ec || []);
    return (window.MARCAS_EMISSAO || []).filter(function (m) { return ids.indexOf(m.id) >= 0; });
};

// O estado vivo. Fica em char.marcasEmissao[idx], e NÃO em char.hatsusAtivos[idx],
// porque a marca do Plano Avançado é PRÉVIA: ela existe antes de o Hatsu ser
// ativado, e some junto com ele seria o contrário da regra.
window.contagemMarcas = function (char, idx, id) {
    const m = (((char || {}).marcasEmissao) || {})[idx] || {};
    return Math.max(0, parseInt(m[id]) || 0);
};
window.modoMarca = function (char, idx, id) {
    const m = (((char || {}).marcasEmissao) || {})[idx] || {};
    const cfg = window.marcaEmissao(id);
    if (!cfg || !cfg.modos) return '';
    return m[id + '_modo'] || cfg.modos[0][0];
};

// Total de marcas e de aura empatada em TODOS os Hatsus, para a ficha mostrar de
// uma vez só quanta aura está presa no tabuleiro.
window.resumoMarcasEmissao = function (char) {
    const todos = ((char || {}).marcasEmissao) || {};
    let marcas = 0;
    Object.keys(todos).forEach(function (idx) {
        (window.MARCAS_EMISSAO || []).forEach(function (m) {
            marcas += Math.max(0, parseInt(todos[idx][m.id]) || 0);
        });
    });
    return { marcas: marcas, aura: marcas * (window.MARCA_EMISSAO_CUSTO || 5) };
};

// ── rm_e19 Fusão ou Divisão de Constructos ───────────────────────────────────
// O banco descreve: "Ao fundir duas criaturas materializadas: +10 PV, unindo suas
// habilidades e +1 grau/passo em acerto ou dano. Ao dividir: -10 PV, -5 CA e -1
// grau/passo em acerto ou dano." Era o último efeito que prometia número e não
// tinha para onde ir — nenhum arquivo fora do banco mencionava o id.
//
// Regras confirmadas com o Lucas (29/10):
//   • É AÇÃO DE MESA, não escolha de compra: o jogador liga durante o uso e a
//     escolha some quando o Hatsu é desativado (ver _desativarHatsu em init.js).
//   • FUNDIR junta duas fichas numa só — os PV das duas somam, as Características
//     das duas passam a valer ("unindo suas habilidades") e cada compra do efeito
//     acrescenta +10 PV e +1 grau/passo.
//   • DIVIDIR parte uma ficha em DUAS e aí "não importa quantos foram
//     adicionados/acumulados, sempre será dividido por 2": o PV de cada metade é a
//     METADE do total (é esse corte que faz o papel do "-10 PV" do texto) e os -5
//     de CA são REPARTIDOS entre as duas, -3 e -2. O ponto que sobra vai para a
//     metade que o jogador escolher — daí a pergunta na hora de dividir.
//   • "+1 grau/passo em ACERTO" é +1 plano no d20 do constructo, não um degrau da
//     tabela de dano. Em DANO é o degrau normal da DAMAGE_TABLE.
window.FUSAO_DIVISAO_ID = 'rm_e19';
window.FUSAO_PV_POR_COMPRA = 10;
window.FUSAO_GRAUS_POR_COMPRA = 1;
window.DIVISAO_CA_PENALIDADE = 5;

window.comprasFusaoDivisao = function (h) {
    if (!h) return 0;
    const ids = Array.isArray(h.efeitos) ? h.efeitos : [].concat(h.eg || [], h.ec || []);
    return ids.filter(function (id) { return id === window.FUSAO_DIVISAO_ID; }).length;
};

// O -5 de CA repartido entre as duas metades: devolve [maior, menor] = [3, 2].
// A metade escolhida pelo jogador leva a MENOR, ficando 1 de CA acima da outra.
window.repartirCaDivisao = function (total) {
    const n = Math.max(0, parseInt(total) || 0);
    return [Math.ceil(n / 2), Math.floor(n / 2)];
};

// Estado vivo, guardado em h.fusaoDiv = { modo, alvo, folga }.
//   modo  'fundir' | 'dividir' | null (nenhum)
//   alvo  'dano' | 'acerto'  — onde entra o grau/passo
//   folga 0 | 1 — qual das duas metades fica com o ponto de CA que sobra
// `copias` é quantas fichas de constructo o Hatsu tem hoje: fundir exige duas POR fusão,
// dividir exige uma. Um modo impossível é tratado como desligado, para que uma
// ficha salva não mostre número que não vale.
// `tetoGraus` é o teto do nível para o grau da fusão, já descontado do que o dano do Hatsu
// gastou (quem calcula é ataqueDoConstructo). Omitido = sem teto, para não quebrar chamador
// que só quer saber o modo.
window.statusFusaoDivisao = function (h, copias, tetoGraus) {
    const compras = window.comprasFusaoDivisao(h);
    if (!compras) return null;
    const n = Math.max(1, parseInt(copias) || 1);
    const fd = (h && h.fusaoDiv) || {};
    let modo = (fd.modo === 'fundir' || fd.modo === 'dividir') ? fd.modo : null;
    if (modo === 'fundir' && n < 2) modo = null;
    if (modo === 'dividir' && n > 1) modo = null;
    // rev. 11/12 — EMPARELHAMENTO. Cada fusão consome DUAS criaturas. Antes bastavam duas no
    // total para TODAS as compras valerem: 7 compras davam +7 de grau e +70 PV com as mesmas
    // duas criaturas. Agora vale o número de PARES, então 7 fusões exigem 14 criaturas e a
    // compra sem par fica ociosa — declarada em comprasOciosas para a ficha poder avisar.
    const pares = Math.floor(n / 2);
    const efetivas = modo === 'fundir' ? Math.min(compras, pares) : 0;
    // rev. 11/12 — TETO. O grau da fusão é Grau de Potência e obedece ao teto do nível como
    // o dano e a CD. O excedente fica reservado e entra sozinho quando o teto do nível subir.
    const teto = (tetoGraus === undefined || tetoGraus === null) ? Infinity : tetoGraus;
    let grausFundir = efetivas * window.FUSAO_GRAUS_POR_COMPRA;
    let grausReservados = 0;
    if (teto !== Infinity && grausFundir > teto) {
        grausReservados = grausFundir - teto;
        grausFundir = teto;
    }
    return {
        compras: compras,
        comprasEfetivas: efetivas,
        comprasOciosas: modo === 'fundir' ? Math.max(0, compras - efetivas) : 0,
        pares: pares,
        grausReservados: grausReservados,
        modo: modo,
        alvo: fd.alvo === 'acerto' ? 'acerto' : 'dano',
        folga: (parseInt(fd.folga) || 0) === 1 ? 1 : 0,
        podeFundir: n >= 2,
        podeDividir: n === 1,
        // Fundindo acumula por FUSÃO EFETIVA (par de criaturas); dividindo é uma divisão só.
        pv: modo === 'fundir' ? efetivas * window.FUSAO_PV_POR_COMPRA : 0,
        graus: modo === 'fundir' ? grausFundir
             : (modo === 'dividir' ? -1 : 0),
        caPenalidade: window.repartirCaDivisao(window.DIVISAO_CA_PENALIDADE),
    };
};

window.AURA_CONDENSADA_TETO_POR_COMPRA = 25;

// Quantas vezes o Hatsu comprou rm_e12. Aceita o Hatsu salvo (h.efeitos) e o
// rascunho do criador (hb.eg + hb.ec).
window.comprasAuraCondensada = function (h) {
    if (!h) return 0;
    const ids = Array.isArray(h.efeitos) ? h.efeitos : [].concat(h.eg || [], h.ec || []);
    return ids.filter(function (id) { return id === 'rm_e12'; }).length;
};

// Teto de aura reservável neste Hatsu, em %.
window.tetoAuraCondensada = function (h) {
    return window.comprasAuraCondensada(h) * window.AURA_CONDENSADA_TETO_POR_COMPRA;
};

// A reserva viva fica em char.hatsusAtivos[idx] — ou seja, só existe com o Hatsu
// ativo. { pct, destino: null | 'dano' | 'rd', rdAplicada }
window.reservaAuraCondensada = function (ativo) {
    const r = (ativo || {}).reservaCondensada;
    return {
        pct: Math.max(0, parseInt((r || {}).pct) || 0),
        destino: ((r || {}).destino) || null,
    };
};

// Quantos "passos" (graus de dano, ou pontos de RD) a reserva atual vale.
window.passosAuraCondensada = function (pct) {
    return Math.floor((Math.max(0, parseInt(pct) || 0)) / window.AURA_CONDENSADA_PASSO);
};

// ── Conjuração ≡ Materialização ───────────────────────────────────────────────
// No livro as duas palavras são SINÔNIMAS e aparecem trocadas à vontade. No app isso
// confundia: havia "Imbuir Conjuração" e "Conjuração Modular" dentro da categoria
// MATERIALIZAÇÃO, e o jogador lia como se fosse outra categoria. O app foi padronizado
// em "Materialização"; o alias de categoria acima continua valendo.
//
// Este mapa existe para a conferência livro × app: ao comparar os textos, uma diferença
// que caia aqui NÃO é divergência de regra, é só escolha de palavra. Sem isso, cada
// sincronização futura acusaria dezenas de divergências falsas.
window.SINONIMOS_MATERIALIZACAO = {
    'Conjuração': 'Materialização',   'conjuração': 'materialização',
    'Conjurador': 'Materializador',   'conjurador': 'materializador',
    'Conjurada':  'Materializada',    'conjurada':  'materializada',
    'Conjurado':  'Materializado',    'conjurado':  'materializado',
    'conjurar':   'materializar',     'conjura':    'materializa',
};
// Normaliza um texto para comparação, trocando os sinônimos pela forma do app.
window.normalizarSinonimosMat = function (s) {
    let out = String(s || '');
    Object.keys(window.SINONIMOS_MATERIALIZACAO).forEach(function (de) {
        out = out.split(de).join(window.SINONIMOS_MATERIALIZACAO[de]);
    });
    return out;
};


// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
//  renderHatsuCreator — wizard multi-etapas
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

// ══════════════════════════════════════════════════════════════════════════════
//  NÍVEL DAS CONDIÇÕES — livro v2.0, "Aplicação de Condições utilizando
//  Condição Perigosa" e "Nível das Condições".
//
//  A lista que existia no criador era inventada: colocava Cego no nível 1 e
//  Paralisado no nível 3, e criava condições que não existem no livro
//  ("Sangramento Leve", "Coma", "Morte Imediata"...). Um personagem nível 3
//  conseguia liberar condições Fortes e Extremas comprando cópias do efeito.
//
//  A regra real amarra o nível da condição ao ACESSO DO PERSONAGEM A NÍVEIS DE
//  EFEITO, que sobe com Restrições Extremas (+2 níveis cada) — não ao nível cru.
// ══════════════════════════════════════════════════════════════════════════════
window.CONDICOES_POR_NIVEL = {
    fracas: [
        'Abalado', 'Afogado/Asfixiado (Natural)', 'Caído', 'Desorientado',
        'Desprevenido', 'Empurrado/Puxado', 'Envenenado', 'Lento', 'Molhado',
        'Mudo', 'Ofuscado', 'Sangramento',
    ],
    medias: [
        'Afogado/Asfixiado (Combate)', 'Agarrado', 'Amedrontado/Assustado',
        'Confuso', 'Esmagado', 'Enjoado', 'Enredado/Preso', 'Exausto (Variável)',
        'Furtivo/Oculto', 'Imóvel', 'Queimado', 'Surdo',
    ],
    fortes: [
        'Cego', 'Condenado', 'Exposto', 'Fascinado', 'Flanqueado',
        'Fragilizado', 'Invisível', 'Manipulado', 'Resistente',
    ],
    extremas: [
        'Amaldiçoado', 'Atordoado', 'Desmembrado', 'Imune', 'Incapacitado',
        'Inconsciente', 'Paralisado', 'Possuído', 'Selado', 'Vulnerável',
    ],
};

// Faixas de acesso do livro: 1-3 Fracas, 3-6 Médias, 7-10 Fortes, 11-12 Extremas.
// O 3 aparece nas duas primeiras faixas; o exemplo da regra resolve o empate — um
// personagem nível 3 não alcança Fortes nem Extremas, logo o 3 vale como Médias.
window.CONDICAO_FAIXAS = [
    { tier: 'fracas',   nome: 'Fracas',   min: 1,  max: 2  },
    { tier: 'medias',   nome: 'Médias',   min: 3,  max: 6  },
    { tier: 'fortes',   nome: 'Fortes',   min: 7,  max: 10 },
    { tier: 'extremas', nome: 'Extremas', min: 11, max: 12 },
];

// Condições que o personagem alcança, pelo ACESSO a níveis de efeito.
// acessoNivel deve vir de calcCategoryAccess (já inclui as Restrições Extremas).
window.condicoesDisponiveis = function (acessoNivel) {
    const n = parseInt(acessoNivel) || 0;
    const out = [];
    (window.CONDICAO_FAIXAS || []).forEach(function (f) {
        const liberada = n >= f.min;
        (window.CONDICOES_POR_NIVEL[f.tier] || []).forEach(function (c) {
            out.push({ nome: c, tier: f.tier, faixa: f.nome, min: f.min, liberada: liberada });
        });
    });
    return out;
};
