window.CARACTERISTICAS_INVOCACAO = [
    { nome:'Atento',               icon:'👁️',  desc:'Percepção/investigação de criaturas próximas (3m) +2 (escalável)' },
    { nome:'Carapaça/Armadura',    icon:'🛡️',  desc:'Redução de Danos 2 (escalável até 5)' },
    { nome:'Curandeira',           icon:'💚',  desc:'Cura +1 por dado rolado. Req: Efeito de Cura' },
    { nome:'Defensor',             icon:'💎',  desc:'CA +2 para criaturas adjacentes (escalável até 5)' },
    { nome:'Destruidor',           icon:'💥',  desc:'Ataque crítico causa +1 grau/passo de dano' },
    { nome:'Dimensão',             icon:'🌀',  desc:'Conjuração pode ser um ambiente/espaço independente onde se pode entrar' },
    { nome:'Enxame',               icon:'🐝',  desc:'3+ conjurações iguais formam um Enxame (mesma iniciativa, PVs/CAs/Atributos somados)' },
    { nome:'Furtivo',              icon:'🌑',  desc:'Bônus +2 em Furtividade (escalável até 5)' },
    { nome:'Grande',               icon:'⬆️',   desc:'Tamanho +1 grau (Médio→Grande→Enorme→Colossal). Vantagem em TR de FOR/CON' },
    { nome:'Imparável',            icon:'🏃',  desc:'Ignora terreno difícil e não pode ter movimento reduzido' },
    { nome:'Investida',            icon:'⚡',  desc:'Após mover 4,5m em linha reta: TR de FOR ou derruba + 1 grau/passo de dano' },
    { nome:'Montaria',             icon:'🐴',  desc:'Pode servir como montaria (deve ser pelo menos Médio)' },
    { nome:'Móvel/Veloz',          icon:'💨',  desc:'Movimento +3m (escalável: 4,5m, 6m, 7,5m, 9m)' },
    { nome:'Movimento Variável',   icon:'🌊',  desc:'Adquire voo, nado, escalada ou movimento subterrâneo (escalável)' },
    { nome:'Pequeno',              icon:'⬇️',   desc:'Tamanho −1 grau (Médio→Pequeno→Minúsculo). Vantagem em Furtividade' },
    { nome:'Perito',               icon:'🎯',  desc:'Recebe 2 perícias adicionais' },
    { nome:'Perturbador',          icon:'😵',  desc:'Hostis próximos (3m) sofrem −2 em testes de perícia (escalável até 5)' },
    { nome:'Reativo',              icon:'⚔️',   desc:'Possui reações = Prof do usuário. 1x/rodada pode usar reação independente' },
    { nome:'Robustez',             icon:'❤️',   desc:'PV máximo +5 (escalável: 10, 15, 25)' },
    { nome:'Sangue Ruim',          icon:'🌵',  desc:'Ao receber ataque perfurante: criaturas adjacentes sofrem 1d6 de dano (ácido ou perfurante)' },
];

function renderHatsuCreator(container) {
    const char = state.currentChar;
    const cls  = char.class;
    const catDB = window.HATSU_DB.categorias[cls] || window.HATSU_DB.categorias['INTENSIFICAÇÃO'];
    const tc   = catDB.cor || '#00ff88';

    // Inicializa o builder
    if (!state.hatsuBuilder) {
        state.hatsuBuilder = { step:0, nome:'', descricao:'', tipoA:'', tipoB:'', rg:[], rc:[], eg:[], ec:[], openAccordions:['leves','moderadas','pesadas','variaveis','extremas'], restrTab:'gerais', beneficioChoices:{}, pureRestrictions:{}, filterText:'', filterStatus:'todos', filterRestrPeso:'todos', specialChoices:{}, efeitoNiveis:{} };
    }
    const hb = state.hatsuBuilder;

    const pnBase = window.calcularPHBase(char.level);
    const pnBonus = window.calcPNBonusFromRestr(state.hatsuBuilder || {});
    // pnSpentOthers continua aqui porque a TELA mostra o número ("−N em outros Hatsus"),
    // em três lugares. O que saiu foi a conta repetida do pnBaseAvail, não o dado.
    const pnSpentOthers = window.calcPNSpentInOtherHatsus(char, hb.editingIdx);
    const pnBaseAvail = window.calcPNDisponivelParaHatsu(char, hb.editingIdx); // base pool disponível
    let pnUsed = 0;
    hb.eg.forEach(id => { const e = window.HATSU_DB.efeitos_gerais.find(x=>x.id===id); if(e) pnUsed += e.pn; });
    hb.ec.forEach(id => {
        for (const cat of Object.values(window.HATSU_DB.categorias||{})) {
            if (!cat || !cat.efeitos) continue;
            const e = cat.efeitos.find(x=>x.id===id);
            if (e) { pnUsed += e.pn; break; }
        }
    });
    // ── Breakdown por tipo de P.N ──
    // Ordem de consumo: BASE → Pura não-extrema → Extremo.
    //
    // Antes era o contrário (restrição primeiro), e isso abria um vazamento: a restrição
    // "economizava" o P.N base, e o base economizado ficava livre para comprar Princípios
    // de Nen. Um Hatsu de 4 P.N com 6 de restrição saía de graça e devolvia 6 base ao pool.
    //
    // A regra é que o P.N das restrições vale SÓ NO HATSU. Consumindo o base primeiro,
    // a restrição passa a cobrir apenas o que o base não alcança, e o excedente dela é
    // desperdiçado — como deve ser, já que não pode migrar para os princípios.
    const pnFromExtreme = window.calcPNFromExtremeRestr ? window.calcPNFromExtremeRestr(hb) : 0;
    const pnFromPureNonExtreme = Math.max(0, pnBonus - pnFromExtreme);
    const usedFromBase = Math.min(pnUsed, pnBaseAvail);
    const restante = Math.max(0, pnUsed - usedFromBase);
    const usedFromPureNonExtreme = Math.min(restante, pnFromPureNonExtreme);
    const usedFromExtreme = Math.min(Math.max(0, restante - pnFromPureNonExtreme), pnFromExtreme);
    const pnExtremeLeft = pnFromExtreme - usedFromExtreme;
    const pnPureNonExtremeLeft = pnFromPureNonExtreme - usedFromPureNonExtreme;
    const pnBonusLeft = pnExtremeLeft + pnPureNonExtremeLeft; // total restrições ainda não gastos
    const pnBaseLeft = Math.max(0, pnBaseAvail - usedFromBase); // base restante (pode ser guardado)
    const pnLeft = pnBonusLeft + pnBaseLeft; // total disponível ainda
    const pnMax = pnBaseAvail + pnBonus; // total máximo deste hatsu

    // A etapa 3 (EF. MALDIÇÃO) só é percorrida quando a tag do Hatsu é M. Para as outras
    // tags ela é pulada na navegação, mas o índice continua fixo para não renumerar nada
    // além desta troca — ver _hEtapaVisivel, _hNext e _hPrev.
    // A etapa 3 pertence à TAG do Hatsu: Maldição (M), Exorcismo (E) ou Besta (B).
    // Com a tag P ela é pulada na navegação — ver _hNext e _hPrev.
    const _ROTULO_TAG = { M: 'MALDIÇÃO', E: 'EXORCISMO', B: 'BESTA DE NEN' };
    const STEPS = ['CONCEITO','TIPO','RESTRIÇÕES', (_ROTULO_TAG[(state.hatsuBuilder||{}).tag] || 'TAG'), 'EFEITOS GERAIS','EFEITOS CATEG.','RESUMO'];

    // ── barra de progresso ──
    const progressBar = STEPS.map((s,i) => {
        const active = i === hb.step, done = i < hb.step;
        const circleStyle = active ? `background:${tc};color:#000;box-shadow:0 0 8px ${tc}88` : done ? 'background:#374151;color:#9ca3af' : 'background:#111827;color:#4b5563;border:1px solid #1f2937';
        return `<div style="display:flex;flex-direction:column;align-items:center;flex:1;min-width:0;">
            <div style="width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:900;flex-shrink:0;${circleStyle}">${done?'✓':i+1}</div>
        </div>${i<STEPS.length-1?`<div style="flex:1;height:1px;background:#1f2937;margin-top:10px;max-width:6px;"></div>`:''}`;
    }).join('');

    // ── helpers ──
    const palR = {
        leve:    { bs:'#22c55e', bun:'#14532d55', bg:'#22c55e18', badge:'#4ade8055', bt:'#4ade80' },
        moderada:{ bs:'#eab308', bun:'#71350055', bg:'#eab30818', badge:'#fbbf2455', bt:'#fbbf24' },
        pesada:  { bs:'#ef4444', bun:'#7f1d1d55', bg:'#ef444418', badge:'#f8717155', bt:'#f87171' },
        variavel:{ bs:'#a855f7', bun:'#3b076455', bg:'#a855f718', badge:'#c084fc55', bt:'#c084fc' },
        extrema: { bs:'#f97316', bun:'#7c2d1255', bg:'#f9731618', badge:'#fb923c55', bt:'#fb923c' },
    };

    // rev. Manual 2.0 — painel de Grau de Potência usado/máximo por característica (limite por nível)
    function buildGrauPanelHtml() {
        var grauMaxNivel = window.calcMaxGrauPorNivel ? window.calcMaxGrauPorNivel(char.level) : Infinity;
        if (grauMaxNivel === Infinity || !window.calcGrausPotenciaPorCaracteristica) return '';
        var grauShim = { restricoes: [].concat(hb.rg, hb.rc), efeitos: [].concat(hb.eg, hb.ec), beneficioChoices: hb.beneficioChoices || {}, specialChoices: hb.specialChoices || {}, pureRestrictions: hb.pureRestrictions || {}, classe: char.class, juramentoImutavelNivelBase: hb.juramentoImutavelNivelBase };
        var grauTotals = window.calcGrausPotenciaPorCaracteristica(grauShim, char.level);
        var GRAU_LABELS = { dano:'🔥 Dano/Cura', alcance:'📏 Alcance', area:'🔵 Área', duracao:'⏱️ Duração', acerto:'⚔️ Acerto', cd:'🎯 CD do TR' };
        var grauChips = Object.keys(GRAU_LABELS).filter(function(k){ return grauTotals[k] > 0; }).map(function(k) {
            var grauMaxCar = window.calcMaxGrauPorCaracteristica ? window.calcMaxGrauPorCaracteristica(char.level, char.class, k) : grauMaxNivel;
            var over = grauTotals[k] > grauMaxCar;
            return '<span style="font-size:8px;font-weight:900;padding:2px 7px;border-radius:10px;background:' + (over ? '#fbbf2422' : '#1f2937') + ';color:' + (over ? '#fbbf24' : '#9ca3af') + '" title="' + (over ? 'Excedente reservado — só ' + grauMaxCar + ' conta(m) até seu nível aumentar o teto' : '') + '">' + GRAU_LABELS[k] + ': ' + grauTotals[k] + '/' + grauMaxCar + (over ? ' ⏳' : '') + '</span>';
        }).join('');
        if (!grauChips) return '';
        return '<div style="background:#0f1117;border:1px solid #1f2937;border-radius:10px;padding:8px;margin-bottom:10px">'
            + '<div style="font-size:7px;color:#4b5563;text-transform:uppercase;font-weight:700;letter-spacing:1px;margin-bottom:5px">⭐ Grau de Potência por Característica (nível ' + char.level + ')</div>'
            + '<div style="display:flex;flex-wrap:wrap;gap:4px">' + grauChips + '</div>'
            + '<div style="font-size:7px;color:#4b5563;margin-top:5px;font-style:italic">⏳ = excedente reservado, aplicado automaticamente quando o teto do nível aumentar</div>'
            + '</div>';
    }

    // Picker de característica dos graus "genéricos". Vale para restrições e para o
    // efeito Poder Valioso (eg7), por isso vive fora das duas funções de render.
    window._hGrauGenericoPicker = function (itemId, hb, cor) {
        const qtd = (window.GRAU_GENERICO_IDS || {})[itemId];
        if (qtd === undefined) return '';
        // rg_p5 (Efeitos Aleatórios) é "Margem de Crítico OU Graus de Potência": sem a
        // escolha dos Graus não há grau nenhum para alocar, então o picker não aparece.
        if (itemId === 'rg_p5') {
            const esc = String(((hb && hb.beneficioChoices) || {})[itemId] || '').toLowerCase();
            if (!esc || esc.indexOf('margem') >= 0 || esc.indexOf('crítico') >= 0) return '';
        }
        const sc = (hb && hb.specialChoices) || {};
        const cat = (state.currentChar || {}).class || '';
        const daCat = (window.CATEGORIA_CARACTERISTICAS_GRAU || {})[cat] || ['dano'];
        const aplic = (window.GRAU_DESTINOS_APLICAVEIS || ['dano']);
        // Só as características DA CATEGORIA e que o app sabe aplicar de verdade.
        let opts = daCat.filter(function (k) { return aplic.indexOf(k) >= 0; });
        if (opts.indexOf('dano') < 0) opts = ['dano'].concat(opts);
        const labels = { dano:'🔥 Dano/Cura', alcance:'📏 Alcance', area:'🔵 Área',
                         duracao:'⏱️ Duração', cd:'🎯 CD do TR', acerto:'⚔️ Acerto',
                         alvos:'👥 Nº de Alvos', custo:'💨 Reduz Custo' };

        // Estado atual. Sem distribuição salva, converte o destino único antigo (ou o
        // padrão Dano/Cura) para que a ficha abra mostrando exatamente o que valia antes.
        let dist = sc[itemId + '_dist'];
        if (!dist || typeof dist !== 'object') {
            const antigo = sc[itemId + '_carac'] || 'dano';
            dist = {}; dist[antigo] = qtd;
        }
        let usado = 0;
        opts.forEach(function (k) { usado += Math.max(0, parseInt(dist[k]) || 0); });
        const livre = Math.max(0, qtd - usado);

        const linhas = opts.map(function (k) {
            const v = Math.max(0, parseInt(dist[k]) || 0);
            const podeMais = livre > 0;
            return '<div style="display:flex;align-items:center;gap:7px;margin-bottom:4px">'
                + '<div style="flex:1;min-width:0;font-size:9px;font-weight:700;color:' + (v > 0 ? cor : '#9ca3af') + ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + (labels[k] || k) + '</div>'
                + '<button onclick="event.stopPropagation();window._hGrauGenMudar(\'' + itemId + '\',\'' + k + '\',-1)" ' + (v > 0 ? '' : 'disabled')
                + ' style="width:24px;height:24px;border-radius:6px;background:' + (v > 0 ? '#1f2937' : '#111') + ';border:1px solid #374151;color:' + (v > 0 ? '#f87171' : '#374151') + ';font-size:13px;font-weight:900;cursor:' + (v > 0 ? 'pointer' : 'not-allowed') + ';padding:0;line-height:1">−</button>'
                + '<div style="min-width:18px;text-align:center;font-size:12px;font-weight:900;color:#fff">' + v + '</div>'
                + '<button onclick="event.stopPropagation();window._hGrauGenMudar(\'' + itemId + '\',\'' + k + '\',1)" ' + (podeMais ? '' : 'disabled')
                + ' style="width:24px;height:24px;border-radius:6px;background:' + (podeMais ? cor + '22' : '#111') + ';border:1px solid ' + (podeMais ? cor + '55' : '#374151') + ';color:' + (podeMais ? cor : '#374151') + ';font-size:13px;font-weight:900;cursor:' + (podeMais ? 'pointer' : 'not-allowed') + ';padding:0;line-height:1">+</button>'
                + '</div>';
        }).join('');

        return '<div style="margin-top:8px" onclick="event.stopPropagation()">'
            + '<div style="font-size:8px;font-weight:700;color:' + cor + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:3px">⚖ Distribua os ' + qtd + ' Grau(s)</div>'
            + '<div style="font-size:8px;color:#6b7280;margin-bottom:6px">Pode dividir entre características diferentes. O que sobrar vai para Dano/Cura.</div>'
            + linhas
            + '<div style="font-size:8px;font-weight:700;margin-top:4px;color:' + (livre > 0 ? '#fbbf24' : '#4ade80') + '">'
            + (livre > 0 ? ('⚠ ' + livre + ' grau(s) sem destino — ficam em Dano/Cura') : ('✓ todos os ' + qtd + ' distribuídos'))
            + '</div></div>';
    };

    // +/- de um destino. Guarda em specialChoices[id + '_dist'] e nunca deixa a soma
    // passar do que a restrição concede.
    window._hGrauGenMudar = function (itemId, chave, delta) {
        const hb = state.hatsuBuilder; if (!hb) return;
        const qtd = (window.GRAU_GENERICO_IDS || {})[itemId];
        if (qtd === undefined) return;
        if (!hb.specialChoices) hb.specialChoices = {};
        let dist = hb.specialChoices[itemId + '_dist'];
        if (!dist || typeof dist !== 'object') {
            const antigo = hb.specialChoices[itemId + '_carac'] || 'dano';
            dist = {}; dist[antigo] = qtd;
        }
        const atual = Math.max(0, parseInt(dist[chave]) || 0);
        let usado = 0;
        Object.keys(dist).forEach(function (k) { usado += Math.max(0, parseInt(dist[k]) || 0); });
        const novo = atual + delta;
        if (novo < 0) return;
        if (delta > 0 && usado >= qtd) return;
        if (novo === 0) delete dist[chave]; else dist[chave] = novo;
        hb.specialChoices[itemId + '_dist'] = dist;
        renderHatsuInPlace();
    };


    // Seletor de QUAL linha recebe os graus de uma restrição que escolhe o efeito.
    // ri_m1 (Aumento por Rodada): "+2 Graus de Potência no total de cada efeito similar",
    // com os efeitos "ativados parcialmente". Antes os 2 graus caíam sempre no dano base.
    window._hGrauDirigidoPicker = function (itemId, hb, cor) {
        const qtd = (window.GRAU_DIRIGIDO_IDS || {})[itemId];
        if (qtd === undefined) return '';
        if (!window.linhasDanoPorIds) return '';
        const ids = [].concat(hb.eg || [], hb.ec || []);
        const pseudoH = { specialChoices: hb.specialChoices || {}, efeitos: ids, restricoes: [].concat(hb.rg || [], hb.rc || []) };
        const linhas = window.linhasDanoPorIds(pseudoH, ids);
        if (!linhas.length) return '';
        const atual = (hb.specialChoices || {})[itemId + '_linha'] || linhas[0].id;
        return '<div style="margin-top:8px" onclick="event.stopPropagation()">'
            + '<div style="font-size:8px;font-weight:700;color:' + cor + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:3px">\u23f1 Qual efeito recebe os ' + qtd + ' Graus?</div>'
            + '<div style="font-size:8px;color:#6b7280;margin-bottom:6px;line-height:1.5">Os ' + qtd + ' graus entram em UMA linha, 1 por rodada (ativação parcial). O padrão é o dano base.</div>'
            + '<div style="display:flex;flex-direction:column;gap:5px">'
            + linhas.map(function (l) {
                const on = atual === l.id;
                const dado = l.dado ? (' <span style="color:#6b7280">(parte de ' + String(l.dado).replace(/^\+\s*/, '') + ')</span>') : '';
                return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'' + itemId + '_linha\',\'' + l.id + '\')" '
                    + 'style="padding:7px 10px;border-radius:8px;font-size:8px;font-weight:700;cursor:pointer;text-align:left;border:1.5px solid '
                    + (on ? cor : '#1f2937') + ';background:' + (on ? cor + '22' : 'transparent')
                    + ';color:' + (on ? cor : '#9ca3af') + '">' + l.label + dado + '</button>';
            }).join('')
            + '</div></div>';
    };

    /* Sub-efeito de Especializacao: "Mente Aberta", "Oraculo" e "Controle do Tempo"
       mandam escolher um efeito de uma tabela do livro (Memorias, Previsoes e
       Clarividencia, Fluxo Temporal, Tempo de Vida Longo e Curto). O app so listava
       esses nomes dentro do texto do efeito: o jogador escolhia e nada era registrado,
       nem cobrado pelo nivel. Aqui a escolha vira dado, com a mesma trava de nivel que
       o criador ja usa para os efeitos (nivel do personagem + 2 por Restricao Extrema). */
    /* Vigor Contínuo convivendo com restrição de Exaustão é permitido pelo livro, mas só
       pelas reações: o card diz isso, senão o jogador acha que a redução também vale.
       (Fôlego Infinito nunca chega aqui — a combinação é barrada na entrada.) */
    window._hAvisoExaustao = function (itemId, hb) {
        if (!window.EFEITOS_ANTI_EXAUSTAO || !(itemId in window.EFEITOS_ANTI_EXAUSTAO)) return '';
        const c = window.conflitoExaustao && window.conflitoExaustao(hb);
        if (!c || c.efeitos.indexOf(itemId) < 0) return '';
        return '<div style="background:#f9731615;border:1px solid #f9731655;border-radius:8px;padding:7px 9px;margin-top:8px">'
            + '<div style="font-size:8px;font-weight:900;color:#fb923c">\u26a0 Vale só o ganho de reações</div>'
            + '<div style="font-size:7px;color:#9ca3af;line-height:1.45;margin-top:2px">Este Hatsu tem '
            + c.nomesRestricoes.join(' e ') + ', que impõe Exaustão. A redução de Exaustão NÃO se aplica aqui — '
            + 'o livro permite levar o efeito junto apenas pelas reações.</div></div>';
    };

    window._hSubefeitoPicker = function (itemId, hb, cor) {
        const t = (window.SUBEFEITOS_DB || {})[itemId];
        if (!t) return '';
        const char = state.currentChar || {};
        const charLevel = parseInt(char.level) || 0;
        const extremas = window.contarRestricoesExtremas ? window.contarRestricoesExtremas(hb) : 0;
        const nivelEfetivo = window.nivelAcessoComExtremas
            ? window.nivelAcessoComExtremas(charLevel, extremas) : charLevel;
        const atual = String(((hb && hb.specialChoices) || {})[itemId + '_sub'] || '');
        let grupo = '';
        const corpo = t.opcoes.map(function (o) {
            let cab = '';
            if (o.grupo !== grupo) {
                grupo = o.grupo;
                cab = '<div style="font-size:7px;font-weight:900;color:#6b7280;text-transform:uppercase;letter-spacing:1px;margin:6px 0 3px">' + o.grupo + '</div>';
            }
            const on = atual === o.nome;
            const bloq = nivelEfetivo < o.nivel;
            const nomeJs = o.nome.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
            const click = bloq
                ? "event.stopPropagation();alert('\u274c Requisito n\u00e3o atendido\\n\\n" + nomeJs + " pede N\u00edvel " + o.nivel + " (seu acesso \u00e9 " + nivelEfetivo + ")')"
                : "event.stopPropagation();window._hSetSpecialChoice('" + itemId + "_sub','" + nomeJs + "')";
            return cab
                + '<button onclick="' + click + '" style="width:100%;text-align:left;padding:7px 9px;margin-bottom:4px;border-radius:8px;cursor:pointer;'
                + 'border:1.5px solid ' + (on ? cor : bloq ? '#7f1d1d55' : '#1f2937') + ';background:' + (on ? cor + '22' : 'transparent') + '">'
                + '<div style="font-size:8px;font-weight:900;color:' + (on ? cor : bloq ? '#f87171' : '#d1d5db') + '">'
                + (bloq ? '\u{1f512} ' : on ? '\u2713 ' : '') + 'Nv' + o.nivel + ' \u00b7 ' + o.nome + '</div>'
                + '<div style="font-size:7px;color:#6b7280;line-height:1.45;margin-top:2px">' + o.desc + '</div>'
                + (o.req && !/^N[\u00ed i]vel\s+\d+$/i.test(o.req)
                    ? '<div style="font-size:7px;color:#9ca3af;margin-top:2px">Pr\u00e9-requisito: ' + o.req + '</div>' : '')
                + '</button>';
        }).join('');
        return '<div style="margin-top:8px" onclick="event.stopPropagation()">'
            + '<div style="font-size:8px;font-weight:700;color:' + cor + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:3px">\u{1f52e} Qual efeito de ' + t.pai + '?</div>'
            + corpo
            + (atual ? '' : '<div style="font-size:8px;color:#f87171;margin-top:3px">\u26a0 Escolha o efeito.</div>')
            + '</div>';
    };

    // Por meio de QUEM o Dano/Cura Focal acontece. Alocar o Focal num constructo, arma ou
    // criatura não muda o número: muda quem bate. Com uma origem escolhida, é ELA que causa
    // os 2d6 e o Hatsu não causa dano por si.
    window._hOrigemFocalPicker = function (hb, cor) {
        const sc = (hb && hb.specialChoices) || {};
        const atual = String(sc['eg15_veiculo'] || 'usuario');
        const txt = String(sc['eg15_veiculo_txt'] || '');
        const comprados = [].concat(hb.rg || [], hb.rc || [], hb.eg || [], hb.ec || []);
        const mapa = window.ORIGEM_DANO_IDS || {};
        // Só oferece origens que o jogador REALMENTE comprou neste Hatsu.
        const doHatsu = Object.keys(mapa).filter(function (id) { return comprados.indexOf(id) >= 0; });
        const botao = function (val, rotulo) {
            const on = atual === val;
            return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'eg15_veiculo\',\'' + val + '\')" '
                + 'style="padding:7px 10px;border-radius:8px;font-size:8px;font-weight:700;cursor:pointer;text-align:left;border:1.5px solid '
                + (on ? cor : '#1f2937') + ';background:' + (on ? cor + '22' : 'transparent')
                + ';color:' + (on ? cor : '#9ca3af') + '">' + rotulo + '</button>';
        };
        return '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + cor + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
            + '<div style="font-size:8px;font-weight:900;color:' + cor + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">⚔ Quem causa esse dano?</div>'
            + '<div style="font-size:8px;color:#6b7280;margin-bottom:8px;line-height:1.5">O padrão é o usuário. Escolhendo outra origem, o dano passa a ser causado <b>por ela</b>, não pelo usuário diretamente. Para ter dano fora dela, compre e atribua ao próprio usuário.</div>'
            + '<div style="display:flex;flex-direction:column;gap:5px">'
            + botao('usuario', '🙋 O usuário (direto)')
            + doHatsu.map(function (id) { return botao(id, '🧩 ' + mapa[id]); }).join('')
            + botao('texto', '✏️ Outro (descrever)')
            + '</div>'
            + (atual === 'texto'
                ? '<input type="text" value="' + txt.replace(/"/g, '&quot;') + '" placeholder="Ex: Marionete de aura, Lâmina flutuante..."'
                  + ' onchange="window._hSetSpecialChoice(\'eg15_veiculo_txt\', this.value)"'
                  + ' oninput="window._hSetSpecialText(\'eg15_veiculo_txt\', this.value)"'
                  + ' style="width:100%;box-sizing:border-box;margin-top:7px;background:#0a0f1a;border:1.5px solid '
                  + (txt ? cor : '#374151') + ';border-radius:8px;padding:8px 10px;color:#fff;font-size:10px;outline:none">'
                  + (txt ? '' : '<div style="font-size:8px;color:#f87171;margin-top:4px">\u26a0 Descreva a origem, senão o dano volta a ser do usuário.</div>')
                : '')
            + (doHatsu.length === 0 && atual !== 'texto'
                ? '<div style="font-size:8px;color:#4b5563;margin-top:7px;font-style:italic">Compre um efeito de constructo, criatura ou arma forjada para ele aparecer como opção.</div>'
                : '')
            + '</div>';
    };

    function renderR(items, arr, tipo) {
        const PURE_PN = { leve:1, moderada:2, pesada:3, extrema:4 };
        return items.map(function(item) {
            var sel = arr.includes(item.id);
            var pw = item.peso || 'leve';
            var p  = palR[pw] || palR.leve;
            var hb = state.hatsuBuilder;
            var isPure = !!(hb && hb.pureRestrictions && hb.pureRestrictions[item.id]);
            var loreOpen = !!(hb && hb.openLore && hb.openLore[item.id]);
            var hasAlt = !!(item.bnf && /\s[Oo][Uu]\s/.test(item.bnf));
            var choiceKey = (hb && hb.beneficioChoices) ? hb.beneficioChoices[item.id] : undefined;
            var needsChoice = sel && !isPure && hasAlt && choiceKey === null && !['rg_l9','rg_l10','rt_m1'].includes(item.id);
            var borderColor = isPure ? '#fbbf24' : sel ? (needsChoice ? '#fb923c' : p.bs) : p.bun;
            var purePn = PURE_PN[pw] || 0;

            var choiceHtml = '';
            if (sel && !isPure && hasAlt && item.id !== 'rma_m2' && item.id !== 're_p1' && !['rg_l9','rg_l10','rt_m1'].includes(item.id)) {
                var opts = item.bnf.split(/\s[Oo][Uu]\s/);
                if (!window._hBnfOpts) window._hBnfOpts = {};
                window._hBnfOpts[item.id] = opts.map(function(o){ return o.trim(); });
                var optBtns = opts.map(function(opt, idx) {
                    var isSel = choiceKey === opt.trim();
                    return '<button onclick="event.stopPropagation();window._hSetBeneficioChoiceIdx(\'' + item.id + '\',' + idx + ');return false"'
                        + ' style="text-align:left;padding:7px 10px;border-radius:7px;border:1.5px solid '
                        + (isSel ? '#4ade80' : '#1f2937')
                        + ';background:' + (isSel ? '#4ade8018' : '#0d1117')
                        + ';cursor:pointer;font-size:9px;font-weight:' + (isSel ? '700' : '400')
                        + ';color:' + (isSel ? '#4ade80' : '#9ca3af') + '">'
                        + (isSel ? '✓ ' : '') + opt.trim() + '</button>';
                }).join('');
                choiceHtml = '<div style="margin-top:8px;padding:8px;background:#060a10;border-radius:8px;border:1px solid '
                    + (needsChoice ? '#fb923c44' : '#1f2937') + '">'
                    + '<div style="font-size:8px;font-weight:700;color:' + (needsChoice ? '#fb923c' : '#6b7280')
                    + ';margin-bottom:6px;text-transform:uppercase;letter-spacing:1px">'
                    + (needsChoice ? '⚠ Escolha um benefício:' : '✓ Benefício escolhido:') + '</div>'
                    + '<div style="display:flex;flex-direction:column;gap:4px">' + optBtns + '</div></div>';
            }

            // ── Quantidade, para os benefícios cobrados por unidade ──────────────
            // rg_e1 (por membro), rg_v9 (por Reação) e rg_v12 (a cada 2 Graus) valem
            // "por X", e até aqui não havia onde dizer quanto é X — o desconto saía
            // errado ou não saía. O seletor só aparece depois que a opção de AURA foi
            // escolhida, nos dois que têm escolha; o rg_v12 não tem " ou " no benefício,
            // então aparece direto.
            var qtdHtml = '';
            var _cfgQ = (window.CUSTO_AURA_QUANTIDADE || {})[item.id];
            if (sel && !isPure && _cfgQ) {
                var _escQ = String(choiceKey || '').toLowerCase();
                var _liberado = !_cfgQ.exigeEscolhaAura
                    || _escQ.indexOf('aura') >= 0 || _escQ.indexOf('%') >= 0;
                if (_liberado) {
                    var _qAtual = parseInt((hb && hb.specialChoices && hb.specialChoices[item.id + '_qtd'])) || 0;
                    var _passo = _cfgQ.porUnidade || 1;
                    var _btns = '';
                    for (var _q = 0; _q <= _cfgQ.max; _q += _passo) {
                        var _on = _qAtual === _q;
                        _btns += '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\''
                            + item.id + '_qtd\',' + _q + ');return false"'
                            + ' style="width:28px;height:28px;border-radius:7px;font-family:Orbitron,sans-serif;font-weight:900;font-size:11px;cursor:pointer;border:1.5px solid '
                            + (_on ? '#4ade80' : '#1f2937') + ';background:' + (_on ? '#4ade8018' : '#0d1117')
                            + ';color:' + (_on ? '#4ade80' : '#9ca3af') + '">' + (_q === 0 ? '\u2013' : _q) + '</button>';
                    }
                    var _efeito = window.custoAuraQuantidade
                        ? window.custoAuraQuantidade(item.id, (hb && hb.specialChoices) || {}) : 0;
                    qtdHtml = '<div style="margin-top:8px;padding:8px;background:#060a10;border-radius:8px;border:1px solid #1f2937">'
                        + '<div style="font-size:8px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:1px">'
                        + _cfgQ.rotulo + '</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-top:1px">' + _cfgQ.nota + '</div>'
                        + '<div style="display:flex;gap:4px;margin-top:6px;flex-wrap:wrap">' + _btns + '</div>'
                        + '<div style="font-size:9px;font-weight:900;margin-top:5px;color:'
                        + (_efeito === 0 ? '#6b7280' : (_efeito < 0 ? '#4ade80' : '#f87171')) + '">'
                        + (_efeito === 0 ? 'Sem efeito no custo'
                            : (_efeito < 0 ? _efeito + '% de aura' : '+' + _efeito + '% de aura')) + '</div>'
                        + '</div>';
                }
            }

            // Restrições com P.N automático: exibe badge fixo, sem toggle pura
            var AUTO_PN = { 'rg_e9': 7, 'rg_p3': 3, 'ri_p3': 3 };
            var pureToggleHtml = '';
            if (sel && AUTO_PN[item.id] !== undefined) {
                pureToggleHtml = '<div style="margin-top:8px;padding:5px 10px;border-radius:7px;border:1.5px solid #4ade8055;background:#4ade8018;font-size:8px;font-weight:900;color:#4ade80;display:inline-block">⚡ +' + AUTO_PN[item.id] + ' P.N automático</div>';
            } else if (sel && tipo === 'rg') {
                // Pure toggle button (only for general restrictions without auto P.N)
                pureToggleHtml = '<div style="margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap">'
                    + '<button onclick="event.stopPropagation();window._hTogglePure(\'' + item.id + '\');return false"'
                    + ' style="padding:5px 10px;border-radius:7px;border:1.5px solid '
                    + (isPure ? '#fbbf24' : '#374151')
                    + ';background:' + (isPure ? '#fbbf2418' : '#0d1117')
                    + ';cursor:pointer;font-size:8px;font-weight:900;color:' + (isPure ? '#fbbf24' : '#6b7280')
                    + ';text-transform:uppercase;letter-spacing:1px;transition:all .15s">'
                    + (isPure ? '✓ Pura — +' + purePn + ' P.N' : '🔄 Usar como Pura (+' + purePn + ' P.N)')
                    + '</button>'
                    + (isPure ? '<span style="font-size:8px;color:#6b7280;font-style:italic">Converte benefício em '
                        + purePn + ' P.N extra' + (pw === 'extrema' ? ' · permite repetir efeito' : '') + '</span>' : '')
                    + '</div>';
            }

            // Special: rg_p8 needs a text input for the specific location/condition
            var specialInputHtml = '';
            // rg_l9 and rg_l10: ask alcance or área
            var ALCANCE_AREA_IDS = ['rg_l9','rg_l10'];
            if (sel && ALCANCE_AREA_IDS.includes(item.id)) {
                var aaVal = (hb && hb.specialChoices && hb.specialChoices[item.id]) || '';
                // rg_l9 e rg_l10 concedem os mesmos metros de Alcance (3m) e Área (1,5m) — a taxa de
                // Alcance agora é 1,5m/grau (igual à de Área), então rg_l9 só precisa do dobro de graus
                // pra chegar nos mesmos 3m (corrige bug antigo que mostrava 1,5m pra rg_l9 no Alcance).
                var aaBonusAlc = '+3m';
                var aaBonusArea = '+1,5m';
                specialInputHtml = '<div style="margin-top:8px" onclick="event.stopPropagation()">'
                    + '<div style="font-size:8px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">📍 Bônus em:</div>'
                    + '<div style="display:flex;gap:6px">'
                    + ['Alcance','Área'].map(function(o) {
                        var active = aaVal === o;
                        var label = o === 'Alcance' ? '📐 Alcance (' + aaBonusAlc + ')' : '🔵 Área (' + aaBonusArea + ')';
                        return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'' + item.id + '\',\'' + o + '\')" '
                            + 'style="flex:1;padding:7px;border-radius:8px;font-size:8px;font-weight:900;cursor:pointer;border:1.5px solid '
                            + (active ? p.bs : '#1f2937') + ';background:' + (active ? p.bs + '22' : 'transparent')
                            + ';color:' + (active ? p.bs : '#9ca3af') + ';transition:all .15s">' + label + '</button>';
                    }).join('')
                    + '</div>'
                    + (aaVal ? '<div style="font-size:8px;color:' + p.bs + ';margin-top:4px">✓ ' + aaVal + '</div>' : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha alcance ou área</div>')
                    + '</div>';
            }
            // Special: rg_l17 (Condição Levemente Hostil) — bnf usa "Acerto/Dano", ambíguo por si só;
            // após escolher a favor/contra o alvo (choiceHtml acima), pede uma 2ª escolha: Acerto ou Dano.
            if (sel && item.id === 'rg_l17') {
                var l17Top = choiceKey || '';
                if (l17Top) {
                    var l17Val = (hb && hb.specialChoices && hb.specialChoices['rg_l17']) || '';
                    specialInputHtml += '<div style="margin-top:8px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:700;color:' + p.bs + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">⚔️ Aplicar em:</div>'
                        + '<div style="display:flex;gap:6px">'
                        + ['Acerto','Dano'].map(function(o) {
                            var active = l17Val === o;
                            return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'rg_l17\',\'' + o + '\')" '
                                + 'style="flex:1;padding:7px;border-radius:8px;font-size:9px;font-weight:900;cursor:pointer;border:1.5px solid '
                                + (active ? p.bs : '#1f2937') + ';background:' + (active ? p.bs + '22' : 'transparent')
                                + ';color:' + (active ? p.bs : '#9ca3af') + '">' + o + '</button>';
                        }).join('')
                        + '</div>'
                        + (l17Val ? '<div style="font-size:8px;color:' + p.bs + ';margin-top:4px">✓ ' + l17Val + '</div>' : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha Acerto ou Dano</div>')
                        + '</div>';
                }
            }
            // Special: rt_m1 (Perde 5% de aura extra ao errar) — o benefício é "Se atingir,
            // causa 1 Condição fraca adicional". O jogador escolhe QUAL condição aqui, na
            // criação. A lista vem de CONDICOES_POR_NIVEL (js/data/hatsu-db.js), a mesma do
            // Condição Perigosa — o bnf cita só alguns exemplos, mas valem todas as fracas.
            if (sel && item.id === 'rt_m1') {
                var m1Val = (hb && hb.specialChoices && hb.specialChoices['rt_m1']) || '';
                var fracas = ((window.CONDICOES_POR_NIVEL || {}).fracas) || [];
                specialInputHtml += '<div style="margin-top:8px" onclick="event.stopPropagation()">'
                    + '<div style="font-size:8px;font-weight:700;color:' + p.bs + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:3px">🩸 Condição aplicada ao atingir</div>'
                    + '<div style="font-size:8px;color:#6b7280;margin-bottom:6px">Escolha 1 Condição fraca. Ela entra quando o ataque acerta.</div>'
                    + '<div style="display:flex;flex-wrap:wrap;gap:4px">'
                    + fracas.map(function(c) {
                        var active = m1Val === c;
                        return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'rt_m1\',\'' + c.replace(/'/g, "\\'") + '\')" '
                            + 'style="padding:5px 9px;border-radius:7px;font-size:8px;font-weight:700;cursor:pointer;border:1.5px solid '
                            + (active ? p.bs : '#1f2937') + ';background:' + (active ? p.bs + '22' : 'transparent')
                            + ';color:' + (active ? p.bs : '#9ca3af') + '">' + c + '</button>';
                    }).join('')
                    + '</div>'
                    + (m1Val ? '<div style="font-size:8px;color:' + p.bs + ';margin-top:5px">✓ ' + m1Val + '</div>'
                             : '<div style="font-size:8px;color:#f87171;margin-top:5px">⚠ Escolha a condição.</div>')
                    + '</div>';
            }
            // Graus "genéricos": o benefício diz "qualquer característica da Categoria",
            // então o jogador escolhe onde eles entram (ver _hGrauGenericoPicker).
            if (sel && !isPure) specialInputHtml += window._hGrauGenericoPicker(item.id, hb, p.bs);
            if (sel && !isPure) specialInputHtml += window._hGrauDirigidoPicker(item.id, hb, p.bs);
            if (sel) specialInputHtml += window._hSubefeitoPicker(item.id, hb, p.bs);
            if (sel) specialInputHtml += window._hAvisoExaustao(item.id, hb);
            if (sel && item.id === 'rg_p8') {
                /* A ÚNICA restrição repetível: uma compra por condição. As cópias são
                   entradas duplicadas em hb.rg (ver o comentário em nen-affinity.js), e o
                   texto de cada uma vive em specialChoices['rg_p8'], ['rg_p8#1'], …
                   O "@" é DECLARATIVO: o chip insere @Nome no texto e o cartão do Hatsu
                   destaca. Ele não condiciona o cálculo de nenhum efeito — a restrição
                   vale para o Hatsu TODO, como sempre valeu (decisão do Lucas em 11/12). */
                var _p8n = (hb.rg || []).filter(function (x) { return x === 'rg_p8'; }).length;
                var _p8nomes = window._hNomesDoHatsu ? window._hNomesDoHatsu(hb) : [];
                specialInputHtml = '<div style="margin-top:8px" onclick="event.stopPropagation()">';
                for (var _p8i = 0; _p8i < Math.max(1, _p8n); _p8i++) {
                    var _p8k = window.chaveCopia ? window.chaveCopia('rg_p8', _p8i) : (_p8i ? 'rg_p8#' + _p8i : 'rg_p8');
                    var _p8v = (hb.specialChoices && hb.specialChoices[_p8k]) || '';
                    specialInputHtml += '<div style="' + (_p8i ? 'margin-top:8px;padding-top:8px;border-top:1px dashed #37415188;' : '') + '">'
                        + '<div style="font-size:8px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">'
                        + '📍 Condição ' + (_p8i + 1) + (_p8n > 1 ? ' de ' + _p8n : '') + '</div>'
                        + '<input type="text" value="' + _p8v.replace(/"/g, '&quot;') + '" placeholder="Ex: Sob a chuva, No topo de uma montanha..."'
                        + ' onchange="window._hSetSpecialChoice(\'' + _p8k + '\', this.value)"'
                        + ' oninput="window._hSetSpecialText(\'' + _p8k + '\', this.value);this.style.borderColor=this.value?\'#4ade80\':\'#374151\'"'
                        + ' style="width:100%;box-sizing:border-box;background:#0a0f1a;border:1.5px solid ' + (_p8v ? '#4ade80' : '#374151') + ';border-radius:8px;padding:8px 10px;color:#fff;font-size:11px">'
                        + (_p8v ? '<div style="font-size:8px;color:#4ade80;margin-top:4px">✓ ' + _p8v.replace(/</g, '&lt;') + '</div>'
                                : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Campo obrigatório.</div>');
                    if (_p8nomes.length) {
                        specialInputHtml += '<div style="margin-top:5px;display:flex;flex-wrap:wrap;gap:4px;align-items:center">'
                            + '<span style="font-size:8px;color:#6b7280">Vincular com @:</span>'
                            + _p8nomes.map(function (nm) {
                                return '<button onclick="event.stopPropagation();window._hRgP8Mencao(' + _p8i + ',\''
                                    + nm.replace(/'/g, "\\'") + '\')" style="font-size:8px;padding:3px 7px;border-radius:999px;border:1px solid #3b82f655;background:#1e3a8a22;color:#93c5fd;cursor:pointer">@'
                                    + nm.replace(/</g, '&lt;') + '</button>';
                            }).join('')
                            + '</div>';
                    }
                    specialInputHtml += '</div>';
                }
                specialInputHtml += '<div style="margin-top:9px;display:flex;gap:5px">'
                    + '<button onclick="event.stopPropagation();window._hRgP8Add()" style="flex:1;font-size:9px;font-weight:900;padding:6px;border-radius:8px;border:1.5px solid #4ade8066;background:#4ade8018;color:#4ade80;cursor:pointer">+ outra condição</button>'
                    + (_p8n > 1 ? '<button onclick="event.stopPropagation();window._hRgP8Del()" style="flex:1;font-size:9px;font-weight:900;padding:6px;border-radius:8px;border:1.5px solid #f8717166;background:#f8717118;color:#f87171;cursor:pointer">− remover a última</button>' : '')
                    + '</div>'
                    + '<div style="font-size:8px;color:#6b7280;margin-top:5px">Cada condição divide o custo de aura pela metade de novo, com piso de 5%.</div>'
                    + '</div>';
            }
            // Special: rg_v10 Zetsu por Falha — choose rodadas and alcance/area
            if (sel && item.id === 'rg_v10') {
                var v10Val = (hb && hb.specialChoices && hb.specialChoices['rg_v10']) || {};
                if (typeof v10Val === 'string') v10Val = {}; // migrate old
                var v10Rodadas = v10Val.rodadas || 0;
                var v10Tipo = v10Val.tipo || '';
                var rodadasOpts = [1,2,3,4,5,6];
                specialInputHtml += '<div style="margin-top:8px" onclick="event.stopPropagation()">'
                    + '<div style="font-size:8px;font-weight:700;color:' + p.bs + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">⚡ Zetsu por Falha — configure o risco:</div>'
                    // Rodadas picker
                    + '<div style="font-size:8px;color:#9ca3af;font-weight:700;margin-bottom:5px">🔄 Rodadas de Zetsu (= bônus de graus):</div>'
                    + '<div style="display:flex;gap:4px;margin-bottom:10px">'
                    + rodadasOpts.map(function(n) {
                        var active = v10Rodadas === n;
                        return '<button onclick="event.stopPropagation();(function(){'
                            + 'var sc=state.hatsuBuilder.specialChoices||{};'
                            + 'if(!sc.rg_v10||typeof sc.rg_v10!==\'object\')sc.rg_v10={};'
                            + 'sc.rg_v10.rodadas='+n+';'
                            + 'state.hatsuBuilder.specialChoices=sc;'
                            + 'renderHatsuInPlace();'
                            + '})()" '
                            + 'style="flex:1;padding:7px 4px;border-radius:7px;font-size:11px;font-weight:900;cursor:pointer;border:1.5px solid '
                            + (active ? p.bs : '#1f2937') + ';background:' + (active ? p.bs+'22' : 'transparent')
                            + ';color:' + (active ? p.bs : '#6b7280') + '">' + n + '</button>';
                    }).join('')
                    + '</div>'
                    // Alcance ou Área
                    + '<div style="font-size:8px;color:#9ca3af;font-weight:700;margin-bottom:5px">📍 Aplicar graus em:</div>'
                    + '<div style="display:flex;gap:6px;margin-bottom:8px">'
                    + ['Alcance','Área'].map(function(o) {
                        var active = v10Tipo === o;
                        return '<button onclick="event.stopPropagation();(function(){'
                            + 'var sc=state.hatsuBuilder.specialChoices||{};'
                            + 'if(!sc.rg_v10||typeof sc.rg_v10!==\'object\')sc.rg_v10={};'
                            + 'sc.rg_v10.tipo=\'' + o + '\';'
                            + 'state.hatsuBuilder.specialChoices=sc;'
                            + 'renderHatsuInPlace();'
                            + '})()" '
                            + 'style="flex:1;padding:7px;border-radius:8px;font-size:9px;font-weight:900;cursor:pointer;border:1.5px solid '
                            + (active ? p.bs : '#1f2937') + ';background:' + (active ? p.bs+'22' : 'transparent')
                            + ';color:' + (active ? p.bs : '#9ca3af') + '">'
                            + (o === 'Alcance' ? '📐' : '🔵') + ' ' + o + '</button>';
                    }).join('')
                    + '</div>'
                    + (v10Rodadas && v10Tipo
                        ? '<div style="font-size:9px;font-weight:700;color:' + p.bs + ';padding:6px 10px;background:' + p.bs + '18;border-radius:8px">'
                          + '✓ +' + v10Rodadas + ' Grau(s) em ' + v10Tipo + ' — risco: ' + v10Rodadas + ' rod. de Zetsu'
                          + '</div>'
                        : '<div style="font-size:8px;color:#f87171;margin-top:2px">⚠ Escolha as rodadas e onde aplicar</div>')
                    + '</div>';
            }
            if (sel && item.id === 'rg_e5') {
                var jurVal = (hb && hb.specialChoices && hb.specialChoices['rg_e5']) || '';
                specialInputHtml += '<div style="margin-top:8px" onclick="event.stopPropagation()">'
                    + '<div style="font-size:8px;font-weight:700;color:#fb923c;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">⚔️ Escreva seu Juramento:</div>'
                    + '<textarea placeholder="Ex: Juro que nunca usarei meu Nen contra aliados..." rows="3"'
                    + ' onchange="window._hSetSpecialChoice(\'rg_e5\', this.value)"'
                    + ' oninput="window._hSetSpecialText(\'rg_e5\', this.value);this.style.borderColor=this.value?\'#fb923c\':\'#374151\'"'
                    + ' style="width:100%;box-sizing:border-box;background:#0a0f1a;border:1.5px solid ' + (jurVal ? '#fb923c' : '#374151') + ';border-radius:8px;padding:8px 10px;color:#fff;font-size:10px;outline:none;resize:vertical;transition:border-color .15s;font-family:Rajdhani,sans-serif">'
                    + jurVal.replace(/</g,'&lt;').replace(/>/g,'&gt;')
                    + '</textarea>'
                    + (jurVal ? '<div style="font-size:8px;color:#fb923c;margin-top:4px;font-style:italic">"' + jurVal + '"</div>' : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ O juramento deve ser escrito para ativar o bônus</div>')
                    + '</div>';
            }
            // Special: rg_m8 Explicar o Hatsu — escolhe a Condição Média aplicada
            if (sel && item.id === 'rg_m8') {
                var m8Val = (hb && hb.specialChoices && hb.specialChoices['rg_m8']) || '';
                var MEDIA_CONDITIONS = ['Agarrado','Imobilizado','Atordoado','Sangramento Leve (2d4)','Fragilizado','Desorientado'];
                specialInputHtml += '<div style="margin-top:8px" onclick="event.stopPropagation()">'
                    + '<div style="font-size:8px;font-weight:700;color:' + p.bs + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">🩸 Escolha a Condição Média Aplicada:</div>'
                    + '<div style="display:flex;flex-wrap:wrap;gap:4px">'
                    + MEDIA_CONDITIONS.map(function(c) {
                        var active = m8Val === c;
                        return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'rg_m8\',\'' + c + '\')" '
                            + 'style="padding:4px 8px;border-radius:7px;font-size:8px;font-weight:' + (active?'900':'600') + ';cursor:pointer;border:1.5px solid ' + (active ? p.bs : '#1f2937') + ';background:' + (active ? p.bs + '22' : 'transparent') + ';color:' + (active ? p.bs : '#9ca3af') + ';white-space:nowrap">' + c + '</button>';
                    }).join('')
                    + '</div>'
                    + (m8Val ? '<div style="font-size:8px;color:' + p.bs + ';margin-top:5px">✓ Condição: ' + m8Val + '</div>' : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha a condição aplicada</div>')
                    + '</div>';
            }
            // Special: re_p1 Inconsciente Após Uso — choose exactly 2 effects (general + category)
            if (sel && item.id === 're_p1') {
                var re1Chosen = (hb && hb.specialChoices && Array.isArray(hb.specialChoices['re_p1'])) ? hb.specialChoices['re_p1'] : [];
                var re1CharLevel = parseInt(char.level) || 0;
                var re1AllExtremas = [
                    ...(window.HATSU_DB.restricoes_gerais.extremas||[]),
                    ...(catDB && catDB.restricoes ? catDB.restricoes.filter(function(r){ return r.peso === 'extrema'; }) : [])
                ];
                var re1ExtremeCount = [...(hb.rg||[]), ...(hb.rc||[])].filter(function(rid){ return re1AllExtremas.some(function(r){ return r.id === rid; }); }).length;
                var re1EffLevel = Math.min(12, re1CharLevel + re1ExtremeCount * 2);
                var re1Gerais = (window.HATSU_DB.efeitos_gerais || []);
                var re1CatEfs = (catDB && catDB.efeitos) ? catDB.efeitos : [];
                function re1ReqLevel(req) {
                    if (!req) return 0;
                    var m = req.match(/N[ií]vel\s+(\d+)/i);
                    return m ? parseInt(m[1]) : 0;
                }
                function re1CardHtml(eff, grp) {
                    var isSelected = re1Chosen.includes(eff.id);
                    var reqLvl = re1ReqLevel(eff.req);
                    var locked = reqLvl > re1EffLevel;
                    var maxed = !isSelected && re1Chosen.length >= 2;
                    var disabled = locked || maxed;
                    var color = grp === 'geral' ? '#9ca3af' : p.bs;
                    return '<div onclick="event.stopPropagation();' + (disabled ? '' : 'window._hToggleReP1Effect(\'' + eff.id + '\')') + '"'
                        + ' style="padding:7px 10px;border-radius:8px;border:1.5px solid '
                        + (isSelected ? color : disabled ? '#1f293788' : '#1f2937')
                        + ';background:' + (isSelected ? color + '22' : 'transparent')
                        + ';cursor:' + (disabled ? 'not-allowed' : 'pointer')
                        + ';opacity:' + (disabled && !isSelected ? '0.5' : '1')
                        + ';margin-bottom:4px;transition:all .15s">'
                        + '<div style="display:flex;align-items:center;gap:6px">'
                        + '<span style="font-size:7px;font-weight:900;padding:2px 5px;border-radius:4px;background:' + color + '33;color:' + color + ';text-transform:uppercase;flex-shrink:0">'
                        + (grp === 'geral' ? 'GER' : 'CAT') + '</span>'
                        + '<div style="flex:1;min-width:0">'
                        + '<div style="font-size:9px;font-weight:' + (isSelected ? '900' : '700') + ';color:' + (isSelected ? color : disabled ? '#374151' : '#d1d5db') + '">'
                        + (isSelected ? '✓ ' : '') + eff.nome + '</div>'
                        + (eff.req ? '<div style="font-size:7px;color:' + (locked ? '#f87171' : '#6b7280') + ';margin-top:1px">' + eff.req + (locked ? ' 🚫' : '') + '</div>' : '')
                        + '</div></div></div>';
                }
                specialInputHtml += '<div style="margin-top:8px" onclick="event.stopPropagation()">'
                    + '<div style="font-size:8px;font-weight:700;color:' + p.bs + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:2px">⚡ Escolha 2 Efeitos (' + re1Chosen.length + '/2)</div>'
                    + '<div style="font-size:8px;color:#6b7280;margin-bottom:8px">Nível efetivo: ' + re1EffLevel + ' — efeitos bloqueados não satisfazem o requisito</div>'
                    + '<div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:5px;text-transform:uppercase;letter-spacing:1px">🌐 Efeitos Gerais</div>'
                    + re1Gerais.map(function(e){ return re1CardHtml(e, 'geral'); }).join('')
                    + '<div style="font-size:8px;font-weight:700;color:' + p.bs + ';margin-top:8px;margin-bottom:5px;text-transform:uppercase;letter-spacing:1px">⚡ Efeitos de Categoria</div>'
                    + re1CatEfs.map(function(e){ return re1CardHtml(e, 'cat'); }).join('')
                    + (re1Chosen.length === 2
                        ? '<div style="font-size:9px;font-weight:700;color:' + p.bs + ';padding:6px 10px;background:' + p.bs + '18;border-radius:8px;margin-top:6px">✓ '
                          + re1Chosen.map(function(id){
                              var ef = re1Gerais.find(function(e){ return e.id===id; }) || re1CatEfs.find(function(e){ return e.id===id; });
                              return ef ? ef.nome : id;
                            }).join(' + ')
                          + '</div>'
                        : '<div style="font-size:8px;color:#f87171;margin-top:6px">⚠ Selecione exatamente 2 efeitos</div>')
                    + '</div>';
            }
            // Special: rma_m2 Zetsu Interrompe — choose benefit
            if (sel && item.id === 'rma_m2') {
                var rma2Val = (hb && hb.specialChoices && hb.specialChoices['rma_m2']) || '';
                var rma2opts = [['Dano Sanidade','💜','+2 San/rod'],['Bônus Jogadas','⚡','+2 jogadas']];
                specialInputHtml += '<div style="margin-top:8px" onclick="event.stopPropagation()">'
                    + '<div style="font-size:8px;font-weight:700;color:' + p.bs + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">⚡ Escolha o efeito:</div>'
                    + '<div style="display:flex;gap:6px">'
                    + rma2opts.map(function(op) {
                        var active = rma2Val === op[0];
                        return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'rma_m2\',\'' + op[0] + '\')" '
                            + 'style="flex:1;padding:7px;border-radius:8px;font-size:8px;font-weight:900;cursor:pointer;border:1.5px solid '
                            + (active ? p.bs : '#1f2937') + ';background:' + (active ? p.bs + '22' : 'transparent')
                            + ';color:' + (active ? p.bs : '#9ca3af') + ';transition:all .15s">'
                            + op[1] + ' ' + op[0] + ' <span style="font-size:7px;opacity:.7;display:block">' + op[2] + '</span></button>';
                    }).join('')
                    + '</div>'
                    + (rma2Val ? '<div style="font-size:8px;color:' + p.bs + ';margin-top:4px">✓ ' + rma2Val + '</div>' : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha o efeito do Zetsu</div>')
                    + '</div>';
            }

            return '<div onclick="window._hToggleR(\'' + item.id + '\',\'' + tipo + '\')"'
                + ' style="padding:8px;border-radius:10px;border:2px solid ' + borderColor
                + ';background:' + (isPure ? '#fbbf2408' : sel ? p.bg : 'transparent')
                + ';cursor:pointer;margin-bottom:8px;transition:all .15s">'
                + '<div style="display:flex;align-items:flex-start;gap:8px;">'
                + '<span style="font-size:7px;font-weight:900;padding:2px 5px;border-radius:4px;background:' + p.badge + ';color:' + p.bt + ';text-transform:uppercase;flex-shrink:0;margin-top:2px">'
                + pw.substring(0,3).toUpperCase() + '</span>'
                + (pw === 'variavel'
                    ? '<button onclick="event.stopPropagation();window._hShowVariavelInfo(this)" style="background:transparent;border:1px solid ' + p.bt + '77;border-radius:50%;width:14px;height:14px;line-height:12px;padding:0;margin-top:2px;cursor:pointer;font-size:8px;font-weight:900;color:' + p.bt + ';flex-shrink:0" title="O que são Restrições Variáveis?">i</button>'
                    : '')
                + '<div style="flex:1;min-width:0">'
                + '<div style="font-size:9px;font-weight:900;text-transform:uppercase;color:' + (isPure ? '#fbbf24' : sel ? p.bs : '#d1d5db') + ';line-height:1.2">'
                + item.nome + (sel ? ' <span style="color:' + (isPure ? '#fbbf24' : p.bt) + '">✓</span>' : '') + '</div>'
                + '<div style="font-size:8px;color:#6b7280;font-style:italic;margin-top:3px;line-height:1.4">' + item.desc
                +   (window.notaIcone ? window.notaIcone(item) : '') + '</div>'
                + (isPure
                    ? '<div style="font-size:8px;font-weight:700;color:#fbbf24;margin-top:4px">⚡ Pura: +' + purePn + ' P.N</div>'
                    : '<div style="font-size:8px;font-weight:700;color:' + p.bt + ';margin-top:4px">⚡ ' + item.bnf + '</div>')
                + '</div></div>'
                + (isPure ? '' : choiceHtml)
                + (isPure ? '' : qtdHtml)
                + pureToggleHtml
                + specialInputHtml
                + (item.lore
                    ? '<div style="margin-top:6px" onclick="event.stopPropagation()">'
                        + '<button onclick="event.stopPropagation();window._hToggleLore(\'' + item.id + '\')" style="background:transparent;border:none;padding:0;font-size:7px;font-weight:900;color:#4b5563;cursor:pointer;text-transform:uppercase;letter-spacing:1px">'
                        + (loreOpen ? '▾ ' : '▸ ') + '📖 Dicionário'
                        + '</button>'
                        + (loreOpen
                            ? '<div style="margin-top:4px;padding:8px;background:#0a0f1a;border:1px solid ' + p.bs + '33;border-radius:8px;font-size:8px;color:#9ca3af;line-height:1.5">' + item.lore + '</div>'
                            : '')
                        + '</div>'
                    : '')
                + '</div>';
        }).join('');
    }

    // ── Filter bar helper ──────────────────────────────────────────────────────
    function buildFilterBar(showStatusFilter = true, accentColor = '#9ca3af') {
        const ft = hb.filterText || '';
        const fs = hb.filterStatus || 'todos';
        const statusOpts = [
            { id:'todos',       label:'Todos' },
            { id:'selecionados',label:'✓ Selecionados' },
            { id:'disponiveis', label:'✅ Disponíveis' },
            { id:'bloqueados',  label:'🚫 Bloqueados' },
        ];
        const statusBtns = showStatusFilter ? statusOpts.map(o => {
            const active = fs === o.id;
            return `<button onclick="window._hSetFilter('filterStatus','${o.id}')"
                style="padding:4px 9px;border-radius:7px;border:1.5px solid ${active ? accentColor : '#1f2937'};background:${active ? accentColor+'22' : 'transparent'};color:${active ? accentColor : '#6b7280'};font-size:8px;font-weight:${active?'900':'600'};cursor:pointer;white-space:nowrap;transition:all .1s">${o.label}</button>`;
        }).join('') : '';
        return `
        <div style="margin-bottom:12px">
            <div style="display:flex;gap:6px;margin-bottom:8px">
                <div style="position:relative;flex:1">
                    <span style="position:absolute;left:10px;top:50%;transform:translateY(-50%);font-size:12px;color:#4b5563">🔍</span>
                    <input id="hb-filter-input" type="text" value="${ft.replace(/"/g,'&quot;')}" placeholder="Buscar efeito..."
                        onkeydown="if(event.key==='Enter'){window._hSetFilterText(this.value);}"
                        style="width:100%;box-sizing:border-box;background:#0a0f1a;border:1.5px solid ${ft ? accentColor : '#1f2937'};border-radius:9px;padding:8px 10px 8px 30px;color:#fff;font-size:11px;outline:none;transition:border-color .15s"
                        oninput="this.style.borderColor=this.value?'${accentColor}':'#1f2937'">
                </div>
                <button onclick="window._hSetFilterText(document.getElementById('hb-filter-input').value)"
                    style="padding:8px 14px;border-radius:9px;background:${accentColor};color:#000;border:none;font-size:11px;font-weight:900;cursor:pointer;flex-shrink:0;font-family:'Orbitron',sans-serif">🔍</button>
                ${ft ? `<button onclick="window._hSetFilterText('');document.getElementById('hb-filter-input').value='';"
                    style="padding:8px 12px;border-radius:9px;background:#1f2937;color:#9ca3af;border:none;font-size:11px;font-weight:900;cursor:pointer;flex-shrink:0">✕</button>` : ''}
            </div>
            ${showStatusFilter ? `<div style="display:flex;flex-wrap:wrap;gap:4px">${statusBtns}</div>` : ''}
        </div>`;
    }

    function renderE(items, arr, tipo, color, maxLevelOverride) {
        const char = state.currentChar;
        const charLevel = parseInt(char.level) || 0;
        const getMod = v => Math.floor(((v||10) - 10) / 2);
        const attrMod = k => getMod(char.attributes && char.attributes[k] ? char.attributes[k].value : 10);

        // Verifica se Kamikaze (rg_e6) está selecionado → ignora todos os pré-requisitos de efeitos
        const kamikazeActive = (hb.rg||[]).includes('rg_e6');

        // Verifica se há restrição extrema PURA ativa → permite selecionar mesmo efeito múltiplas vezes
        const pureRestr = hb.pureRestrictions || {};
        const allRDB_check = [];
        const rgCheck = window.HATSU_DB && window.HATSU_DB.restricoes_gerais;
        if (rgCheck) ['leves','moderadas','pesadas','variaveis','extremas'].forEach(k => {
            const peso = k === 'variaveis' ? 'variavel' : k.replace(/s$/,'');
            (rgCheck[k]||[]).forEach(r => allRDB_check.push({...r, peso}));
        });
        const hasPureExtreme =
            // rg_e9 (Vida por Poder) equivale a extrema pura: P.N automático habilita duplicatas
            (hb.rg||[]).includes('rg_e9') ||
            [...(hb.rg||[]), ...(hb.rc||[])].some(id =>
                pureRestr[id] && (allRDB_check.find(r => r.id === id) || {}).peso === 'extrema'
            );

        // P.N extremo disponível e quanto já foi gasto em duplicatas
        const extremePurePN = window.calcPNFromExtremeRestr ? window.calcPNFromExtremeRestr(hb) : 0;
        const dupPNUsed = window.calcDuplicatePNUsed ? window.calcDuplicatePNUsed(hb) : 0;
        const extremePNLeft = extremePurePN - dupPNUsed;

        // Parses a req string and returns { ok: bool, reason: string, bypassedByReforco: bool }
        function checkReq(req) {
            if (!req) return { ok: true, reason: '', bypassedByReforco: false };
            const reasons = [];

            // "Acesso a Reforço" — satisfied if char is REFORÇO/INTENSIFICAÇÃO or has access via affinity
            if (/acesso\s+a\s+refor[çc]o/i.test(req)) {
                const REFORCO_CLASSES = ['REFORÇO','INTENSIFICAÇÃO'];
                const hasReforcoAccess = REFORCO_CLASSES.includes(char.class) ||
                    (window.CATEGORY_AFFINITY && window.CATEGORY_AFFINITY[char.class] &&
                     (window.CATEGORY_AFFINITY[char.class]['REFORÇO'] || window.CATEGORY_AFFINITY[char.class]['INTENSIFICAÇÃO']));
                if (hasReforcoAccess) return { ok: true, reason: '', bypassedByReforco: true }; // bypass level cap too
            }

            // Nível X — sempre verificado, mesmo com Kamikaze ativo.
            //
            // Usa o nível EFETIVO, não o cru: cada Restrição Extrema vale +2 níveis de
            // acesso a efeitos. O acesso a OUTRAS categorias já considerava isso (via
            // acessoMaxPorCategoria), mas a própria categoria não — então um nível 1 com
            // Extrema enxergava efeitos nível 3 de outra categoria e não os da dele.
            const lvlMatch = req.match(/N[ií]vel\s+(\d+)/i);
            if (lvlMatch) {
                const needed = parseInt(lvlMatch[1]);
                const extremas = window.contarRestricoesExtremas ? window.contarRestricoesExtremas(hb) : 0;
                const nivelEfetivo = window.nivelAcessoComExtremas(charLevel, extremas);
                if (nivelEfetivo < needed) {
                    reasons.push(extremas > 0
                        ? `Nível ${needed} (seu acesso é ${nivelEfetivo}: nível ${charLevel} + 2 por Restrição Extrema — várias não acumulam)`
                        : `Nível ${needed} (você está no Nível ${charLevel})`);
                }
            }

            // Kamikaze ignora todos os outros requisitos (atributos, pré-requisitos de efeitos), mas não o nível
            if (kamikazeActive) return { ok: reasons.length === 0, reason: reasons.join(' • '), bypassedByReforco: false };

            // Handle "ATTR ou ATTR X+" pattern (e.g. "INT ou SAB 3+", "SAB ou INT 3+")
            // Must be checked BEFORE the generic per-attr pattern to avoid double-counting
            const orAttrPattern = /\b(FOR|DES|CON|INT|SAB|PRE)\s+ou\s+(FOR|DES|CON|INT|SAB|PRE)\s+(\d+)\+/gi;
            let orMatch;
            const handledByOr = new Set();
            while ((orMatch = orAttrPattern.exec(req)) !== null) {
                const a1 = orMatch[1].toUpperCase(), a2 = orMatch[2].toUpperCase(), min = parseInt(orMatch[3]);
                handledByOr.add(a1); handledByOr.add(a2);
                if (attrMod(a1) < min && attrMod(a2) < min) {
                    reasons.push(`mod. ${a1} ou ${a2} ${min}+ (atual: ${a1} ${attrMod(a1) >= 0?'+':''}${attrMod(a1)}, ${a2} ${attrMod(a2) >= 0?'+':''}${attrMod(a2)})`);
                }
            }

            // Handle remaining single "ATTR X+" not already covered by or-pattern
            const singleAttrPattern = /\b(FOR|DES|CON|INT|SAB|PRE)\s+(\d+)\+/gi;
            let sm;
            while ((sm = singleAttrPattern.exec(req)) !== null) {
                const attr = sm[1].toUpperCase(), min = parseInt(sm[2]);
                if (handledByOr.has(attr)) continue; // already handled
                // Check if this attr appears in an "ou" context in original string
                const orCtx = new RegExp(`(${attr})\\s+ou\\s+\\w+\\s+${min}\\+|\\w+\\s+ou\\s+(${attr})\\s+${min}\\+`, 'i');
                if (orCtx.test(req)) continue; // part of an or group already handled
                if (attrMod(attr) < min) {
                    reasons.push(`mod. ${attr} ${min}+ (atual: ${attrMod(attr) >= 0?'+':''}${attrMod(attr)})`);
                }
            }

            return { ok: reasons.length === 0, reason: reasons.join(' • '), bypassedByReforco: false };
        }

        return items.filter(item => {
            // Text filter
            const ft = (hb.filterText||'').toLowerCase().trim();
            if (ft && !item.nome.toLowerCase().includes(ft) && !(item.desc||'').toLowerCase().includes(ft)) return false;
            // Status filter
            const fs = hb.filterStatus || 'todos';
            if (fs !== 'todos') {
                const isSel = arr.includes(item.id);
                const { ok: reqOk } = checkReq(item.req);
                const levelCapOk = maxLevelOverride === undefined || maxLevelOverride === null
                    ? true
                    : (() => { const lm = (item.req||'').match(/N[ií]vel\s+(\d+)/i); return !lm || parseInt(lm[1]) <= maxLevelOverride; })();
                const isBlocked = !isSel && (!reqOk || !levelCapOk);
                if (fs === 'selecionados' && !isSel) return false;
                if (fs === 'disponiveis' && (isSel || isBlocked)) return false;
                if (fs === 'bloqueados' && !isBlocked) return false;
            }
            return true;
        }).map(item => {
            const sel = arr.includes(item.id);
            const afford = pnLeft >= item.pn || sel;
            const { ok: reqOk, reason: reqReason, bypassedByReforco } = checkReq(item.req);

            // Cross-category level cap check — skipped if "Acesso a Reforço" was the bypass reason
            let levelCapBlocked = false, levelCapReason = '';
            if (!bypassedByReforco && maxLevelOverride !== undefined && maxLevelOverride !== null) {
                const itemLvlMatch = (item.req || '').match(/N[ií]vel\s+(\d+)/i);
                const itemLevel = itemLvlMatch ? parseInt(itemLvlMatch[1]) : 1;
                if (itemLevel > maxLevelOverride) {
                    levelCapBlocked = true;
                    levelCapReason = `Acesso limitado a efeitos até Nível ${maxLevelOverride} para esta categoria`;
                }
            }

            const blocked = (!reqOk || levelCapBlocked) && !sel;
            const blockReason = levelCapBlocked ? levelCapReason : reqReason;
            const costColor = item.pn >= 3 ? '#f87171' : item.pn >= 2 ? '#fbbf24' : '#6b7280';

            // Determine click action
            let clickAction;
            if (blocked) {
                const msg = levelCapBlocked
                    ? `🌐 Acesso por Afinidade Insuficiente\\n\\n${levelCapReason}`
                    : `❌ Requisito não atendido\\n\\n${blockReason}\\n\\nReq. original: ${item.req}`;
                clickAction = `alert('${msg.replace(/'/g, "\\'")}')`;
            } else if (!afford) {
                // Antes o clique era void(0): o card simplesmente não respondia, sem dizer
                // nada. O jogador achava que o app estava travado ("abre mas não deixa
                // adicionar efeito"). Agora explica quanto custa e quanto sobrou.
                const _msgPn = `💠 P.N insuficiente\\n\\nEste efeito custa ${item.pn} P.N e você tem ${pnLeft} disponível(is) neste Hatsu.\\n\\n`
                    + `Base: ${pnBaseLeft} · Restrições: ${pnBonusLeft}\\n\\n`
                    + `Lembre: o P.N das restrições vale só neste Hatsu, e o P.N base é dividido com os Princípios de Nen e os outros Hatsus.`;
                clickAction = `alert('${_msgPn.replace(/'/g, "\\'")}')`;
            } else {
                // Sem extrema pura: toggle normal (sem duplicatas no mesmo nível)
                clickAction = `window._hToggleE('${item.id}','${tipo}',${item.pn})`;
            }

            // Contagem TOTAL de cópias deste efeito (soma de compras via P.N normal por nível + extrema pura)
            const totalCopies = arr.filter(x => x === item.id).length;
            const itemRepetivel = window.isEfeitoRepetivel(item);
            const repetivelNiveisArr = (hb.efeitoNiveis && hb.efeitoNiveis[item.id]) || [];
            const repetivelTracked = itemRepetivel ? repetivelNiveisArr.length : 0;
            const repetivelCompradoNesteNivel = itemRepetivel && repetivelNiveisArr.some(lv => lv === charLevel);
            const _podeRepetir = window.podeRepetirEfeitoNoNivel ? window.podeRepetirEfeitoNoNivel(char) : !!char.isNPC;
            const repetivelNesteNivel = repetivelCompradoNesteNivel && !_podeRepetir;
            const showRepetivelBadge = itemRepetivel && sel && totalCopies > 0;

            // Duplicatas via Restrição Extrema Pura: para efeitos repetíveis, só as cópias ALÉM das já
            // rastreadas por nível contam como "extra extrema" (senão a mesma cópia seria contada 2x)
            const extremeExtra = itemRepetivel ? Math.max(0, totalCopies - repetivelTracked) : totalCopies;
            const dupCount = hasPureExtreme ? extremeExtra : 0;
            const showDupControls = hasPureExtreme && sel && dupCount > 0 && !itemRepetivel;
            // Botão + só ativo se há P.N extremo suficiente para mais uma cópia e não estourou o teto de usos
            const canAddDup = hasPureExtreme && extremePNLeft >= item.pn && afford && (!item.maxUsos || totalCopies < item.maxUsos);

            const lockBadge = blocked
                ? levelCapBlocked
                    ? `<span style="font-size:7px;font-weight:900;padding:1px 5px;border-radius:4px;background:#3b82f622;color:#60a5fa">🌐 LV${maxLevelOverride}+</span>`
                    : `<span style="font-size:7px;font-weight:900;padding:1px 5px;border-radius:4px;background:#ef444422;color:#f87171">❌ REQ</span>`
                : kamikazeActive && item.req && item.req !== 'Nível 1'
                    ? `<span style="font-size:7px;font-weight:900;padding:1px 5px;border-radius:4px;background:#f9731622;color:#fb923c">⚡ KAMIKAZE</span>`
                    : showDupControls
                        ? `<span style="font-size:7px;font-weight:900;padding:1px 5px;border-radius:4px;background:#fbbf2422;color:#fbbf24">×${dupCount} PURA</span>`
                        : showRepetivelBadge
                            ? `<span style="font-size:7px;font-weight:900;padding:1px 5px;border-radius:4px;background:#22c55e22;color:#4ade80">✦ Selecionado ${totalCopies}x${item.maxUsos ? `/${item.maxUsos}` : ''}</span>`
                            : '';

            // Special UI blocks for specific effects
            let specialHtml = '';
            if (sel && !blocked) {
                const specialChoices = hb.specialChoices || {};

                // eg3: Condição Perigosa — show condition picker based on level
                // eg7 (Poder Valioso) é efeito, mas o benefício dele também é genérico.
                if (item.id === 'eg7') {
                    specialHtml = window._hGrauGenericoPicker('eg7', hb, color);
                }
                if (item.id === 'eg3') {
                    // As condições e as faixas vêm de CONDICOES_POR_NIVEL (js/data/hatsu-db.js),
                    // que segue o livro. A tabela que existia aqui era inventada: liberava Cego
                    // no nível 1 e Paralisado no nível 3, e criava condições inexistentes.
                    //
                    // O portão é o ACESSO DO PERSONAGEM A NÍVEIS DE EFEITO — o mesmo que a
                    // categoria usa, e que sobe +2 por Restrição Extrema. Não é o nível cru:
                    // um nível 1 com Restrição Extrema tem acesso 3 e alcança as Médias.
                    // hb.specialChoices['eg3'] é uma lista "flat" de condições — 1 entrada por rodada
                    // alocada, na ordem em que foi adicionada. Ex: ['Surdo','Surdo','Cego'] = Surdo
                    // com 2 rodadas + Cego com 1 rodada. Total de entradas ≤ cópias compradas do eg3.
                    let eg3Points = specialChoices['eg3'];
                    if (!Array.isArray(eg3Points)) eg3Points = eg3Points ? [eg3Points] : [];
                    const eg3Counts = {};
                    eg3Points.forEach(c => { eg3Counts[c] = (eg3Counts[c] || 0) + 1; });
                    const pontosUsados = eg3Points.length;
                    const pontosRestantes = Math.max(0, totalCopies - pontosUsados);

                    const _acessoCond = window.calcCategoryAccess
                        ? window.calcCategoryAccess(charLevel, window.contarRestricoesExtremas ? window.contarRestricoesExtremas(hb) : 0).pct100
                        : charLevel;
                    const _todasCond = window.condicoesDisponiveis ? window.condicoesDisponiveis(_acessoCond) : [];
                    const allAvail = _todasCond.filter(function (x) { return x.liberada; })
                        .map(function (x) { return { c: x.nome, lvl: x.min, faixa: x.faixa }; });
                    // Bloqueadas ficam visíveis, em cinza, com o acesso que exigem — assim o
                    // jogador entende que existe e o que falta para alcançar.
                    const _bloqueadas = _todasCond.filter(function (x) { return !x.liberada; });
                    // Category suggestions
                    // Sugestões por categoria, agora só com condições que existem no livro.
                    const catSuggestions = {
                        'MANIPULAÇÃO':    ['Imóvel', 'Confuso', 'Manipulado', 'Possuído'],
                        'EMISSÃO':        ['Caído', 'Sangramento', 'Ofuscado', 'Cego'],
                        'TRANSMUTAÇÃO':   ['Envenenado', 'Molhado', 'Queimado', 'Lento'],
                        'INTENSIFICAÇÃO': ['Caído', 'Abalado', 'Esmagado', 'Atordoado'],
                        'REFORÇO':        ['Caído', 'Abalado', 'Esmagado', 'Atordoado'],
                        'MATERIALIZAÇÃO': ['Agarrado', 'Enredado/Preso', 'Imóvel', 'Desmembrado'],
                        'ESPECIALIZAÇÃO': ['Amaldiçoado', 'Selado', 'Fascinado', 'Condenado'],
                    };
                    const suggestions = catSuggestions[char.class] || [];

                    // Hatsus criados antes desta correção podem ter condições que não
                    // existem no livro ("Sangramento Leve", "Coma"...) ou acima do acesso.
                    // Elas continuam aparecendo, marcadas, para o jogador trocar — não
                    // apagamos escolha de ninguém sem avisar.
                    const _nomesValidos = _todasCond.map(function (x) { return x.nome; });
                    const chosenRowsHtml = Object.keys(eg3Counts).map(c => {
                        const rodadas = eg3Counts[c];
                        const _info = _todasCond.find(function (x) { return x.nome === c; });
                        const _alerta = !_info
                            ? ' <span style="font-size:7px;font-weight:900;padding:1px 5px;border-radius:6px;background:#f8717122;color:#f87171">fora do livro</span>'
                            : (!_info.liberada
                                ? ` <span style="font-size:7px;font-weight:900;padding:1px 5px;border-radius:6px;background:#fbbf2422;color:#fbbf24">${_info.faixa} — exige acesso ${_info.min}</span>`
                                : '');
                        return `<div style="display:flex;align-items:center;gap:6px;margin-bottom:5px">
                            <span style="flex:1;font-size:9px;font-weight:700;color:${color}">${c}${_alerta}</span>
                            <span style="font-size:8px;color:#9ca3af">${rodadas} rodada${rodadas>1?'s':''}</span>
                            <button onclick="event.stopPropagation();window._hEg3RemovePonto('${c}')"
                                style="width:20px;height:20px;border-radius:5px;background:#1f2937;border:1px solid #374151;color:#f87171;font-size:12px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1">−</button>
                            <button onclick="event.stopPropagation();${pontosRestantes>0?`window._hEg3AddPonto('${c}')`:'void(0)'}"
                                style="width:20px;height:20px;border-radius:5px;background:${pontosRestantes>0?color+'22':'#1f293755'};border:1px solid ${pontosRestantes>0?color+'55':'#374151'};color:${pontosRestantes>0?color:'#4b5563'};font-size:12px;font-weight:900;cursor:${pontosRestantes>0?'pointer':'not-allowed'};display:flex;align-items:center;justify-content:center;line-height:1">+</button>
                        </div>`;
                    }).join('');

                    const addButtonsHtml = allAvail.filter(({c}) => !eg3Counts[c]).map(({c, lvl, faixa}) => {
                        const isSugg = suggestions.includes(c);
                        const canAdd = pontosRestantes > 0;
                        return `<button onclick="event.stopPropagation();${canAdd?`window._hEg3AddPonto('${c}')`:'void(0)'}"
                            style="padding:4px 8px;border-radius:7px;font-size:8px;font-weight:600;cursor:${canAdd?'pointer':'not-allowed'};opacity:${canAdd?1:0.4};border:1.5px solid ${isSugg?color+'66':'#1f2937'};background:${isSugg?color+'11':'transparent'};color:${isSugg?color+'cc':'#9ca3af'};white-space:nowrap">
                            ${isSugg?'⭐':''}${c}${faixa && faixa !== 'Fracas'?` <span style="font-size:7px;opacity:.6">${faixa}</span>`:''}
                        </button>`;
                    }).join('');

                    specialHtml = `<div style="margin-top:8px;background:#0a0f1a;border:1px solid ${color}33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">
                        <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px">
                            <div style="font-size:8px;font-weight:900;color:${color};text-transform:uppercase;letter-spacing:1px">🩸 Condições Aplicadas</div>
                            <span style="margin-left:auto;font-size:8px;font-weight:700;color:${pontosRestantes>0?'#4ade80':'#6b7280'}">${pontosUsados}/${totalCopies} rodadas usadas</span>
                        </div>
                        ${chosenRowsHtml || '<div style="font-size:8px;color:#f87171;margin-bottom:6px">⚠ Nenhuma condição selecionada</div>'}
                        <div style="font-size:7px;font-weight:700;color:#4b5563;text-transform:uppercase;letter-spacing:1px;margin:8px 0 4px">
                            ${pontosRestantes>0 ? `Nova condição (${pontosRestantes} rodada${pontosRestantes>1?'s':''} livre${pontosRestantes>1?'s':''}):` : 'Sem rodadas livres — evolua o efeito pra escolher mais'}
                        </div>
                        <div style="display:flex;flex-wrap:wrap;gap:4px">${addButtonsHtml}</div>
                        ${_bloqueadas.length ? `
                        <div style="font-size:7px;font-weight:700;color:#4b5563;text-transform:uppercase;letter-spacing:1px;margin:10px 0 4px">
                            🔒 Fora do seu alcance (acesso atual: nível ${_acessoCond})
                        </div>
                        <div style="font-size:8px;color:#4b5563;margin-bottom:5px">Restrições Extremas somam +2 no acesso cada uma.</div>
                        <div style="display:flex;flex-wrap:wrap;gap:4px">
                            ${(window.CONDICAO_FAIXAS || []).filter(f => _bloqueadas.some(b => b.tier === f.tier)).map(f => `
                                <div style="width:100%;font-size:7px;font-weight:700;color:#374151;margin-top:3px">${f.nome} — exige acesso ${f.min}</div>
                                ${_bloqueadas.filter(b => b.tier === f.tier).map(b => `
                                    <span style="padding:4px 8px;border-radius:7px;font-size:8px;border:1px solid #1f2937;background:#0d1117;color:#374151">${b.nome}</span>
                                `).join('')}
                            `).join('')}
                        </div>` : ''}
                    </div>`;
                }

                // eg4: Efeito Alternativo — pn:0, picker de efeito do modo alternativo
                // ── eg4: Efeito Alternativo — criação de MODOS ────────────────────────────
                // Regra do manual (p. "EFEITO ALTERNATIVO"): cada compra CLONA o hatsu raiz num
                // modo novo. O modo adiciona um efeito escolhido E remove obrigatoriamente um
                // efeito herdado da raiz — é a remoção que impede os modos de acumularem todo o
                // poder do original. O eg4 em si custa 0 P.N (é só a declaração); quem paga é o
                // efeito adicionado, com o custo dele. A remoção NÃO devolve P.N, e sobra some.
                // Cada modo pode ainda desligar restrições herdadas, para se diferenciar mais.
                // Chaves: cópia 0 sem sufixo ('eg4'), cópias extras com '#N' — mesmo padrão do rm_e2.
                if (item.id === 'eg4') {
                    const totalModos = Math.max(1, (hb.eg||[]).filter(function(x){ return x === 'eg4'; }).length);
                    const keyEg4 = function(base, i) { return i > 0 ? (base + '#' + i) : base; };
                    const LETRAS = ['A','B','C','D','E','F','G','H'];

                    // Catálogo completo, para traduzir os ids salvos em nomes exibíveis.
                    const _todosEfeitos = [].concat((window.HATSU_DB && window.HATSU_DB.efeitos_gerais) || []);
                    const _todasRestr = [];
                    const _hdb = window.HATSU_DB || {};
                    Object.keys(_hdb.categorias || {}).forEach(function(k){
                        (_hdb.categorias[k].efeitos || []).forEach(function(e){ _todosEfeitos.push(e); });
                        (_hdb.categorias[k].restricoes || []).forEach(function(r){ _todasRestr.push(r); });
                    });
                    Object.keys(_hdb.restricoes_gerais || {}).forEach(function(k){
                        const grupo = _hdb.restricoes_gerais[k];
                        if (Array.isArray(grupo)) grupo.forEach(function(r){ _todasRestr.push(r); });
                    });
                    const _acharEfeito = function(id){ return _todosEfeitos.find(function(e){ return e.id === id; }); };
                    const _acharRestr = function(id){ return _todasRestr.find(function(r){ return r.id === id; }); };

                    const efeitosDaRaiz = [].concat(hb.eg||[], hb.ec||[])
                        .filter(function(id){ return id !== 'eg4'; })
                        .map(_acharEfeito).filter(Boolean);
                    const restricoesDaRaiz = [].concat(hb.rg||[], hb.rc||[])
                        .map(_acharRestr).filter(Boolean);

                    // As 4 chaves do eg4 (eg4, eg4_remove, eg4_restr_off, eg4_restr_add)
                    // guardam o ID, nunca o nome: "Sem Movimento no Turno" existe em
                    // TRANSMUTAÇÃO (rt_l2, +2 Grau/Passo de Alcance) e em EMISSÃO (em_l2,
                    // ignora cobertura total) com benefícios diferentes, e a busca por
                    // nome pegava sempre o primeiro. O botão exibe o nome; o value é o id.
                    function eg4Btn(e, chave, escolhido) {
                        var active = escolhido === e.id;
                        var rq = checkReq(e.req);
                        var isBlocked = !rq.ok;
                        var st = 'padding:4px 8px;border-radius:7px;font-size:8px;white-space:nowrap;font-weight:' + (active?'900':'600') + ';border:1px solid ';
                        if (active) st += color + ';background:' + color + '22;color:' + color + ';cursor:pointer';
                        else if (isBlocked) st += '#ef444433;background:#0f1117;color:#6b728066;cursor:not-allowed;opacity:0.55';
                        else st += '#1f2937;background:transparent;color:#9ca3af;cursor:pointer';
                        var onclick;
                        if (isBlocked) {
                            var msg = 'Requisito não atendido\n\n' + rq.reason + '\n\nReq: ' + e.req;
                            onclick = "event.stopPropagation();alert('" + msg.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\n/g,'\\n') + "')";
                        } else {
                            onclick = "event.stopPropagation();window._hSetSpecialChoice('" + chave + "','" + e.id + "')";
                        }
                        return '<button onclick="' + onclick + '" style="' + st + '">' + (active ? '✓ ' : '') + e.nome + (isBlocked ? ' 🔒' : '') + '</button>';
                    }
                    // No Efeito Alternativo o que está fora do alcance é OCULTADO, não mostrado
                    // com cadeado: a lista já é longa e o jogador só precisa ver o que pode pegar.
                    // O teto por categoria já considera as Restrições Extremas (+2 níveis se houver
                    // alguma; várias não acumulam — ver nivelAcessoComExtremas).
                    // Os Efeitos Gerais e o Imbuir Conjuração também precisam dele.
                    const _nivelEfetivoG = window.nivelAcessoComExtremas(charLevel,
                        window.contarRestricoesExtremas ? window.contarRestricoesExtremas(hb) : 0);
                    function eg4Alcancavel(e, tetoNivel) {
                        var nivelEf = window.nivelDoEfeito ? window.nivelDoEfeito(e) : 1;
                        return nivelEf <= tetoNivel && checkReq(e.req).ok;
                    }
                    function eg4BtnTeto(e, teto, chave, escolhido) {
                        var nivelEf = window.nivelDoEfeito ? window.nivelDoEfeito(e) : 1;
                        if (nivelEf > teto) {
                            var msg = 'Fora do seu acesso\n\nEste efeito é de nível ' + nivelEf
                                + ' e sua afinidade com essa categoria libera até o nível ' + teto + '.'
                                + '\n\nSuba de nível ou adicione uma Restrição Extrema (+2 níveis).';
                            var st = 'padding:4px 8px;border-radius:7px;font-size:8px;white-space:nowrap;font-weight:600;border:1px solid #ef444433;background:#0f1117;color:#6b728066;cursor:not-allowed;opacity:0.55';
                            return '<button onclick="event.stopPropagation();alert(\'' + msg.replace(/'/g,"\\'").replace(/\n/g,'\\n') + '\')" style="' + st + '">' + e.nome + ' 🔒</button>';
                        }
                        return eg4Btn(e, chave, escolhido);
                    }

                    // Catálogo de efeitos disponíveis, com o mesmo teto por afinidade do eg6.
                    function eg4Catalogo(chave, escolhido) {
                        const gerais = (window.HATSU_DB && window.HATSU_DB.efeitos_gerais) || [];
                        const cats = (window.HATSU_DB && window.HATSU_DB.categorias) || {};
                        const ordem = ['INTENSIFICAÇÃO','TRANSMUTAÇÃO','MATERIALIZAÇÃO','EMISSÃO','MANIPULAÇÃO'];
                        const geraisVis = gerais.filter(function (e) {
                            return e.id !== 'eg4' && e.id !== 'eg6' && eg4Alcancavel(e, _nivelEfetivoG);
                        });
                        let html = geraisVis.length
                            ? '<div style="font-size:7px;font-weight:700;color:#9ca3af;margin:2px 0;text-transform:uppercase;letter-spacing:1px">🌐 Efeitos Gerais</div>'
                                + '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:4px">'
                                + geraisVis.map(function(e){ return eg4Btn(e, chave, escolhido); }).join('')
                                + '</div>'
                            : '';
                        ordem.forEach(function (nomeCat) {
                            const cat = cats[nomeCat];
                            if (!cat || !cat.efeitos) return;
                            const teto = window.acessoMaxPorCategoria
                                ? window.acessoMaxPorCategoria(char.class, charLevel, hb, nomeCat) : 0;
                            const visiveis = cat.efeitos.filter(function (e) { return eg4Alcancavel(e, teto); });
                            if (!visiveis.length) return; // categoria inteira fora do alcance: não exibe
                            const propria = nomeCat === char.class;
                            const af = propria ? 100 : (((window.CATEGORY_AFFINITY || {})[char.class] || {})[nomeCat] || 0);
                            html += '<div style="font-size:7px;font-weight:700;color:' + (propria ? color : '#6b7280') + ';margin:6px 0 2px;text-transform:uppercase;letter-spacing:1px">'
                                + (propria ? '⚡ ' + nomeCat + ' (sua categoria)' : '◈ ' + nomeCat + ' — ' + af + '%')
                                + ' <span style="color:#4b5563">(até nível ' + teto + ')</span></div>'
                                + '<div style="display:flex;flex-wrap:wrap;gap:4px">'
                                + visiveis.map(function(e){ return eg4BtnTeto(e, teto, chave, escolhido); }).join('')
                                + '</div>';
                        });
                        const podeEsp = ['MANIPULAÇÃO','MATERIALIZAÇÃO'].indexOf(char.class) >= 0
                            && window.checkEspecializacaoAccess && window.checkEspecializacaoAccess(hb).ok;
                        if (podeEsp && cats['ESPECIALIZAÇÃO'] && cats['ESPECIALIZAÇÃO'].efeitos) {
                            const espVis = cats['ESPECIALIZAÇÃO'].efeitos.filter(function (e) { return eg4Alcancavel(e, 3); });
                            if (espVis.length) {
                                html += '<div style="font-size:7px;font-weight:700;color:#c084fc;margin:6px 0 2px;text-transform:uppercase;letter-spacing:1px">✦ ESPECIALIZAÇÃO — 1% <span style="color:#4b5563">(até nível 3)</span></div>'
                                    + '<div style="display:flex;flex-wrap:wrap;gap:4px">'
                                    + espVis.map(function(e){ return eg4BtnTeto(e, 3, chave, escolhido); }).join('')
                                    + '</div>';
                            }
                        }
                        return html || '<div style="font-size:8px;color:#f87171">Nenhum efeito ao seu alcance ainda. Suba de nível ou adicione uma Restrição Extrema (+2 níveis).</div>';
                    }

                    // O Modo A (raiz) também pode ser renomeado. A etiqueta "raiz" continua
                    // aparecendo junto do nome, para nunca se perder qual modo é o original.
                    const _nomeRaiz = specialChoices['eg4_nome_raiz'] || '';
                    let blocosModos = '<div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px dashed ' + color + '33">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">🔒 Modo A <span style="background:' + color + '22;padding:2px 7px;border-radius:6px;margin-left:4px">RAIZ</span></div>'
                        + '<input type="text" value="' + String(_nomeRaiz).replace(/"/g, '&quot;') + '" placeholder="Nome do modo raiz (ex.: Guu)" '
                        + 'onclick="event.stopPropagation()" onchange="window._hSetSpecialText(\'eg4_nome_raiz\', this.value)" '
                        + 'style="width:100%;box-sizing:border-box;background:#111827;border:1px solid #374151;border-radius:8px;padding:6px 10px;color:#fff;font-size:9px;outline:none" />'
                        + '<div style="font-size:8px;color:#6b7280;margin-top:5px">É o Hatsu original. Não remove nem adiciona nada — os outros modos partem dele.</div>'
                        + '</div>';
                    for (let _m = 0; _m < totalModos; _m++) {
                        const letra = LETRAS[_m + 1] || ('#' + (_m + 2));
                        const kAdd = keyEg4('eg4', _m);
                        const kRem = keyEg4('eg4_remove', _m);
                        const kNome = keyEg4('eg4_nome', _m);
                        const kRestr = keyEg4('eg4_restr_off', _m);
                        const addEscolhido = specialChoices[kAdd] || '';
                        const remEscolhido = specialChoices[kRem] || '';
                        const nomeModo = specialChoices[kNome] || '';
                        const restrOff = Array.isArray(specialChoices[kRestr]) ? specialChoices[kRestr] : [];

                        const removeBtns = efeitosDaRaiz.length
                            ? efeitosDaRaiz.map(function(e){
                                var sel = remEscolhido === e.id;
                                var st = 'padding:4px 8px;border-radius:7px;font-size:8px;white-space:nowrap;font-weight:' + (sel?'900':'600')
                                    + ';border:1px solid ' + (sel ? '#ef4444;background:#ef444422;color:#f87171' : '#1f2937;background:transparent;color:#9ca3af') + ';cursor:pointer';
                                return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'' + kRem + '\',\'' + e.id + '\')" style="' + st + '">'
                                    + (sel ? '✕ ' : '') + e.nome + '</button>';
                              }).join('')
                            : '<div style="font-size:8px;color:#f87171">Escolha os efeitos do modo raiz antes de criar um modo.</div>';

                        // Restrições EXCLUSIVAS deste modo: valem e concedem P.N só aqui.
                        const kRestrAdd = keyEg4('eg4_restr_add', _m);
                        const restrAdd = Array.isArray(specialChoices[kRestrAdd]) ? specialChoices[kRestrAdd] : [];
                        const _idsRaiz = [].concat(hb.rg || [], hb.rc || []);
                        const _disponiveis = _todasRestr.filter(function (r) {
                            return _idsRaiz.indexOf(r.id) < 0;
                        });
                        const restrAddBtns = _disponiveis.map(function (r) {
                            const sel = restrAdd.indexOf(r.id) >= 0;
                            const st = 'padding:4px 8px;border-radius:7px;font-size:8px;white-space:nowrap;font-weight:600;border:1px solid '
                                + (sel ? '#4ade8088;background:#4ade8018;color:#4ade80' : '#1f2937;background:transparent;color:#6b7280') + ';cursor:pointer';
                            return '<button onclick="event.stopPropagation();window._hToggleModoRestricao(\'' + kRestrAdd + '\',\'' + r.id + '\')" style="' + st + '">'
                                + (sel ? '+ ' : '') + r.nome + '</button>';
                        }).join('');

                        const restrBtns = restricoesDaRaiz.length
                            ? restricoesDaRaiz.map(function(r){
                                var desligada = restrOff.indexOf(r.id) >= 0;
                                var st = 'padding:4px 8px;border-radius:7px;font-size:8px;white-space:nowrap;font-weight:600;border:1px solid '
                                    + (desligada ? '#374151;background:#0f1117;color:#4b5563;text-decoration:line-through' : '#f9731655;background:#f9731615;color:#fb923c') + ';cursor:pointer';
                                return '<button onclick="event.stopPropagation();window._hToggleModoRestricao(\'' + kRestr + '\',\'' + r.id + '\')" style="' + st + '">' + r.nome + '</button>';
                              }).join('')
                            : '<div style="font-size:8px;color:#6b7280">Nenhuma restrição no modo raiz.</div>';

                        const addObj = addEscolhido ? _acharEfeito(addEscolhido) : null;
                        const remObj = remEscolhido ? _acharEfeito(remEscolhido) : null;
                        // As chaves guardam id; o resumo mostra o nome. O fallback para o
                        // próprio valor cobre um dado antigo que ainda não migrou.
                        const addTxt = addObj ? addObj.nome : addEscolhido;
                        const remTxt = remObj ? remObj.nome : remEscolhido;
                        const resumo = (addEscolhido && remEscolhido)
                            ? '<div style="margin-top:6px;background:#060d1a;border:1px solid ' + color + '33;border-radius:8px;padding:8px">'
                                + '<div style="font-size:8px;color:#4ade80;font-weight:700">+ ' + addTxt + (addObj ? ' (' + (addObj.pn||0) + ' P.N)' : '') + '</div>'
                                + '<div style="font-size:8px;color:#f87171;font-weight:700;margin-top:2px">− ' + remTxt + ' <span style="color:#4b5563;font-weight:400">(sem devolução de P.N)</span></div>'
                                + '</div>'
                            : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha 1 efeito para ADICIONAR e 1 para REMOVER neste modo.</div>';

                        blocosModos += '<div style="' + (_m > 0 ? ('margin-top:14px;padding-top:12px;border-top:1px dashed ' + color + '33;') : '') + '">'
                            + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">🔀 Modo ' + letra + '</div>'
                            + '<input type="text" value="' + String(nomeModo).replace(/"/g,'&quot;') + '" placeholder="Nome do modo (ex.: Chi)" '
                                + 'onclick="event.stopPropagation()" onchange="window._hSetSpecialText(\'' + kNome + '\', this.value)" '
                                + 'style="width:100%;box-sizing:border-box;background:#111827;border:1px solid #374151;border-radius:8px;padding:6px 10px;color:#fff;font-size:9px;margin-bottom:8px;outline:none" />'
                            + '<div style="font-size:7px;font-weight:700;color:#f87171;text-transform:uppercase;letter-spacing:1px;margin-bottom:3px">1. Remover da raiz, só neste modo</div>'
                            + '<div style="display:flex;flex-wrap:wrap;gap:4px">' + removeBtns + '</div>'
                            + '<div style="font-size:7px;font-weight:700;color:#4ade80;text-transform:uppercase;letter-spacing:1px;margin:8px 0 3px">2. Adicionar (paga o P.N do efeito)</div>'
                            + eg4Catalogo(kAdd, addEscolhido)
                            + '<div style="font-size:7px;font-weight:700;color:#fb923c;text-transform:uppercase;letter-spacing:1px;margin:8px 0 3px">3. Restrições herdadas — clique para desligar neste modo</div>'
                            + '<div style="display:flex;flex-wrap:wrap;gap:4px">' + restrBtns + '</div>'
                            + '<div style="font-size:7px;font-weight:700;color:#4ade80;text-transform:uppercase;letter-spacing:1px;margin:8px 0 3px">4. Restrições só deste modo (opcional)</div>'
                            + '<div style="font-size:8px;color:#6b7280;margin-bottom:4px">O P.N que elas concedem vale <b>apenas neste modo</b>.</div>'
                            + '<details><summary style="font-size:8px;color:#9ca3af;cursor:pointer;margin-bottom:5px">Ver restrições disponíveis (' + _disponiveis.length + ')</summary>'
                            + '<div style="display:flex;flex-wrap:wrap;gap:4px;max-height:170px;overflow-y:auto">' + restrAddBtns + '</div></details>'
                            + resumo
                            + '</div>';
                    }

                    const avisoModos = totalModos >= 3
                        ? '<div style="background:#f9731615;border:1px solid #f9731655;border-radius:8px;padding:8px;margin-bottom:8px;font-size:8px;color:#fb923c;font-weight:700">⚠ Cuidado ao criar modos demais: diluir os P.N pode deixar todos os modos fracos.</div>'
                        : '';

                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">🔀 Efeito Alternativo — Modos</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-bottom:8px">Cada compra clona o Modo A (raiz) num modo novo. O modo ganha um efeito e perde um da raiz. Restrições também podem ser desligadas por modo.</div>'
                        + avisoModos
                        + blocosModos
                        + '</div>';
                }

                // ── eg15: Dano/Cura Focal — cada cópia é DANO ou CURA ───────────────────────
                // O efeito serve para os dois, e um Hatsu pode ter as duas coisas (bater num
                // inimigo e curar um aliado). Antes todas as cópias somavam numa escada só.
                // Agora cada cópia recebe uma tag, e cada tag tem a PRÓPRIA escada: a
                // primeira cópia da tag libera a base 2d6 e as seguintes sobem um degrau.
                // Chaves: cópia 0 em 'eg15_tag', extras em 'eg15_tag#1', '#2'…
                if (item.id === 'eg15') {
                    const _copiasT = [].concat(hb.eg || [], hb.ec || []).filter(function (x) { return x === item.id; }).length;
                    const _kTag = function (i) { return i > 0 ? ('eg15_tag#' + i) : 'eg15_tag'; };
                    let _blocosT = '';
                    for (let _i = 0; _i < _copiasT; _i++) {
                        const _ch = _kTag(_i);
                        const _at = specialChoices[_ch] || '';
                        _blocosT += '<div style="' + (_i > 0 ? 'margin-top:7px;padding-top:7px;border-top:1px dashed ' + color + '33;' : '') + '">'
                            + '<div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:4px">Compra ' + (_i + 1) + '</div>'
                            + '<div style="display:flex;gap:6px">'
                            + [['dano', '🔥 Dano', '#f87171'], ['cura', '💚 Cura', '#4ade80']].map(function (par) {
                                const sel = _at === par[0];
                                return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'' + _ch + '\',\'' + par[0] + '\')" '
                                    + 'style="flex:1;padding:8px 4px;border-radius:8px;font-size:9px;font-weight:900;cursor:pointer;border:1.5px solid '
                                    + (sel ? par[2] : '#1f2937') + ';background:' + (sel ? par[2] + '22' : 'transparent')
                                    + ';color:' + (sel ? par[2] : '#9ca3af') + '">' + par[1] + '</button>';
                            }).join('')
                            + '</div>'
                            + (_at ? '' : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha se esta compra é Dano ou Cura.</div>')
                            + '</div>';
                    }
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">🎯 Esta compra é Dano ou Cura?</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-bottom:8px">Cada tag tem a própria escada. Ex.: 1 compra em Dano e 2 em Cura = 2d6 de dano e 2d8 de cura.</div>'
                        + _blocosT
                        + '</div>'
                        + window._hOrigemFocalPicker(hb, color);
                }

                // ── rm_e4: Dimensão de Bolso — a quantidade sobe +3 por P.N gasto ──────────
                // Escala PRÓPRIA do efeito, diferente do grau/passo padrão. Não há escolha
                // a fazer: a quantidade vem da contagem de compras — 3 na primeira e +3 em
                // cada recompra. No nível 12, comprando em todos os níveis, chega a 36.
                // O bloco é só informativo, para o jogador ver o número crescer ao recomprar
                // em vez de ter que calcular de cabeça.
                if (item.id === 'rm_e4') {
                    const _cop4 = [].concat(hb.eg || [], hb.ec || []).filter(function (x) { return x === 'rm_e4'; }).length;
                    const _n4 = Math.max(1, _cop4);
                    const _qtd4 = 3 * _n4;
                    specialHtml += '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">📦 Capacidade da Dimensão</div>'
                        + '<div style="font-size:13px;font-weight:900;color:' + color + '">' + _qtd4 + ' <span style="font-size:9px;font-weight:700;color:#9ca3af">objetos ou criaturas</span></div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-top:4px">' + _n4 + ' compra' + (_n4 > 1 ? 's' : '') + ' × 3. Cada recompra soma +3 — escala própria, não usa grau/passo. Máximo de 36 no nível 12, comprando em todos os níveis.</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-top:3px">Cada alvo pode ter até o dobro do tamanho/peso do alvo original.</div>'
                        + '</div>';
                }

                // ── rm_e1: Forjar Objeto, Arma ou Equipamento — o quê, exatamente? ──────────
                // A descrição do efeito diz que causa 2d6 "ao escolher arma". Só nessa escolha o
                // Hatsu ganha o dano básico 2d6; Objeto e Equipamento não concedem dano.
                if (item.id === 'rm_e1') {
                    const _f = specialChoices['rm_e1_tipo'] || '';
                    const _fOpts = [['Objeto','📦'],['Arma','⚔️'],['Equipamento','🛡️']];
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">🔨 O que foi forjado?</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-bottom:8px">Só a opção Arma concede o dano básico 2d6 ao Hatsu.</div>'
                        + '<div style="display:flex;gap:6px;flex-wrap:wrap">'
                        + _fOpts.map(function (par) {
                            var o = par[0], icon = par[1];
                            var active = _f === o;
                            return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'rm_e1_tipo\',\'' + o + '\')" '
                                + 'style="flex:1;min-width:76px;padding:7px;border-radius:8px;font-size:9px;font-weight:900;cursor:pointer;border:1.5px solid '
                                + (active ? color : '#1f2937') + ';background:' + (active ? color + '22' : 'transparent')
                                + ';color:' + (active ? color : '#9ca3af') + '">' + icon + ' ' + o + '</button>';
                        }).join('')
                        + '</div>'
                        + (_f
                            ? '<div style="font-size:8px;color:' + (_f === 'Arma' ? '#4ade80' : '#6b7280') + ';margin-top:5px">' + (_f === 'Arma' ? '✓ Dano básico 2d6 liberado' : '✓ ' + _f + ' — sem dano básico') + '</div>'
                            : '<div style="font-size:8px;color:#f87171;margin-top:5px">⚠ Escolha o que foi forjado.</div>')
                        + '</div>';
                }

                // ── rm_e7: Cópia Perfeita — QUAL criatura está sendo copiada ───────────────
                // Liga a ficha ao Manual de Monstros pelo `id` da criatura, que foi adicionado
                // ao bestiário exatamente para isso. Guarda o id, nunca o nome: renomear a
                // criatura no livro não pode quebrar o Hatsu salvo.
                // Repetível, então um seletor por cópia ('rm_e7', 'rm_e7#1'…).
                // Objeto/arma simples não vem do bestiário — fica a opção "objeto", que
                // libera o campo de texto livre.
                if (item.id === 'rm_e7') {
                    const _cop7 = [].concat(hb.eg || [], hb.ec || []).filter(function (x) { return x === 'rm_e7'; }).length;
                    const _grupos = window.bestiarioPorCategoria ? window.bestiarioPorCategoria() : {};
                    const _cats = Object.keys(_grupos).sort();
                    let _blocos7 = '';
                    for (let _i = 0; _i < Math.max(1, _cop7); _i++) {
                        const _ch7 = window.chaveCopiaPerfeita(_i);
                        const _sel7 = specialChoices[_ch7] || '';
                        const _ehObj = _sel7 === 'objeto';
                        const _cri = (!_ehObj && _sel7 && window.criaturaPorId) ? window.criaturaPorId(_sel7) : null;
                        const _chTxt = _ch7 + '_txt';
                        _blocos7 += '<div style="' + (_i > 0 ? 'margin-top:8px;padding-top:8px;border-top:1px dashed ' + color + '33;' : '') + '">'
                            + (Math.max(1, _cop7) > 1 ? '<div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:4px">Cópia ' + (_i + 1) + '</div>' : '')
                            + '<select onchange="event.stopPropagation();window._hSetSpecialChoice(\'' + _ch7 + '\', this.value)" '
                            + 'style="width:100%;box-sizing:border-box;background:#111827;border:1px solid #374151;border-radius:8px;padding:7px 9px;color:#fff;font-size:9px;outline:none">'
                            + '<option value=""' + (!_sel7 ? ' selected' : '') + '>— escolha o que está sendo copiado —</option>'
                            + '<option value="objeto"' + (_ehObj ? ' selected' : '') + '>🔨 Objeto ou arma simples (descrever)</option>'
                            + _cats.map(function (cat) {
                                return '<optgroup label="' + cat + '">'
                                    + _grupos[cat].map(function (m) {
                                        return '<option value="' + m.id + '"' + (_sel7 === m.id ? ' selected' : '') + '>'
                                            + String(m.nome).replace(/</g, '&lt;') + '</option>';
                                    }).join('')
                                    + '</optgroup>';
                            }).join('')
                            + '</select>';
                        if (_ehObj) {
                            // Objeto não vem de banco nenhum: o jogador declara o original.
                            // Tamanho + durabilidade dão o PV pela mesma tabela do constructo —
                            // é o que o efeito chama de "durabilidade do material, PV, tamanho".
                            // Os demais campos são texto livre porque descrevem um objeto
                            // arbitrário, e a mesa valida.
                            const _kT = _ch7 + '_tam', _kD = _ch7 + '_dur';
                            const _tam = specialChoices[_kT] || '';
                            const _dur = specialChoices[_kD] || '';
                            const _pvObj = (_tam && _dur && window.pvObjetoCopiado) ? window.pvObjetoCopiado(_tam, _dur) : null;
                            const _ordem = ((window.CONSTRUCTO_DB || {}).TAMANHO_ORDEM) || ['Minúsculo','Pequeno','Médio','Grande','Enorme','Colossal'];
                            const _campo = function (chave, rot, ph) {
                                return '<div style="margin-top:5px"><div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:2px">' + rot + '</div>'
                                    + '<input type="text" value="' + String(specialChoices[chave] || '').replace(/"/g, '&quot;') + '" '
                                    + 'placeholder="' + ph + '" onclick="event.stopPropagation()" '
                                    + 'onchange="window._hSetSpecialText(\'' + chave + '\', this.value)" '
                                    + 'style="width:100%;box-sizing:border-box;background:#111827;border:1px solid #374151;border-radius:8px;padding:6px 9px;color:#fff;font-size:9px;outline:none" /></div>';
                            };
                            _blocos7 += _campo(_chTxt, 'Objeto copiado', 'Ex.: katana de aço, escudo de madeira')
                                + '<div style="display:flex;gap:5px;margin-top:5px">'
                                + '<div style="flex:1"><div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:2px">Tamanho</div>'
                                + '<select onchange="event.stopPropagation();window._hSetSpecialChoice(\'' + _kT + '\', this.value)" '
                                + 'style="width:100%;box-sizing:border-box;background:#111827;border:1px solid #374151;border-radius:8px;padding:6px 8px;color:#fff;font-size:9px;outline:none">'
                                + '<option value="">—</option>'
                                + _ordem.map(function (t3) { return '<option value="' + t3 + '"' + (_tam === t3 ? ' selected' : '') + '>' + t3 + '</option>'; }).join('')
                                + '</select></div>'
                                + '<div style="flex:1"><div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:2px">Durabilidade</div>'
                                + '<select onchange="event.stopPropagation();window._hSetSpecialChoice(\'' + _kD + '\', this.value)" '
                                + 'style="width:100%;box-sizing:border-box;background:#111827;border:1px solid #374151;border-radius:8px;padding:6px 8px;color:#fff;font-size:9px;outline:none">'
                                + '<option value="">—</option>'
                                + '<option value="fragil"' + (_dur === 'fragil' ? ' selected' : '') + '>Frágil</option>'
                                + '<option value="resistente"' + (_dur === 'resistente' ? ' selected' : '') + '>Resistente</option>'
                                + '</select></div>'
                                + '</div>'
                                + (_pvObj
                                    ? '<div style="font-size:8px;color:#4ade80;margin-top:4px">✓ PV copiado do original: <b>' + _pvObj + '</b> (' + _tam + ' · ' + (_dur === 'resistente' ? 'Resistente' : 'Frágil') + ')</div>'
                                    : '<div style="font-size:8px;color:#fbbf24;margin-top:4px">⚠ Escolha tamanho e durabilidade para o PV ser copiado. Sem isso vale o mínimo.</div>')
                                + _campo(_ch7 + '_dano', 'Tipo e natureza do dano', 'Ex.: cortante; mágico')
                                + _campo(_ch7 + '_alc', 'Alcance e área', 'Ex.: corpo a corpo 1,5m')
                                + _campo(_ch7 + '_res', 'Resistências do original', 'Ex.: resistente a fogo')
                                + '<div style="font-size:8px;color:#6b7280;margin-top:5px;line-height:1.45">Para objeto o <b>PV é copiado</b>. Só o <b>valor</b> do dano e a <b>CA</b> ficam no mínimo ou no comprado — de dano copia-se o tipo, não o valor.</div>';
                        } else if (_cri) {
                            _blocos7 += '<div style="font-size:8px;color:#4ade80;margin-top:4px">✓ ' + _cri.nome
                                + ' <span style="color:#6b7280">— ' + String(_cri.tipo || '').split(',')[0] + '</span></div>'
                                + '<div style="font-size:8px;color:#6b7280;margin-top:2px">A ficha inteira é copiada na tela do Hatsu. Para criatura, Dano, CA e PV ficam no mínimo ou no comprado.</div>';
                        } else if (_sel7) {
                            _blocos7 += '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Criatura não encontrada no bestiário (id "' + _sel7 + '"). Escolha de novo.</div>';
                        } else {
                            _blocos7 += '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha o alvo da cópia.</div>';
                        }
                        _blocos7 += '</div>';
                    }
                    specialHtml += '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">🧬 O que está sendo copiado</div>'
                        + _blocos7
                        + '</div>';
                }

                // ── ri_e29: Dano Fragilizante — acumula ao repetir a mesma opção ───────────
                // Comprar a+b+c dá os três ao mesmo tempo; comprar a MESMA duas vezes
                // soma linearmente (duas de "−2 nos ataques" = −4). Por isso tem picker
                // próprio em vez de entrar no bloco genérico: o rótulo mostra o total
                // acumulado, para o jogador ver a soma antes de gastar o P.N.
                if (item.id === 'ri_e29') {
                    const _cop29 = [].concat(hb.eg || [], hb.ec || []).filter(function (x) { return x === 'ri_e29'; }).length;
                    const _opc29 = window.DANO_FRAGILIZANTE_OPCOES || [];
                    const _sel29 = [];
                    for (let _i = 0; _i < _cop29; _i++) _sel29.push(specialChoices[window.chaveDanoFragilizante(_i)] || '');
                    const _vezes29 = function (id, exceto) {
                        let n = 0;
                        _sel29.forEach(function (v, k) { if (v === id && k !== exceto) n++; });
                        return n;
                    };
                    let _blocos29 = '';
                    for (let _i = 0; _i < Math.max(1, _cop29); _i++) {
                        const _ch29 = window.chaveDanoFragilizante(_i);
                        const _at29 = _sel29[_i] || '';
                        _blocos29 += '<div style="' + (_i > 0 ? 'margin-top:8px;padding-top:8px;border-top:1px dashed ' + color + '33;' : '') + '">'
                            + (Math.max(1, _cop29) > 1 ? '<div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:4px">Compra ' + (_i + 1) + '</div>' : '')
                            + '<div style="display:flex;gap:5px;flex-wrap:wrap">'
                            + _opc29.map(function (o) {
                                const active = _at29 === o.id;
                                const n = _vezes29(o.id, _i) + 1;
                                const total = o.base * n;
                                const st = 'flex:1;min-width:104px;padding:7px 6px;border-radius:8px;font-size:9px;font-weight:900;cursor:pointer;text-align:center;border:1.5px solid '
                                    + (active ? color : '#374151') + ';background:' + (active ? color + '22' : 'transparent')
                                    + ';color:' + (active ? color : '#9ca3af');
                                return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'' + _ch29 + '\',\'' + o.id + '\')" style="' + st + '">'
                                    + (active ? '✓ ' : '') + '−' + total
                                    + '<div style="font-size:8px;font-weight:700;color:' + (active ? color : '#6b7280') + '">' + o.alvo + '</div>'
                                    + (n > 1 ? '<div style="font-size:7px;font-weight:600;color:#fbbf24">' + n + ' compras</div>' : '')
                                    + '</button>';
                            }).join('')
                            + '</div>'
                            + (_at29
                                ? (function () {
                                    const o = window.danoFragilizantePorId(_at29);
                                    const n = _vezes29(_at29, _i) + 1;
                                    return '<div style="font-size:8px;color:#4ade80;margin-top:4px">✓ −' + (o ? o.base * n : 0) + ' ' + (o ? o.alvo : '')
                                        + (n > 1 ? ' <span style="color:#9ca3af">(' + n + ' compras acumuladas)</span>' : '') + '</div>';
                                })()
                                : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha o que este P.N provoca.</div>')
                            + '</div>';
                    }
                    specialHtml += '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">💥 O que o dano acima de 20 provoca?</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-bottom:7px;line-height:1.45">Só dispara em ataques que causem MAIS de 20 de dano. Comprando opções diferentes, todas valem juntas; repetindo a mesma, o valor acumula.</div>'
                        + _blocos29
                        + '</div>';
                }

                // ── Escolhas simples de Reforço (uma opção por compra) ─────────────────────
                // Quatro efeitos de Reforço oferecem escolha e nenhum tinha picker: o
                // jogador comprava e a opção ficava só na cabeça dele. Todos usam o mesmo
                // formato de botões, uma linha por compra (os quatro são repetíveis).
                // Chaves: 'ri_eNN' na 1ª compra, 'ri_eNN#1', '#2'… nas extras.
                // Compartilhado pelos quatro efeitos de Materialização abaixo: o
                // acréscimo é o mesmo texto nos quatro, então a configuração é uma só.
                const _TAMANHO_ACIMA = {
                    icone: '📏', titulo: 'Quantas categorias de tamanho acima de você?',
                    nota: 'Custo de aura +10% por categoria acima da sua. Mesma categoria não acrescenta nada.',
                    opcoes: [['0', 'Mesma categoria'], ['1', '+1 (+10%)'],
                             ['2', '+2 (+20%)'], ['3', '+3 (+30%)'], ['4', '+4 (+40%)']]
                };
                const _ESCOLHAS_REFORCO = {
                    // 10 RD contra UM tipo de dano. A escolha é lida pelo calcFontesRD,
                    // que monta a fonte de Redução de Dano com a condição certa.
                    ri_e25: { icone: '🛡', titulo: 'Contra qual tipo de dano?',
                        nota: 'Concede 10 de RD contra o tipo escolhido.',
                        opcoes: ['Explosão', 'Balístico', 'dano crítico'] },
                    // O nome do efeito no livro é "Socos e Chutes: a) Perfurante b) Atordoante".
                    ri_e14: { icone: '👊', titulo: 'Socos e Chutes',
                        nota: 'Perfurante: golpes com os punhos ganham a propriedade. Atordoante: aplica Atordoado ao tirar 18+ no acerto.',
                        opcoes: ['Perfurante', 'Atordoante'] },
                    // São dois efeitos alternativos sob o mesmo nome, não variações.
                    ri_e28: { icone: '🤝', titulo: 'Trabalho em Equipe ou Simbiose?',
                        nota: 'Trabalho em Equipe usa 10% da aura de aliados. Simbiose concede a um objeto ou criatura até 2 pontos de atributo, Reações ou 5% de aura.',
                        opcoes: ['Trabalho em Equipe', 'Simbiose'] },
                    // ── Emissão ────────────────────────────────────────────────────────
                    // Aura Viva: a 1ª compra é a base (2 massas, CA 10, 1d6 de dano e PV
                    // cheio). Da 2ª em diante o livro dá escolha, e o app aplicava sempre
                    // o mesmo +6 de PV. 'pulaPrimeira' faz o picker começar na 2ª cópia.
                    em_e1: { icone: '🫧', titulo: 'O que esta compra acrescenta?',
                        nota: 'Base: 2 massas, CA 10, dano 1d6 e PV 1d6 cheio. Cada compra a mais soma uma massa OU sobe um degrau no dado — que vale para o dano E para o PV.',
                        pulaPrimeira: true,
                        opcoes: [['massa', '+1 massa de aura'], ['grau', '+1 grau/passo no dado']] },
                    em_e11: { icone: '🔗', titulo: 'O que esta compra acrescenta?',
                        nota: 'Dobrar o PV compõe: duas compras de PV quadruplicam.',
                        opcoes: [['pv', 'Dobrar o PV'], ['ca', '+1 na CA']] },
                    // Stalker: o "ou" do texto é escolha de COMPRA. Cada cópia vale
                    // localizar OU +1 no acerto, e só as de acerto somam (teto +3).
                    em_e8: { icone: '🎯', titulo: 'O que esta compra do Stalker faz?',
                        nota: 'Localizar não entra em cálculo — é informação de cena. O +1 no acerto soma no ataque deste Hatsu, até +3 no total.',
                        opcoes: [['localizar', 'Localizar por 1h ou 100m'], ['acerto', '+1 para encontrar/acertar']] },
                    // ── Materialização: o +10% por categoria de tamanho ──────────────
                    // Os quatro efeitos de aparência/função dizem "Custo de aura +10% por
                    // categoria de tamanho acima do usuário", e esse acréscimo nunca era
                    // cobrado: virar uma moto custava o mesmo que virar um gato. O número
                    // de categorias é uma escolha do jogador, então vira picker — e o
                    // calcAuraCost lê daqui.
                    // rt_e14 Aura Perigosa Incomum: três propriedades, uma escolha.
                    // Só a Rigidez tem número (Bloqueio +1) e por isso é a única que
                    // chega a um cálculo — ver calcBonusReacao.
                    rt_e14: { icone: '🌀', titulo: 'Qual propriedade incomum?',
                        nota: 'Rigidez soma +1 nos Bloqueios (entra no cálculo). Dispersão e Explosivo são de alcance e condição — a ficha declara, a mesa resolve.',
                        opcoes: [['rigidez', 'Rigidez — Bloqueio +1'], ['dispersao', 'Dispersão — Spray 1,5m'],
                                 ['explosivo', 'Explosivo — TR para não cair']] },
                    rm_e22: _TAMANHO_ACIMA, rm_e23: _TAMANHO_ACIMA,
                    rm_e24: _TAMANHO_ACIMA, rm_e25: _TAMANHO_ACIMA,
                    // ── Manipulação: quantas cargas de Intensidade Temporal ──────────
                    // "+10% de aura por carga (custo não redutível)". Cada carga sobe um
                    // grau dentro da nova escala: 1min → 2min → 3min em combate, 2h → 3h
                    // fora dele. Sem o seletor, o acréscimo não tinha quantidade e o
                    // calcAuraCost não tinha o que cobrar.
                    ma_e12: { icone: '⏳', titulo: 'Quantas cargas de Intensidade Temporal?',
                        nota: '+10% de aura por carga, e este acréscimo NÃO é reduzido por restrição nenhuma.',
                        opcoes: [['0', 'Nenhuma'], ['1', '1 carga — 1min / 2h (+10%)'],
                                 ['2', '2 cargas — 2min / 3h (+20%)'], ['3', '3 cargas — 3min / 4h (+30%)'],
                                 ['4', '4 cargas (+40%)'], ['5', '5 cargas (+50%)'], ['6', '6 cargas (+60%)']] },
                };
                if (_ESCOLHAS_REFORCO[item.id]) {
                    const _cfg = _ESCOLHAS_REFORCO[item.id];
                    const _copR = [].concat(hb.eg || [], hb.ec || []).filter(function (x) { return x === item.id; }).length;
                    const _kR = function (i) { return i > 0 ? (item.id + '#' + i) : item.id; };
                    let _blocosR = '';
                    /* Aura Viva: a 1ª compra escolhe a) Portais ou b) Criaturas/Objetos — é a
                       escolha do livro que o app nunca perguntava, e por isso toda Aura Viva
                       abria ficha de constructo. Fica FORA do laço por cópia: o tipo é do
                       efeito, não de cada compra, e as compras seguintes continuam somando
                       massa ou grau para os dois tipos. */
                    if (item.id === 'em_e1') {
                        const _tp = specialChoices['em_e1_tipo'] || '';
                        const _OP = [['portal', 'a) Portais'], ['criatura', 'b) Criaturas/Objetos']];
                        _blocosR += '<div style="margin-bottom:8px;padding-bottom:8px;border-bottom:1px dashed ' + color + '33">'
                            + '<div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:4px">O que as massas de aura são?</div>'
                            + '<div style="display:flex;gap:5px">'
                            + _OP.map(function (o) {
                                const act = _tp === o[0];
                                return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'em_e1_tipo\',\'' + o[0] + '\')"'
                                    + ' style="flex:1;padding:7px 6px;border-radius:8px;font-size:9px;font-weight:900;cursor:pointer;text-align:center;border:1.5px solid '
                                    + (act ? color : '#374151') + ';background:' + (act ? color + '22' : 'transparent')
                                    + ';color:' + (act ? color : '#9ca3af') + '">' + (act ? '✓ ' : '') + o[1] + '</button>';
                            }).join('')
                            + '</div>'
                            + (_tp === 'portal'
                                ? '<div style="font-size:8px;color:#4ade80;margin-top:4px">✓ Portais: indestrutíveis, sem CA, PV nem dano próprio. O alcance é o que o Hatsu comprou. Guarda nome e imagem para a mesa, e as massas ainda rolam 1d20 usando o seu acerto.</div>'
                                : _tp === 'criatura'
                                ? '<div style="font-size:8px;color:#4ade80;margin-top:4px">✓ Criaturas/Objetos médios: CA 10, PV e dano pelo dado.</div>'
                                : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha a) ou b).</div>')
                            + '</div>';
                    }
                    // 'pulaPrimeira': a 1ª compra é a base do efeito e não tem escolha.
                    const _iniR = _cfg.pulaPrimeira ? 1 : 0;
                    if (_cfg.pulaPrimeira && _copR <= 1) _blocosR = '<div style="font-size:8px;color:#6b7280">A primeira compra é a base. A escolha aparece a partir da segunda.</div>';
                    for (let _i = _iniR; _i < Math.max(_iniR + (_cfg.pulaPrimeira ? 0 : 1), _copR); _i++) {
                        const _ch = _kR(_i);
                        const _at = specialChoices[_ch] || '';
                        _blocosR += '<div style="' + (_i > 0 ? 'margin-top:8px;padding-top:8px;border-top:1px dashed ' + color + '33;' : '') + '">'
                            + (Math.max(1, _copR) > 1 ? '<div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:4px">Compra ' + (_i + 1) + '</div>' : '')
                            + '<div style="display:flex;gap:5px;flex-wrap:wrap">'
                            + _cfg.opcoes.map(function (o) {
                                // Opção pode ser uma string (valor = rótulo) ou um par
                                // [valorGravado, rótulo]. O par existe para os efeitos cujo
                                // cálculo lê um id curto ('massa', 'grau', 'pv', 'ca') e cujo
                                // botão precisa de um texto legível.
                                const _val = Array.isArray(o) ? o[0] : o;
                                const _lbl = Array.isArray(o) ? o[1] : o;
                                const active = _at === _val;
                                const st = 'flex:1;min-width:92px;padding:7px 6px;border-radius:8px;font-size:9px;font-weight:900;cursor:pointer;text-align:center;border:1.5px solid '
                                    + (active ? color : '#374151') + ';background:' + (active ? color + '22' : 'transparent')
                                    + ';color:' + (active ? color : '#9ca3af');
                                return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'' + _ch + '\',\''
                                    + _val.replace(/'/g, "\\'") + '\')" style="' + st + '">' + (active ? '✓ ' : '') + _lbl + '</button>';
                            }).join('')
                            + '</div>'
                            + (_at
                                ? '<div style="font-size:8px;color:#4ade80;margin-top:4px">✓ '
                                    + (function () {
                                        const _o = _cfg.opcoes.filter(function (x) { return (Array.isArray(x) ? x[0] : x) === _at; })[0];
                                        return _o ? (Array.isArray(_o) ? _o[1] : _o) : _at;
                                    })() + '</div>'
                                : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha uma opção.</div>')
                            + '</div>';
                    }
                    specialHtml += '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">' + _cfg.icone + ' ' + _cfg.titulo + '</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-bottom:7px;line-height:1.45">' + _cfg.nota + '</div>'
                        + _blocosR
                        + '</div>';
                }

                // ── ri_e30: Potencial Liberado — uma escolha POR P.N GASTO ─────────────────
                // "Escolha um efeito da tabela por P.N gasto neste efeito. Comprar o MESMO
                //  efeito aumenta seu grau/passo."
                // Então: uma linha de escolha por compra, e o valor que cada opção mostra é
                // quanto ela valeria SE escolhida ali — contando as outras compras que já
                // apontam para ela. Assim o jogador vê a escada antes de decidir.
                // As 8 opções sem número (vantagem, imunidade, sentido, alcance dobrado) não
                // melhoram com recompra: ficam marcadas e o aviso sai no clique.
                if (item.id === 'ri_e30') {
                    const _cop30 = [].concat(hb.eg || [], hb.ec || []).filter(function (x) { return x === 'ri_e30'; }).length;
                    const _todos30 = window.potencialLiberadoTodos ? window.potencialLiberadoTodos() : [];
                    // Quantas vezes cada opção já foi escolhida, por índice de compra.
                    const _porCompra = [];
                    for (let _i = 0; _i < _cop30; _i++) _porCompra.push(specialChoices[window.chavePotencialLiberado(_i)] || '');
                    const _vezesDe = function (id, exceto) {
                        let n = 0;
                        _porCompra.forEach(function (v, k) { if (v === id && k !== exceto) n++; });
                        return n;
                    };
                    let _blocos30 = '';
                    for (let _i = 0; _i < _cop30; _i++) {
                        const _ch30 = window.chavePotencialLiberado(_i);
                        const _at30 = _porCompra[_i];
                        const _obj30 = _at30 && window.potencialLiberadoPorId ? window.potencialLiberadoPorId(_at30) : null;
                        const _grupos30 = ['Físico', 'Sentidos'];
                        _blocos30 += '<div style="' + (_i > 0 ? 'margin-top:8px;padding-top:8px;border-top:1px dashed ' + color + '33;' : '') + '">'
                            + '<div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:4px">P.N ' + (_i + 1) + '</div>'
                            + '<select onchange="event.stopPropagation();window._hEscolherPotencialLiberado(\'' + _ch30 + '\', this.value)" '
                            + 'style="width:100%;box-sizing:border-box;background:#111827;border:1px solid #374151;border-radius:8px;padding:7px 9px;color:#fff;font-size:9px;outline:none">'
                            + '<option value=""' + (!_at30 ? ' selected' : '') + '>— escolha um efeito —</option>'
                            + _grupos30.map(function (g) {
                                const lista = _todos30.filter(function (o) { return o.grupo === g; });
                                if (!lista.length) return '';
                                return '<optgroup label="' + g + '">'
                                    + lista.map(function (o) {
                                        const rot = window.rotuloPotencialLiberado(o);
                                        let sufixo = '';
                                        if (window.potencialLiberadoMelhora(o)) {
                                            const v = window.valorPotencialLiberado(o, _vezesDe(o.id, _i) + 1);
                                            const un = o.aplica.grandeza === 'deslocamento' ? 'm' : '';
                                            sufixo = '  (+' + String(v).replace('.', ',') + un + (o.aplica.attr ? ' ' + o.aplica.attr : '') + ')';
                                        } else if (_vezesDe(o.id, _i) > 0) {
                                            sufixo = '  (já escolhido — não melhora)';
                                        }
                                        return '<option value="' + o.id + '"' + (_at30 === o.id ? ' selected' : '') + '>' + rot + sufixo + '</option>';
                                    }).join('')
                                    + '</optgroup>';
                            }).join('')
                            + '</select>';
                        if (_obj30) {
                            const _vz = _vezesDe(_obj30.id, _i) + 1;
                            const _melhora = window.potencialLiberadoMelhora(_obj30);
                            const _val = _melhora ? window.valorPotencialLiberado(_obj30, _vz) : null;
                            _blocos30 += '<div style="font-size:8px;color:#6b7280;margin-top:3px;line-height:1.45">' + _obj30.efeito + '</div>'
                                + (_melhora
                                    ? '<div style="font-size:8px;color:#4ade80;margin-top:3px">✓ ' + (_vz > 1 ? _vz + 'ª escolha desta opção → ' : '') + '+' + String(_val).replace('.', ',')
                                        + (_obj30.aplica.grandeza === 'deslocamento' ? 'm de deslocamento' : (_obj30.aplica.attr ? ' em ' + _obj30.aplica.attr : ' nas reações'))
                                        + (_obj30.aplica.condicao ? ' <span style="color:#fbbf24">(só em ' + _obj30.aplica.condicao + ')</span>' : '') + '</div>'
                                    : '<div style="font-size:8px;color:#fbbf24;margin-top:3px">⚠ Benefício sem número — recomprar esta opção não melhora nada.</div>');
                        } else {
                            _blocos30 += '<div style="font-size:8px;color:#f87171;margin-top:3px">⚠ Este P.N ainda não foi gasto em nada.</div>';
                        }
                        _blocos30 += '</div>';
                    }
                    specialHtml += '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">💪 Potencial Liberado — 1 escolha por P.N</div>'
                        + _blocos30
                        + '<div style="font-size:8px;color:#6b7280;margin-top:6px">Escolher a MESMA opção de novo sobe o grau/passo: atributo +1, deslocamento +1,5m, reações +1. Os benefícios valem enquanto o Hatsu estiver ativo.</div>'
                        + '</div>';
                }

                // ── ri_e1: Aumento de Atributo — escolher QUAL atributo, por cópia ──────────
                // Onde o grau conta é consequência automática (ver aumentoAtributoPorTeto em
                // hatsu-detail.js): se o atributo aumentado for o do ataque, consome teto de
                // Acerto; se for o da CD, consome teto de CD. O jogador só escolhe o atributo.
                // Regra: cópias compradas no MESMO nível não podem repetir o atributo.
                if (item.id === 'ri_e1') {
                    const ATTRS = ['FOR','DES','CON','INT','SAB','PRE'];
                    const _copias = [].concat(hb.eg || [], hb.ec || []).filter(function(x){ return x === item.id; }).length;
                    const _niveisCompra = (hb.efeitoNiveis && hb.efeitoNiveis['ri_e1']) || [];
                    const _kAttr = function(i){ return i > 0 ? ('ri_e1_attr#' + i) : 'ri_e1_attr'; };
                    let _blocos = '';
                    for (let _i = 0; _i < _copias; _i++) {
                        const _chave = _kAttr(_i);
                        const _atual = specialChoices[_chave] || '';
                        const _nivelDesta = _niveisCompra[_i];
                        // Atributos já usados por OUTRA cópia comprada no mesmo nível.
                        const _bloqueados = [];
                        for (let _j = 0; _j < _copias; _j++) {
                            if (_j === _i) continue;
                            if (_nivelDesta == null || _niveisCompra[_j] !== _nivelDesta) continue;
                            const _outro = specialChoices[_kAttr(_j)];
                            if (_outro) _bloqueados.push(_outro);
                        }
                        _blocos += '<div style="' + (_i > 0 ? 'margin-top:8px;padding-top:8px;border-top:1px dashed ' + color + '33;' : '') + '">'
                            + '<div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:4px">Compra ' + (_i + 1)
                            + (_nivelDesta != null ? ' <span style="color:#4b5563">(nível ' + _nivelDesta + ')</span>' : '') + '</div>'
                            + '<div style="display:flex;gap:4px;flex-wrap:wrap">'
                            + ATTRS.map(function (a) {
                                var active = _atual === a;
                                var travado = !active && _bloqueados.indexOf(a) >= 0;
                                var st = 'flex:1;min-width:48px;padding:7px 4px;border-radius:8px;font-size:9px;font-weight:900;border:1.5px solid '
                                    + (active ? color : (travado ? '#1f2937' : '#374151'))
                                    + ';background:' + (active ? color + '22' : 'transparent')
                                    + ';color:' + (active ? color : (travado ? '#374151' : '#9ca3af'))
                                    + ';cursor:' + (travado ? 'not-allowed' : 'pointer') + ';opacity:' + (travado ? '.45' : '1');
                                var onclick = travado
                                    ? "event.stopPropagation();alert('Este atributo já foi aumentado por outra compra no mesmo nível. Escolha outro.')"
                                    : "event.stopPropagation();window._hSetSpecialChoice('" + _chave + "','" + a + "')";
                                return '<button onclick="' + onclick + '" style="' + st + '">' + a + (travado ? ' 🔒' : '') + '</button>';
                            }).join('')
                            + '</div>'
                            + (_atual ? '' : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha o atributo desta compra.</div>')
                            + '</div>';
                    }
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">💪 Qual atributo aumentar?</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-bottom:8px">+2 no valor (mod. +1). Se for o atributo do ataque ou da CD deste Hatsu, o grau consome o teto correspondente automaticamente. Não repita o mesmo atributo em compras do mesmo nível.</div>'
                        + _blocos
                        + '</div>';
                }

                // ── Efeitos com GRAU DE ESCOLHA (Intensificação) ────────────────────────────
                // Aumentar um atributo melhora acerto, CD do TR e o dano ao mesmo tempo, e o teto
                // é por característica — então o jogador precisa declarar onde o grau conta.
                // Sem escolha, o grau não é aplicado em lugar nenhum (e a tela avisa).
                if ((window.GRAU_ESCOLHIDO_EFEITOS || {})[item.id]) {
                    const _ge = window.GRAU_ESCOLHIDO_EFEITOS[item.id];
                    const _geOpcoes = window.grauEscolhidoOpcoes
                        ? (window.grauEscolhidoOpcoes(item.id, char.class) || [])
                        : (_ge.opcoes || []);
                    const _geChosen = specialChoices[item.id] || '';
                    const _geIcons = { 'Acerto': '⚔️', 'CD do TR': '🎯', 'Dano/Cura': '🔥', 'Redução de Custo': '💨',
                        'Atributos': '💪', 'Área': '🔵', 'Alcance/Área': '📏', 'Duração': '⏱', 'Número de Alvos': '👥' };
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">⚖ Aplicar o Grau em:</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-bottom:8px">Este efeito concede ' + _ge.graus + ' Grau/Passo. Escolha a característica — é ela que consome o teto do seu nível.</div>'
                        + '<div style="display:flex;gap:6px;flex-wrap:wrap">'
                        + _geOpcoes.map(function (o) {
                            var active = _geChosen === o;
                            return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'' + item.id + '\',\'' + o + '\')" '
                                + 'style="flex:1;min-width:82px;padding:7px;border-radius:8px;font-size:9px;font-weight:900;cursor:pointer;border:1.5px solid '
                                + (active ? color : '#1f2937') + ';background:' + (active ? color + '22' : 'transparent')
                                + ';color:' + (active ? color : '#9ca3af') + ';transition:all .15s">'
                                + (_geIcons[o] || '') + ' ' + o + '</button>';
                        }).join('')
                        + '</div>'
                        + (_geChosen
                            ? '<div style="font-size:8px;color:' + color + ';margin-top:5px">✓ +' + _ge.graus + ' Grau/Passo em ' + _geChosen + '</div>'
                            : '<div style="font-size:8px;color:#f87171;margin-top:5px">⚠ Sem escolha, o grau não é aplicado.</div>')
                        + '</div>';
                }

                // eg1: Aumento de Alcance — ask if it's alcance or área
                if (item.id === 'eg1') {
                    const chosen = specialChoices['eg1'] || '';
                    const eg1opts = [['Alcance','📐'],['Área','🔵']];
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid '+ color +'33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:'+ color +';text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">📍 Aplicar bônus em:</div>'
                        + '<div style="display:flex;gap:6px">'
                        + eg1opts.map(function([o,icon]){
                            var active = chosen === o;
                            return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'eg1\',\''+ o +'\')" '
                                + 'style="flex:1;padding:7px;border-radius:8px;font-size:9px;font-weight:900;cursor:pointer;border:1.5px solid '+ (active?color:'#1f2937') +';background:'+ (active?color+'22':'transparent') +';color:'+ (active?color:'#9ca3af') +';transition:all .15s">'
                                + icon +' '+ o +'</button>';
                        }).join('')
                        + '</div>'
                        + (chosen ? '<div style="font-size:8px;color:'+ color +';margin-top:5px">✓ +1,5m de '+ chosen +'</div>' : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha alcance ou área</div>')
                        + '</div>';
                }

                // eg9: Ajuste de Forma (Área) — ask shape
                if (item.id === 'eg9') {
                    const chosen = specialChoices['eg9'] || '';
                    const eg9shapes = [['Cone','📐'],['Linha','➡️'],['Esfera','🔵']];
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid '+ color +'33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:'+ color +';text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">🔵 Forma da Área:</div>'
                        + '<div style="display:flex;gap:6px">'
                        + eg9shapes.map(function([o,icon]){
                            var active = chosen === o;
                            return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'eg9\',\''+ o +'\')" '
                                + 'style="flex:1;padding:7px;border-radius:8px;font-size:9px;font-weight:900;cursor:pointer;border:1.5px solid '+ (active?color:'#1f2937') +';background:'+ (active?color+'22':'transparent') +';color:'+ (active?color:'#9ca3af') +';transition:all .15s">'
                                + icon +' '+ o +'</button>';
                        }).join('')
                        + '</div>'
                        + (chosen ? '<div style="font-size:8px;color:'+ color +';margin-top:5px">✓ Área em '+ chosen +' de 1,5m</div>' : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha a forma da área</div>')
                        + '</div>';
                }

                // em_e2: Distância Segura (+6m Alcance ou +3m Área)
                // em_e14: Expansão de Domínio — as DUAS opções são Área; muda o ponto de
                // partida. Os rótulos antigos ("Alcance"/"Área") ficaram gravados em fichas
                // salvas e continuam sendo entendidos por opcaoExpansaoDominio.
                if (item.id === 'em_e2' || item.id === 'em_e14') {
                    const scKey = item.id;
                    const chosen = specialChoices[scKey] || '';
                    const opts = item.id === 'em_e2'
                        ? [['Alcance','📐','+6m · 4 Grau/Passo'],['Área','🔵','+3m · 2 Grau/Passo']]
                        : [['si','🎯','Área 6m, partindo de si · 4 Grau/Passo'],['distancia','📐','Área 3m, à distância · 2 Grau/Passo']];
                    const confirmLabel = item.id === 'em_e2'
                        ? { Alcance: '+6m · 4 Grau/Passo', 'Área': '+3m · 2 Grau/Passo' }
                        : { si: 'Área de 6m a partir de si ou de uma marca · 4 Grau/Passo',
                            distancia: 'Área de 3m à distância · 2 Grau/Passo',
                            'Área': 'Área de 6m a partir de si ou de uma marca · 4 Grau/Passo',
                            Alcance: 'Área de 3m à distância · 2 Grau/Passo' };
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid '+ color +'33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:'+ color +';text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">📐 Aplicar bônus em:</div>'
                        + '<div style="display:flex;gap:6px">'
                        + opts.map(function(op){
                            var active = chosen === op[0];
                            return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\''+ scKey +'\',\''+ op[0] +'\')" '
                                + 'style="flex:1;padding:7px;border-radius:8px;font-size:9px;font-weight:900;cursor:pointer;border:1.5px solid '+ (active?color:'#1f2937') +';background:'+ (active?color+'22':'transparent') +';color:'+ (active?color:'#9ca3af') +';transition:all .15s">'
                                + op[1]+' '+op[0]+' <span style="font-size:7px;opacity:.7">('+op[2]+')</span></button>';
                        }).join('')
                        + '</div>'
                        + (chosen ? '<div style="font-size:8px;color:'+ color +';margin-top:5px">✓ '+chosen+': '+(confirmLabel[chosen]||'')+'</div>'
                                   : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha onde aplicar</div>')
                        + '</div>';
                }

                // ma_e16 Marionete Tática: DUAS Características, entre as 7 que o
                // efeito libera. Dois seletores por compra, porque escolher a mesma
                // duas vezes seria uma escolha só com cara de duas.
                if (item.id === 'ma_e16') {
                    const _mtOps = ((window.CONSTRUCTO_DB || {}).MARIONETE_TATICA_OPCOES) || [];
                    const _mtCop = [].concat(hb.eg || [], hb.ec || []).filter(function (x) { return x === 'ma_e16'; }).length;
                    let _mtHtml = '';
                    for (let _m = 0; _m < Math.max(1, _mtCop); _m++) {
                        const _suf = _m > 0 ? '#' + _m : '';
                        _mtHtml += '<div style="' + (_m > 0 ? 'margin-top:8px;padding-top:8px;border-top:1px dashed ' + color + '33;' : '') + '">'
                            + (_mtCop > 1 ? '<div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:4px">Compra ' + (_m + 1) + '</div>' : '');
                        [1, 2].forEach(function (_n) {
                            const _k = 'ma_e16_c' + _n + _suf;
                            const _outra = specialChoices['ma_e16_c' + (_n === 1 ? 2 : 1) + _suf] || '';
                            _mtHtml += '<div style="font-size:8px;color:#6b7280;margin:4px 0 3px">Característica ' + _n + '</div>'
                                + '<select onchange="event.stopPropagation();window._hSetSpecialChoice(\'' + _k + '\', this.value)" '
                                + 'style="width:100%;background:#111827;border:1px solid #374151;border-radius:7px;padding:5px;color:#e5e7eb;font-size:9px">'
                                + '<option value="">— escolher —</option>'
                                + _mtOps.map(function (o) {
                                    // A outra metade já levou esta: some da lista desta.
                                    if (o === _outra) return '';
                                    return '<option value="' + o + '"' + (specialChoices[_k] === o ? ' selected' : '') + '>' + o + '</option>';
                                }).join('') + '</select>';
                        });
                        _mtHtml += '</div>';
                    }
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:9px;font-weight:700;color:' + color + ';margin-bottom:2px">🎎 Marionete Tática</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-bottom:6px">Duas Características da Tabela de Materializações, entre as 7 que este efeito libera.</div>'
                        + _mtHtml + '</div>';
                }
                // rma_m2: Zetsu Interrompe — ask which benefit
                if (item.id === 'rma_m2') {
                    const chosen = specialChoices['rma_m2'] || '';
                    const opts2 = [['Dano Sanidade','💜','−2 San/rod no alvo'],['Bônus Jogadas','⚡','+2 jogadas a favor']];
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid '+ color +'33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:'+ color +';text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">⚡ Efeito do Zetsu:</div>'
                        + '<div style="display:flex;gap:6px">'
                        + opts2.map(function(op){
                            var active = chosen === op[0];
                            return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'rma_m2\',\''+ op[0] +'\')" '
                                + 'style="flex:1;padding:7px;border-radius:8px;font-size:8px;font-weight:900;cursor:pointer;border:1.5px solid '+ (active?color:'#1f2937') +';background:'+ (active?color+'22':'transparent') +';color:'+ (active?color:'#9ca3af') +';transition:all .15s">'
                                + op[1]+' '+op[0]+' <span style="font-size:7px;opacity:.7;display:block">'+ op[2] +'</span></button>';
                        }).join('')
                        + '</div>'
                        + (chosen ? '<div style="font-size:8px;color:'+ color +';margin-top:5px">✓ '+chosen+'</div>'
                                   : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha o efeito do Zetsu</div>')
                        + '</div>';
                }

                // eg10: Flagelo da Mente — não tem mais modo a escolher.
                // Antes o jogador escolhia entre "Puro" (1d10 substituindo o dano base) e
                // "Complementar" (1d8 adicional). Pelo manual, o Flagelo é o Dano/Cura Focal
                // da SANIDADE: sempre a sua própria linha, partindo de 1d10 e subindo um
                // grau/passo por compra. Um Hatsu pode ter dano em PV e em Sanidade ao mesmo
                // tempo, sem escolher entre eles.

                // rm_e2: Golem de Aura — material picker (tamanho fixo: Pequeno)
                // rev. — cada cópia comprada (Golem de Aura é repetível) precisa de material e
                // Característica de Invocação PRÓPRIOS. Antes, as duas escolhas viviam numa chave
                // única compartilhada ('rm_e2'/'rm_e2_carac'), então a 2ª cópia sobrescrevia a 1ª e
                // era impossível ter dois Golems diferentes. Cópia 0 usa a chave sem sufixo (mantém
                // compatibilidade com hatsus salvos antes desta correção); cópias extras usam "#N".
                if (item.id === 'rm_e2') {
                   // ── Materialização é de SÓLIDOS ──────────────────────────────────
                    // "Gasoso" saiu da lista (e "Energia", que o livro passou a trazer, não
                    // entrou). Materialização/Conjuração cria o que tem corpo e massa — algo
                    // que pode ser atingido. Constructo de energia é EMISSÃO; de gás ou
                    // fumaça é TRANSMUTAÇÃO (Forma Esculpida Maleável, que cresce 1,5x1,5m
                    // a cada recompra).
                    //
                    // O motivo não é só narrativo: material era escolha livre do jogador, e
                    // gás/energia carregam imunidade a dano físico. Qualquer um que entendesse
                    // a mecânica escolheria sempre esses dois. Tirar do cardápio resolve sem
                    // precisar de regra de exceção.
                    //
                    // Líquido/Gel FICA: tem massa, agarra, segura e pode ser atingido — o
                    // critério que vale é "tem corpo atingível", não "sólido" ao pé da letra.
                    //
                    // A tabela CA_POR_MATERIAL em constructo-db.js mantém 'Gasoso' de
                    // propósito: o bestiário usa gás em criatura (o Cavalo Bolha tem "Corpo
                    // Gasoso de Núcleo Sólido"), e fichas salvas antes desta mudança podem
                    // tê-lo escolhido. A restrição é só do seletor do jogador.
                    const MATERIAIS = [
                        { nome:'Tecido/Papel',      ca:11, icon:'📄' },
                        { nome:'Cristal/Vidro',     ca:12, icon:'💎' },
                        { nome:'Madeira/Orgânico',  ca:13, icon:'🌿' },
                        { nome:'Mineral/Pedra',     ca:14, icon:'🪨' },
                        { nome:'Líquido/Gel',       ca:14, icon:'💧' },
                        { nome:'Metal',             ca:15, icon:'⚙️' },
                    ];
                    const CARACTS_E2 = window.CARACTERISTICAS_INVOCACAO || [];
                    const totalCopiasRm2 = Math.max(1, (hb.ec||[]).filter(function(x){ return x === 'rm_e2'; }).length);
                    const keyRm2 = function(base, i) { return i > 0 ? (base + '#' + i) : base; };
                    let blocksRm2Html = '';
                    for (let _i = 0; _i < totalCopiasRm2; _i++) {
                        const matKey = keyRm2('rm_e2', _i);
                        const caracKey = keyRm2('rm_e2_carac', _i);
                        const chosenMat = specialChoices[matKey] || '';
                        const matSel = MATERIAIS.find(function(m){ return m.nome === chosenMat; });
                        const chosenCaracE2 = specialChoices[caracKey] || '';
                        const caracSelE2 = CARACTS_E2.find(function(c){ return c.nome === chosenCaracE2; });
                        const tituloGolem = totalCopiasRm2 > 1 ? ('💜 Golem #' + (_i + 1) + ' — Material:') : '💜 Material do Constructo:';
                        blocksRm2Html += '<div style="' + (_i > 0 ? ('margin-top:14px;padding-top:12px;border-top:1px dashed ' + color + '33;') : '') + '">'
                            + '<div style="font-size:8px;font-weight:900;color:'+ color +';text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">'+ tituloGolem +'</div>'
                            + '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px">'
                            + MATERIAIS.map(function(m) {
                                var active = chosenMat === m.nome;
                                return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\''+ matKey +'\',\''+ m.nome +'\')" '
                                    + 'style="padding:5px 8px;border-radius:7px;font-size:8px;font-weight:900;cursor:pointer;border:1.5px solid '+ (active?color:'#1f2937') +';background:'+ (active?color+'22':'transparent') +';color:'+ (active?color:'#d1d5db') +';transition:all .15s">'
                                    + m.icon + ' ' + m.nome + ' <span style="opacity:.7;font-size:7px">CA '+ m.ca +'</span></button>';
                            }).join('')
                            + '</div>'
                            + '<div style="font-size:8px;color:#6b7280;margin-bottom:6px">📍 Tamanho: <strong style="color:#d1d5db">Pequeno</strong> (fixo)</div>'
                            + (chosenMat
                                ? '<div style="background:#060d1a;border:1px solid '+ color +'33;border-radius:8px;padding:8px;font-size:8px;color:#9ca3af">'
                                    + '<span style="color:'+ color +';font-weight:700">✓ Constructo: '+ chosenMat +' · Pequeno</span><br>'
                                    + 'CA base: '+ (matSel ? matSel.ca : '—') +' + INT &nbsp;|&nbsp; PV = 5 + CON×2'
                                  + '</div>'
                                : '<div style="font-size:8px;color:#f87171;margin-top:2px">⚠ Escolha o material</div>')
                            + '<div style="font-size:8px;font-weight:900;color:'+ color +';text-transform:uppercase;letter-spacing:1px;margin:10px 0 8px">✨ Característica de Invocação (grátis):</div>'
                            + '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px">'
                            + CARACTS_E2.map(function(c) {
                                var active = chosenCaracE2 === c.nome;
                                return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\''+ caracKey +'\',\''+ c.nome +'\')" '
                                    + 'style="padding:4px 8px;border-radius:7px;font-size:8px;font-weight:900;cursor:pointer;border:1.5px solid '+ (active?color:'#1f2937') +';background:'+ (active?color+'22':'transparent') +';color:'+ (active?color:'#d1d5db') +';transition:all .15s">'
                                    + c.icon + ' ' + c.nome + '</button>';
                            }).join('')
                            + '</div>'
                            + (caracSelE2
                                ? '<div style="background:#060d1a;border:1px solid '+ color +'33;border-radius:8px;padding:8px;font-size:8px;color:#9ca3af">'
                                    + '<span style="color:'+ color +';font-weight:700">'+ caracSelE2.icon +' '+ caracSelE2.nome +'</span><br>'
                                    + caracSelE2.desc
                                  + '</div>'
                                : '<div style="font-size:8px;color:#f87171;margin-top:2px">⚠ Escolha a Característica de Invocação incluída gratuitamente</div>')
                            + '</div>';
                    }
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid '+ color +'33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + blocksRm2Html
                        + '</div>';
                }

                // rm_e3: Características Básicas — picker de 1 Característica de Invocação
                if (item.id === 'rm_e3') {
                    const chosenCarac = specialChoices['rm_e3'] || '';
                    const CARACTS = window.CARACTERISTICAS_INVOCACAO || [];
                    const caracSel = CARACTS.find(function(c){ return c.nome === chosenCarac; });
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid '+ color +'33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:'+ color +';text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">✨ Característica de Invocação:</div>'
                        + '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px">'
                        + CARACTS.map(function(c) {
                            var active = chosenCarac === c.nome;
                            return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'rm_e3\',\''+ c.nome +'\')" '
                                + 'style="padding:4px 8px;border-radius:7px;font-size:8px;font-weight:900;cursor:pointer;border:1.5px solid '+ (active?color:'#1f2937') +';background:'+ (active?color+'22':'transparent') +';color:'+ (active?color:'#d1d5db') +';transition:all .15s">'
                                + c.icon + ' ' + c.nome + '</button>';
                        }).join('')
                        + '</div>'
                        + (caracSel
                            ? '<div style="background:#060d1a;border:1px solid '+ color +'33;border-radius:8px;padding:8px;font-size:8px;color:#9ca3af">'
                                + '<span style="color:'+ color +';font-weight:700">'+ caracSel.icon +' '+ caracSel.nome +'</span><br>'
                                + caracSel.desc
                              + '</div>'
                            : '<div style="font-size:8px;color:#f87171;margin-top:2px">⚠ Escolha uma Característica</div>')
                        + '</div>';
                }

                // eg17: Dor pra Disgrama! — choose between duration reduction or concentration penalty
                if (item.id === 'eg17') {
                    const chosen = specialChoices['eg17'] || '';
                    const eg17opts = [
                        ['Reduz Duração','⏱','−1/3 da duração total'],
                        ['Penalidade TR','🎲','−5 no TR de Concentração'],
                    ];
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid '+ color +'33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:'+ color +';text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">⚡ Consequência do Dano Contínuo:</div>'
                        + '<div style="display:flex;gap:6px">'
                        + eg17opts.map(function(op) {
                            var active = chosen === op[0];
                            return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'eg17\',\''+ op[0] +'\')" '
                                + 'style="flex:1;padding:8px 6px;border-radius:8px;font-size:8px;font-weight:900;cursor:pointer;border:1.5px solid '+ (active?color:'#1f2937') +';background:'+ (active?color+'22':'transparent') +';color:'+ (active?color:'#9ca3af') +';transition:all .15s;text-align:center">'
                                + op[1]+' <b>'+ op[0] +'</b><br><span style="font-size:7px;opacity:.7">'+ op[2] +'</span></button>';
                        }).join('')
                        + '</div>'
                        + (chosen ? '<div style="font-size:8px;color:'+ color +';margin-top:6px">✓ '+chosen+'</div>'
                                  : '<div style="font-size:8px;color:#f87171;margin-top:4px">⚠ Escolha a consequência</div>')
                        + '</div>';
                }
                // rt_e4: Transmutação Elemental — escolhe até 2 elementos + 1 sub-efeito da progressão
                // (de qualquer um dos elementos escolhidos) por cópia comprada do efeito
                if (item.id === 'rt_e4') {
                    specialHtml = window._hBuildTransmutacaoProgressaoHtml('rt_e4', window.TRANSMUTACAO_DB ? window.TRANSMUTACAO_DB.elemental : [], color, totalCopies, charLevel, hb, '⚡ Escolha o Elemento:');
                }

                // rt_e5: Transmutação Versátil — mesma lógica de rt_e4, mas sobre a lista "versatil"
                if (item.id === 'rt_e5') {
                    specialHtml = window._hBuildTransmutacaoProgressaoHtml('rt_e5', window.TRANSMUTACAO_DB ? window.TRANSMUTACAO_DB.versatil : [], color, totalCopies, charLevel, hb, '🔮 Escolha a Propriedade:');
                }
                // eg6: Poder é Intenção — pn:0, picker de efeito alvo (Gerais + Categoria)
                if (item.id === 'eg6') {
                    const chosen = specialChoices['eg6'] || '';
                    const eg6Gerais = (window.HATSU_DB && window.HATSU_DB.efeitos_gerais) || [];
                    const eg6CatEfs = (catDB && catDB.efeitos) ? catDB.efeitos : [];
                    const allEgList6 = [...eg6Gerais, ...eg6CatEfs];
                    Object.values((window.HATSU_DB && window.HATSU_DB.categorias) || {}).forEach(function (c) {
                        (c.efeitos || []).forEach(function (e) {
                            if (!allEgList6.some(function (x) { return x.id === e.id; })) allEgList6.push(e);
                        });
                    });
                    function eg6BtnHtml(e) {
                        var active = chosen === e.id;
                        var rq = checkReq(e.req);
                        var isBlocked = !rq.ok;
                        var btnStyle = 'padding:4px 8px;border-radius:7px;font-size:8px;white-space:nowrap;transition:all .15s;font-weight:' + (active?'900':'600') + ';border:1.5px solid ';
                        if (active) {
                            btnStyle += color + ';background:' + color + '22;color:' + color + ';cursor:pointer';
                        } else if (isBlocked) {
                            btnStyle += '#ef444433;background:#0f1117;color:#6b728066;cursor:not-allowed;opacity:0.55';
                        } else {
                            btnStyle += '#1f2937;background:transparent;color:#9ca3af;cursor:pointer';
                        }
                        var onclick;
                        if (isBlocked) {
                            var alertMsg = '❌ Requisito não atendido\\n\\n' + rq.reason + '\\n\\nReq: ' + e.req;
                            onclick = 'event.stopPropagation();alert(\'' + alertMsg.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\n/g,'\\n') + '\')';
                        } else {
                            onclick = 'event.stopPropagation();window._hSetSpecialChoice(\'eg6\',\'' + e.id + '\')';
                        }
                        return '<button onclick="' + onclick + '" style="' + btnStyle + '">'
                            + (active ? '✓ ' : '') + e.nome + (isBlocked ? ' 🔒' : '') + '</button>';
                    }
                    // ── Todas as categorias, com bloqueio por afinidade ────────────────────
                    // O efeito precisa mostrar TODAS as categorias: quem pegou restrições para
                    // alcançar outra categoria tem de ver aquele efeito desbloqueado; quem não
                    // pegou, vê bloqueado. O teto por categoria sai da tabela de Acesso a
                    // Categorias (p6), que já considera +2 níveis por Restrição Extrema.
                    function eg6BtnComTeto(e, tetoNivel) {
                        var nivelEf = window.nivelDoEfeito ? window.nivelDoEfeito(e) : 1;
                        if (nivelEf > tetoNivel) {
                            var msg = '🔒 Fora do seu acesso\\n\\nEste efeito é de nível ' + nivelEf
                                + ' e sua afinidade com essa categoria libera até o nível ' + tetoNivel + '.'
                                + '\\n\\nSuba de nível ou adicione uma Restrição Extrema (+2 níveis).';
                            var st = 'padding:4px 8px;border-radius:7px;font-size:8px;white-space:nowrap;font-weight:600;border:1px solid #ef444433;background:#0f1117;color:#6b728066;cursor:not-allowed;opacity:0.55';
                            return '<button onclick="event.stopPropagation();alert(\'' + msg.replace(/'/g, "\\'") + '\')" style="' + st + '">' + e.nome + ' 🔒</button>';
                        }
                        return eg6BtnHtml(e);
                    }

                    const eg6Cats = (window.HATSU_DB && window.HATSU_DB.categorias) || {};
                    const eg6Ordem = ['INTENSIFICAÇÃO','TRANSMUTAÇÃO','MATERIALIZAÇÃO','EMISSÃO','MANIPULAÇÃO'];
                    let eg6CatsHtml = '';
                    eg6Ordem.forEach(function (nomeCat) {
                        const cat = eg6Cats[nomeCat];
                        if (!cat || !cat.efeitos) return;
                        const teto = window.acessoMaxPorCategoria
                            ? window.acessoMaxPorCategoria(char.class, charLevel, hb, nomeCat) : 0;
                        const propria = nomeCat === char.class;
                        const af = propria ? 100 : (((window.CATEGORY_AFFINITY || {})[char.class] || {})[nomeCat] || 0);
                        const rotulo = propria ? '⚡ ' + nomeCat + ' (sua categoria)' : '◈ ' + nomeCat + ' — ' + af + '%';
                        const situacao = teto > 0 ? 'até nível ' + teto : 'sem acesso';
                        eg6CatsHtml += '<div style="font-size:7px;font-weight:700;color:' + (propria ? color : '#6b7280') + ';margin:6px 0 2px;text-transform:uppercase;letter-spacing:1px">'
                            + rotulo + ' <span style="color:#4b5563">(' + situacao + ')</span></div>'
                            + '<div style="display:flex;flex-wrap:wrap;gap:4px">'
                            + cat.efeitos.filter(function (e) { return e.id !== 'eg6'; })
                                .map(function (e) { return eg6BtnComTeto(e, teto); }).join('')
                            + '</div>';
                    });

                    // Especialização: regra própria. Só aparece para Manipulador/Materializador
                    // que cumpriu a pirâmide de restrições. Para os demais, nem é exibida.
                    const eg6PodeEsp = ['MANIPULAÇÃO','MATERIALIZAÇÃO'].indexOf(char.class) >= 0
                        && window.checkEspecializacaoAccess
                        && window.checkEspecializacaoAccess(hb).ok;
                    if (eg6PodeEsp && eg6Cats['ESPECIALIZAÇÃO'] && eg6Cats['ESPECIALIZAÇÃO'].efeitos) {
                        eg6CatsHtml += '<div style="font-size:7px;font-weight:700;color:#c084fc;margin:6px 0 2px;text-transform:uppercase;letter-spacing:1px">✦ ESPECIALIZAÇÃO — 1% <span style="color:#4b5563">(até nível 3)</span></div>'
                            + '<div style="display:flex;flex-wrap:wrap;gap:4px">'
                            + eg6Cats['ESPECIALIZAÇÃO'].efeitos.map(function (e) { return eg6BtnComTeto(e, 3); }).join('')
                            + '</div>';
                    }

                    const eg6Buttons = '<div style="font-size:7px;font-weight:700;color:#9ca3af;margin:2px 0;text-transform:uppercase;letter-spacing:1px">🌐 Efeitos Gerais</div>'
                        + '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:4px">'
                        + eg6Gerais.filter(function(e){ return e.id !== 'eg6'; }).map(eg6BtnHtml).join('')
                        + '</div>'
                        + eg6CatsHtml;
                    const chosenEff6 = chosen ? allEgList6.find(function(e){ return e.nome === chosen; }) : null;
                    const chosenPanel6 = chosenEff6
                        ? '<div style="margin-top:6px;background:#060d1a;border:1px solid '+ color +'33;border-radius:8px;padding:8px">'
                            + '<div style="font-size:8px;font-weight:900;color:'+ color +';margin-bottom:3px">🎯 '+ chosenEff6.nome +'</div>'
                            + '<div style="font-size:8px;color:#9ca3af;line-height:1.5;margin-bottom:4px">'+ chosenEff6.desc +'</div>'
                            + '<div style="font-size:7px;color:#4b5563;font-style:italic">Req: '+ chosenEff6.req +'</div>'
                            + '</div>'
                        : '<div style="font-size:8px;color:#f87171;margin-top:2px">⚠ Selecione o efeito alvo</div>';
                    // Quem recebe o efeito redirecionado. Mesma lógica da origem do dano no
                    // Dano/Cura Focal: o efeito é o mesmo, muda em quem ele pousa. Sem isso o
                    // app dizia "direcionado a inimigo(s)" e a mesa não tinha onde registrar
                    // um Poder é Intenção que mira o próprio usuário ou o constructo.
                    const dest6 = specialChoices['eg6_destino'] || 'alvo';
                    const OPC6 = [
                        ['alvo',    '🎯 O alvo (inimigo)'],
                        ['usuario', '🙋 O próprio usuário'],
                        ['hatsu',   '🧩 O Hatsu / constructo'],
                    ];
                    const destino6 = '<div style="margin-top:8px;padding-top:8px;border-top:1px dashed ' + color + '33">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">Quem recebe o efeito?</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-bottom:6px">O padrão é o alvo, como diz a descrição do efeito.</div>'
                        + '<div style="display:flex;flex-direction:column;gap:5px">'
                        + OPC6.map(function (par) {
                            const on = dest6 === par[0];
                            return '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'eg6_destino\',\'' + par[0] + '\')" '
                                + 'style="padding:7px 10px;border-radius:8px;font-size:8px;font-weight:700;cursor:pointer;text-align:left;border:1.5px solid '
                                + (on ? color : '#1f2937') + ';background:' + (on ? color + '22' : 'transparent')
                                + ';color:' + (on ? color : '#9ca3af') + '">' + par[1] + '</button>';
                        }).join('')
                        + '</div></div>';
                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid '+ color +'33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:'+ color +';text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">🎯 Poder é Intenção</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-bottom:8px">Selecione o efeito que será redirecionado:</div>'
                        + eg6Buttons
                        + chosenPanel6
                        + (chosen ? destino6 : '')
                        + '</div>';
                }

                // rm_e8: Imbuir Conjuração — efeitos SEM pré-requisito, de qualquer categoria
                // exceto Especialização, com nível igual ou abaixo do conjurador.
                // Igual ao Kamikaze: ignora pré-requisito, mas nunca o nível.
                if (item.id === 'rm_e8') {
                    const chosen8 = specialChoices['rm_e8'] || '';
                    const cats8 = (window.HATSU_DB && window.HATSU_DB.categorias) || {};
                    const ordem8 = ['INTENSIFICAÇÃO','TRANSMUTAÇÃO','MATERIALIZAÇÃO','EMISSÃO','MANIPULAÇÃO'];
                    const gerais8 = (window.HATSU_DB && window.HATSU_DB.efeitos_gerais) || [];
                    const todos8 = [];

                    function elegivel8(e) {
                        if (e.id === 'rm_e8') return false;
                        if (!window.efeitoSemPreRequisito || !window.efeitoSemPreRequisito(e)) return false;
                        const nv = window.nivelDoEfeito ? window.nivelDoEfeito(e) : 1;
                        // Também pelo nível efetivo, para o Imbuir Conjuração acompanhar.
                        const _nvEf = Math.min(12, charLevel
                            + (window.contarRestricoesExtremas ? window.contarRestricoesExtremas(hb) : 0) * 2);
                        return nv <= _nvEf;
                    }
                    function btn8(e) {
                        const active = chosen8 === e.id;
                        let st = 'padding:4px 8px;border-radius:7px;font-size:8px;white-space:nowrap;font-weight:' + (active ? '900' : '600') + ';border:1px solid ';
                        st += active ? (color + ';background:' + color + '22;color:' + color) : '#1f2937;background:transparent;color:#9ca3af';
                        st += ';cursor:pointer';
                        const onclick = 'event.stopPropagation();window._hSetSpecialChoice(\'rm_e8\',\'' + e.id + '\')';
                        return '<button onclick="' + onclick + '" style="' + st + '">' + (active ? '✓ ' : '') + e.nome + '</button>';
                    }

                    let secoes8 = '';
                    const g8 = gerais8.filter(elegivel8);
                    g8.forEach(function (e) { todos8.push(e); });
                    if (g8.length) {
                        secoes8 += '<div style="font-size:7px;font-weight:700;color:#9ca3af;margin:2px 0;text-transform:uppercase;letter-spacing:1px">🌐 Efeitos Gerais</div>'
                            + '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:4px">' + g8.map(btn8).join('') + '</div>';
                    }
                    ordem8.forEach(function (nomeCat) {
                        const cat = cats8[nomeCat];
                        if (!cat || !cat.efeitos) return;
                        const lista = cat.efeitos.filter(elegivel8);
                        if (!lista.length) return;
                        lista.forEach(function (e) { todos8.push(e); });
                        secoes8 += '<div style="font-size:7px;font-weight:700;color:#6b7280;margin:6px 0 2px;text-transform:uppercase;letter-spacing:1px">◈ ' + nomeCat + '</div>'
                            + '<div style="display:flex;flex-wrap:wrap;gap:4px">' + lista.map(btn8).join('') + '</div>';
                    });

                    const esc8 = chosen8 ? todos8.find(function (e) { return e.nome === chosen8; }) : null;
                    const painel8 = esc8
                        ? '<div style="margin-top:6px;background:#060d1a;border:1px solid ' + color + '33;border-radius:8px;padding:8px">'
                            + '<div style="font-size:8px;font-weight:900;color:' + color + ';margin-bottom:3px">🔮 ' + esc8.nome + '</div>'
                            + '<div style="font-size:8px;color:#9ca3af;line-height:1.5;margin-bottom:4px">' + esc8.desc + '</div>'
                            + '<div style="font-size:7px;color:#4b5563;font-style:italic">Req: ' + esc8.req + '</div>'
                            + '</div>'
                        : '<div style="font-size:8px;color:#f87171;margin-top:2px">⚠ Selecione o efeito a imbuir</div>';

                    specialHtml = '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                        + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">🔮 Imbuir Conjuração</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-bottom:8px">Efeitos sem pré-requisito, de qualquer categoria exceto Especialização, até o seu nível (' + charLevel + '):</div>'
                        + (secoes8 || '<div style="font-size:8px;color:#f87171">Nenhum efeito elegível no seu nível.</div>')
                        + painel8
                        + '</div>';
                }
            }
            // rm_e5: Aparências Enganam — picker interativo (só quando selecionado)
            if (item.id === 'rm_e5' && sel) {
                var _chosen5 = (hb.specialChoices || {})['rm_e5'] || '';
                var _cLvl = charLevel;
                var _alt = [
                    { id:'ap_partes',  nome:'Aparencia por Partes', lvl:1, icon:'🎭', desc:'Simula ate 3 caracteristicas fisicas (voz, cor, olhos, cabelo, roupas) de uma criatura ou objeto da mesma categoria de tamanho.', extra:'Interacao Sensorial Simples sobre o alvo' },
                    { id:'fn_partes',  nome:'Funções em Partes',    lvl:1, icon:'🦾', desc:'Reproduz partes fisicas extras de uma criatura por suas funções. Ex.: guelras, asas, braco-corda.', extra:'Conhecimento profundo das dimensoes e propriedades do alvo' },
                    { id:'ap_compl',   nome:'Aparencia Completa',   lvl:5, icon:'🪞', desc:'Reproduz completamente a aparencia de uma criatura ou objeto da mesma categoria de tamanho.', extra:'Interacao Sensorial Simples + Conhecimento do Alvo' },
                    { id:'fn_compl',   nome:'Funções Completas',    lvl:5, icon:'🔄', desc:'Reproduz completamente as funções de uma criatura ou objeto. Requer alteracao de categoria de tamanho. Ex.: moto ou aviao.', extra:'Conhecimento profundo com interacoes profundas/constantes ou pontuais importantes' },
                    { id:'ben10',      nome:'Ben 10',               lvl:6, icon:'🧪', desc:'A conjuracao assume os Atributos Fisicos alem das funções, no caso de seres vivos.', extra:'Funções em Partes ou Funções Completas' },
                ];
                var _altRows = '';
                for (var _i = 0; _i < _alt.length; _i++) {
                    var _a = _alt[_i];
                    var _ok = _cLvl >= _a.lvl;
                    var _act = _chosen5 === _a.id;
                    var _bc = _act ? color : (_ok ? '#1f2937' : '#111827');
                    var _tc2 = _act ? color : (_ok ? '#d1d5db' : '#374151');
                    var _bg = _act ? (color + '22') : 'transparent';
                    var _click = _ok
                        ? 'event.stopPropagation();window._hSetSpecialChoice(\'rm_e5\',\'' + _a.id + '\')'
                        : 'event.stopPropagation()';
                    _altRows += '<div onclick="' + _click + '" style="border:1.5px solid ' + _bc + ';border-radius:8px;padding:8px;margin-bottom:6px;background:' + _bg + ';cursor:' + (_ok ? 'pointer' : 'not-allowed') + ';opacity:' + (_ok ? '1' : '0.4') + ';transition:all .15s">'
                        + '<div style="display:flex;align-items:center;gap:6px;margin-bottom:' + (_act ? '6' : '0') + 'px">'
                        + '<span style="font-size:13px">' + _a.icon + '</span>'
                        + '<span style="font-size:8px;font-weight:900;color:' + _tc2 + '">' + _a.nome + '</span>'
                        + '<span style="margin-left:auto;font-size:7px;font-weight:700;color:' + (_ok ? color : '#4b5563') + ';background:' + (_ok ? color : '#374151') + '18;padding:2px 6px;border-radius:4px">Nivel ' + _a.lvl + '</span>'
                        + (_act ? '<span style="font-size:7px;font-weight:900;padding:1px 5px;border-radius:4px;background:' + color + '33;color:' + color + '">✓</span>' : '')
                        + '</div>'
                        + (_act ? '<div style="font-size:7.5px;color:#9ca3af;line-height:1.4;margin-bottom:3px">' + _a.desc + '</div>'
                               + '<div style="font-size:7px;color:#6b7280;font-style:italic">Req. extra: ' + _a.extra + '</div>' : '')
                        + '</div>';
                }
                specialHtml += '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                    + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:3px">🔮 Conjuracao com Alteracoes Fisicas</div>'
                    + '<div style="font-size:7px;color:#6b7280;margin-bottom:8px">+10% de aura por categoria de tamanho acima do usuario</div>'
                    + _altRows
                    + (!_chosen5 ? '<div style="font-size:8px;color:#f87171;margin-top:2px">Escolha uma alteracao para usar</div>' : '')
                    + '</div>';
            }
            // ── re_e17: Oráculo — picker de Previsões e Clarividência ──────────────
            if (item.id === 're_e17' && sel) {
                var _re17c = (hb.specialChoices || {})['re_e17'] || '';
                var _re17lvl = charLevel;
               var _re17opts = [
                    { id:'vidente',   nome:'Vidente (Sharingan)', lvl:0,  icon:'👁️',  desc:'Preveja por milissegundos acoes dos oponentes. +3 em todas as rolagens pela duracao do Hatsu.', extra:'Req: Hatsu com duracao nao Instantanea' },
                    { id:'profeta',   nome:'Profeta',             lvl:4,  icon:'📜',  desc:'Preveja em segredo a proxima acao de um alvo. Com sucesso, o obrigue a seguir essa linha de acao pela duracao. Deve prever 2 acoes por turno.', extra:'Req: Nivel 4' },
                    { id:'cego',      nome:'Cego de Tebas',       lvl:6,  icon:'🔮',  desc:'1x/dia o Mestre concede uma informacao relevante (aliado, alvo, missao, objeto). Minimo 1, maximo = metade do nivel do personagem.', extra:'Req: Nivel 6' },
                    { id:'joia',      nome:'Joia do Tempo',       lvl:8,  icon:'💎',  desc:'Fora de combate, ao se concentrar por 1 rodada, veja possibilidades para superar um desafio (Teste ou TR). Role com vantagem.', extra:'Req: Nivel 8' },
                    { id:'olho',      nome:'Olho de Agamoto',     lvl:10, icon:'🌀',  desc:'Abra a percepcao temporal. Pela duracao, use Reacoes contra qualquer acao (principal, movimento ou bonus) sem limite, mas sofre 1 nivel de exaustao ao usar 3+ por rodada.', extra:'Req: Nivel 10' },
                ];
                var _re17rows = '';
                for (var _ri = 0; _ri < _re17opts.length; _ri++) {
                    var _ro = _re17opts[_ri];
                    var _rok = _re17lvl >= _ro.lvl;
                    var _ract = _re17c === _ro.id;
                    _re17rows += '<div onclick="event.stopPropagation();' + (_rok ? 'window._hSetSpecialChoice(\'re_e17\',\'' + _ro.id + '\')' : '') + '"'
                        + ' style="border:1.5px solid ' + (_ract ? color : (_rok ? '#1f2937' : '#111827')) + ';border-radius:8px;padding:8px;margin-bottom:5px;background:' + (_ract ? color + '22' : 'transparent') + ';cursor:' + (_rok ? 'pointer' : 'not-allowed') + ';opacity:' + (_rok ? '1' : '0.4') + ';transition:all .15s">'
                        + '<div style="display:flex;align-items:center;gap:6px">'
                        + '<span style="font-size:13px">' + _ro.icon + '</span>'
                        + '<span style="font-size:8px;font-weight:900;color:' + (_ract ? color : (_rok ? '#d1d5db' : '#374151')) + '">' + (_ract ? '✓ ' : '') + _ro.nome + '</span>'
                        + (_ro.lvl > 0 ? '<span style="margin-left:auto;font-size:7px;font-weight:700;color:' + (_rok ? color : '#4b5563') + ';background:' + (_rok ? color : '#374151') + '18;padding:2px 6px;border-radius:4px">Nivel ' + _ro.lvl + '</span>' : '')
                        + '</div>'
                        + (_ract ? '<div style="font-size:7.5px;color:#9ca3af;margin-top:5px;line-height:1.4">' + _ro.desc + '</div><div style="font-size:7px;color:#6b7280;font-style:italic;margin-top:2px">' + _ro.extra + '</div>' : '')
                        + '</div>';
                }
                specialHtml += '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                    + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">🔮 Previsoes e Clarividencia</div>'
                    + _re17rows
                    + (!_re17c ? '<div style="font-size:8px;color:#f87171;margin-top:4px">Escolha um efeito</div>' : '')
                    + '</div>';
            }

            // ── re_e16: Controle do Tempo — picker de Fluxo Temporal ou Tempo de Vida ──
            if (item.id === 're_e16' && sel) {
                var _re16c = (hb.specialChoices || {})['re_e16'] || '';
                var _re16lvl = charLevel;
              var _re16flux = [
                    { id:'ft_raven',  nome:'Visoes da Raven',    lvl:0,  icon:'⏳', desc:'Volte ao fim do seu ultimo turno. Eventos continuam os mesmos, mas ha nova chance de superar recebendo-os e refazendo testes.', extra:'Req: Hatsu com duracao Instantanea' },
                    { id:'ft_cronos', nome:'Cronos',             lvl:4,  icon:'⏪', desc:'O beneficio de Visoes da Raven pode ser expandido a um alvo escolhido com toque ou na area do Nen Expandido.', extra:'Req: Nivel 4 + Visoes da Raven' },
                    { id:'ft_senhor', nome:'Senhor do Tempo',    lvl:6,  icon:'⏱', desc:'Rebobine um evento (Golpe/Hatsu/Efeito) que ocorreria na rodada atual e adicione ou subtraia 2d6 ao resultado.', extra:'Req: Nivel 6' },
                    { id:'ft_kairos', nome:'Kairos',             lvl:8,  icon:'🌀', desc:'Volte ao inicio do seu ultimo turno. Aliados com vantagem, inimigos com desvantagem. Usos = proficiencia por dia.', extra:'Req: Nivel 8 + 2 Restricoes Pesadas' },
                    { id:'ft_futuro', nome:'De volta pro Futuro',lvl:10, icon:'⏩', desc:'Remove um alvo do combate ou cena por 3 rodadas (combate) ou 1 minuto (cena).', extra:'Req: Nivel 10' },
                    { id:'ft_tictac', nome:'Tic Tac',            lvl:12, icon:'⌚', desc:'Pause o tempo por 1 rodada (ganha um novo turno). Nao pode interagir com pessoas, mas pode com tudo ao redor. Todos ao redor ficam Atordoados. +1 rodada por Restricao Pesada adicional.', extra:'Req: Nivel 12' },
                ];
                var _re16vida = [
                    { id:'tv_envelhece', nome:'Envelhecimento / Rejuvenescimento', lvl:0, icon:'⌚', desc:'Role 1d10. O resultado x2 e a quantidade em anos que um alvo altera seu tempo de vida pela duracao.', extra:'Req: Controle de Tempo + TR' },
                    { id:'tv_deterio',   nome:'Deteriorar',                        lvl:0, icon:'💀', desc:'Ao falhar em um TR, o alvo tem envelhecida determinada caracteristica fisica, cognitiva ou sensorial.', extra:'Req: Envelhecimento + TR' },
                ];
                var _re16rows = '';
                for (var _rfi = 0; _rfi < _re16flux.length; _rfi++) {
                    var _rf = _re16flux[_rfi];
                    var _rfok = _re16lvl >= _rf.lvl;
                    var _rfact = _re16c === _rf.id;
                    _re16rows += '<div onclick="event.stopPropagation();' + (_rfok ? 'window._hSetSpecialChoice(\'re_e16\',\'' + _rf.id + '\')' : '') + '"'
                        + ' style="border:1.5px solid ' + (_rfact ? color : (_rfok ? '#1f2937' : '#111827')) + ';border-radius:8px;padding:7px;margin-bottom:5px;background:' + (_rfact ? color + '22' : 'transparent') + ';cursor:' + (_rfok ? 'pointer' : 'not-allowed') + ';opacity:' + (_rfok ? '1' : '0.4') + ';transition:all .15s">'
                        + '<div style="display:flex;align-items:center;gap:6px">'
                        + '<span style="font-size:12px">' + _rf.icon + '</span>'
                        + '<span style="font-size:8px;font-weight:900;color:' + (_rfact ? color : (_rfok ? '#d1d5db' : '#374151')) + '">' + (_rfact ? '✓ ' : '') + _rf.nome + '</span>'
                        + (_rf.lvl > 0 ? '<span style="margin-left:auto;font-size:7px;font-weight:700;color:' + (_rfok ? color : '#4b5563') + ';background:' + (_rfok ? color : '#374151') + '18;padding:2px 6px;border-radius:4px">Nivel ' + _rf.lvl + '</span>' : '')
                        + '</div>'
                        + (_rfact ? '<div style="font-size:7.5px;color:#9ca3af;margin-top:5px;line-height:1.4">' + _rf.desc + '</div><div style="font-size:7px;color:#6b7280;font-style:italic;margin-top:2px">' + _rf.extra + '</div>' : '')
                        + '</div>';
                }
                var _re16vrows = '';
                for (var _rvi = 0; _rvi < _re16vida.length; _rvi++) {
                    var _rv = _re16vida[_rvi];
                    var _rvact = _re16c === _rv.id;
                    _re16vrows += '<div onclick="event.stopPropagation();window._hSetSpecialChoice(\'re_e16\',\'' + _rv.id + '\')"'
                        + ' style="border:1.5px solid ' + (_rvact ? color : '#1f2937') + ';border-radius:8px;padding:7px;margin-bottom:5px;background:' + (_rvact ? color + '22' : 'transparent') + ';cursor:pointer;transition:all .15s">'
                        + '<div style="display:flex;align-items:center;gap:6px">'
                        + '<span style="font-size:12px">' + _rv.icon + '</span>'
                        + '<span style="font-size:8px;font-weight:900;color:' + (_rvact ? color : '#d1d5db') + '">' + (_rvact ? '✓ ' : '') + _rv.nome + '</span>'
                        + '</div>'
                        + (_rvact ? '<div style="font-size:7.5px;color:#9ca3af;margin-top:5px;line-height:1.4">' + _rv.desc + '</div><div style="font-size:7px;color:#6b7280;font-style:italic;margin-top:2px">' + _rv.extra + '</div>' : '')
                        + '</div>';
                }
                specialHtml += '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                    + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:3px">⏱ Fluxo Temporal</div>'
                    + '<div style="font-size:7px;color:#6b7280;margin-bottom:8px">Escolha um efeito para usar neste Hatsu</div>'
                    + _re16rows
                    + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px;margin:10px 0 8px">⌚ Tempo de Vida Longo</div>'
                    + _re16vrows
                    + (!_re16c ? '<div style="font-size:8px;color:#f87171;margin-top:4px">Escolha um efeito</div>' : '')
                    + '</div>';
            }

            // ── re_e2: Combinação Perigosa — picker multi-categoria (até 3 efeitos) ──
            if (item.id === 're_e2' && sel) {
                var _re2sc = hb.specialChoices || {};
                var _re2chosen = Array.isArray(_re2sc['re_e2']) ? _re2sc['re_e2'] : [];
                var _re2lvl = charLevel;
                // Numero de vezes que re_e2 esta em ec determina o maximo de slots
                var _re2count = (hb.ec || []).filter(function(id){ return id === 're_e2'; }).length;
                var _re2max = 3 + (_re2count - 1);
                // Categoria filtrada atual
                var _re2cat = (_re2sc['re_e2_cat'] || '');
                var _re2cats = Object.keys(window.HATSU_DB.categorias || {}).filter(function(c){ return c !== 'ESPECIALIZAÇÃO'; });
                var _re2ger = window.HATSU_DB.efeitos_gerais || [];
                // Coleta efeitos da categoria selecionada
                var _re2effList = _re2cat === 'GERAL' ? _re2ger : (_re2cat && window.HATSU_DB.categorias[_re2cat] ? window.HATSU_DB.categorias[_re2cat].efeitos || [] : []);
                // Verifica categorias ja usadas
                var _re2usedCats = {};
                for (var _r2ci = 0; _r2ci < _re2chosen.length; _r2ci++) {
                    var _r2cid = _re2chosen[_r2ci];
                    if (_re2ger.find(function(e){ return e.id === _r2cid; })) { _re2usedCats['GERAL'] = true; continue; }
                    var _foundCat = '';
                    var _catKeys = Object.keys(window.HATSU_DB.categorias || {});
                    for (var _cki = 0; _cki < _catKeys.length; _cki++) {
                        var _ck = _catKeys[_cki];
                        var _catEfs = window.HATSU_DB.categorias[_ck].efeitos || [];
                        if (_catEfs.find(function(e){ return e.id === _r2cid; })) { _foundCat = _ck; break; }
                    }
                    if (_foundCat) _re2usedCats[_foundCat] = true;
                }
                var _re2catButtons = '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'re_e2_cat\',\'GERAL\')" style="padding:3px 7px;border-radius:5px;font-size:7px;font-weight:700;cursor:pointer;border:1px solid ' + (_re2cat==='GERAL'?color:'#1f2937') + ';background:' + (_re2cat==='GERAL'?color+'22':'transparent') + ';color:' + (_re2cat==='GERAL'?color:'#9ca3af') + '">GERAL</button>';
                for (var _r2bi = 0; _r2bi < _re2cats.length; _r2bi++) {
                    var _r2b = _re2cats[_r2bi];
                    var _r2bActive = _re2cat === _r2b;
                    _re2catButtons += '<button onclick="event.stopPropagation();window._hSetSpecialChoice(\'re_e2_cat\',\'' + _r2b + '\')" style="padding:3px 7px;border-radius:5px;font-size:7px;font-weight:700;cursor:pointer;border:1px solid ' + (_r2bActive?color:'#1f2937') + ';background:' + (_r2bActive?color+'22':'transparent') + ';color:' + (_r2bActive?color:'#9ca3af') + '">' + _r2b.substring(0,5) + '</button>';
                }
                // Lista de efeitos da categoria selecionada
                var _re2effRows = '';
                if (_re2cat) {
                    for (var _r2ei = 0; _r2ei < _re2effList.length; _r2ei++) {
                        var _r2e = _re2effList[_r2ei];
                        var _r2eAct = _re2chosen.indexOf(_r2e.id) > -1;
                        var _r2eLvlM = (_r2e.req || '').match(/N[ií]vel\s*(\d+)/i);
                        var _r2eLvl = _r2eLvlM ? parseInt(_r2eLvlM[1]) : 0;
                        var _r2eOk = _re2lvl >= _r2eLvl;
                        var _r2eMaxed = !_r2eAct && _re2chosen.length >= _re2max;
                        var _r2eDis = !_r2eOk || _r2eMaxed;
                        var _r2eClick = _r2eDis ? '' : 'window._hToggleRe2Effect(\'' + _r2e.id + '\')';
                        _re2effRows += '<div onclick="event.stopPropagation();' + _r2eClick + '" style="border:1px solid ' + (_r2eAct?color:(_r2eDis?'#111827':'#1f2937')) + ';border-radius:7px;padding:6px 8px;margin-bottom:4px;background:' + (_r2eAct?color+'15':'transparent') + ';cursor:' + (_r2eDis?'not-allowed':'pointer') + ';opacity:' + ((_r2eDis&&!_r2eAct)?'0.4':'1') + ';transition:all .15s">'
                            + '<div style="display:flex;align-items:center;gap:5px">'
                            + '<span style="font-size:8px;font-weight:900;color:' + (_r2eAct?color:(_r2eOk?'#d1d5db':'#374151')) + '">' + (_r2eAct ? '✓ ' : '') + _r2e.nome + '</span>'
                            + (_r2e.req ? '<span style="margin-left:auto;font-size:7px;color:' + (_r2eOk?'#6b7280':'#f87171') + ';flex-shrink:0">' + _r2e.req + '</span>' : '')
                            + '</div>'
                            + (_r2eAct || !_r2eDis ? '<div style="font-size:7px;color:#6b7280;margin-top:2px;line-height:1.3">' + (_r2e.desc || '') + '</div>' : '')
                            + '</div>';
                    }
                }
                // Efeitos ja escolhidos
                var _re2selNames = [];
                for (var _r2si = 0; _r2si < _re2chosen.length; _r2si++) {
                    var _r2sid = _re2chosen[_r2si];
                    var _r2sef = _re2ger.find(function(e){ return e.id===_r2sid; });
                    if (!_r2sef) {
                        var _catKeys2 = Object.keys(window.HATSU_DB.categorias || {});
                        for (var _ck2i = 0; _ck2i < _catKeys2.length; _ck2i++) {
                            var _ck2efs = (window.HATSU_DB.categorias[_catKeys2[_ck2i]].efeitos||[]);
                            _r2sef = _ck2efs.find(function(e){ return e.id===_r2sid; });
                            if (_r2sef) break;
                        }
                    }
                    if (_r2sef) _re2selNames.push(_r2sef.nome);
                }
                specialHtml += '<div style="margin-top:8px;background:#0a0f1a;border:1px solid ' + color + '33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">'
                    + '<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">'
                    + '<div style="font-size:8px;font-weight:900;color:' + color + ';text-transform:uppercase;letter-spacing:1px">⚗ Combinacao Perigosa</div>'
                    + '<span style="margin-left:auto;font-size:8px;font-weight:700;color:' + (_re2chosen.length>=_re2max?'#f87171':color) + '">' + _re2chosen.length + ' / ' + _re2max + '</span>'
                    + '</div>'
                    + (_re2selNames.length ? '<div style="background:#060d1a;border:1px solid ' + color + '33;border-radius:7px;padding:6px 8px;font-size:8px;color:#9ca3af;margin-bottom:8px">'
                        + _re2selNames.map(function(n){ return '<span style="color:' + color + ';font-weight:700">' + n + '</span>'; }).join(' + ')
                        + '</div>' : '')
                    + '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px">' + _re2catButtons + '</div>'
                    + (_re2cat
                        ? (_re2effList.length ? _re2effRows : '<div style="font-size:8px;color:#4b5563">Sem efeitos disponiveis</div>')
                        : '<div style="font-size:8px;color:#6b7280">Escolha uma categoria acima para ver os efeitos</div>')
                    + (!_re2cat && _re2chosen.length === 0 ? '<div style="font-size:8px;color:#f87171;margin-top:4px">Escolha ate ' + _re2max + ' efeitos de até ' + _re2max + ' categorias diferentes</div>' : '')
                    + '</div>';
            }

            const dupControlsHtml = showDupControls ? `
                <div style="display:flex;align-items:center;gap:6px;margin-top:6px" onclick="event.stopPropagation()">
                    <span style="font-size:8px;color:#fbbf24;font-weight:700">Cópias:</span>
                    <button onclick="window._hRemoveDuplicateE('${item.id}','${tipo}')"
                        style="width:22px;height:22px;border-radius:6px;background:#1f2937;border:1px solid #374151;color:#f87171;font-size:14px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1">−</button>
                    <span style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:14px;color:#fbbf24;min-width:16px;text-align:center">${dupCount}</span>
                    <button onclick="${canAddDup ? `window._hAddDuplicateE('${item.id}','${tipo}',${item.pn})` : 'void(0)'}"
                        style="width:22px;height:22px;border-radius:6px;background:${canAddDup?'#fbbf2422':'#1f293755'};border:1px solid ${canAddDup?'#fbbf2455':'#374151'};color:${canAddDup?'#fbbf24':'#4b5563'};font-size:14px;font-weight:900;cursor:${canAddDup?'pointer':'not-allowed'};display:flex;align-items:center;justify-content:center;line-height:1">+</button>
                    <span style="font-size:8px;color:#6b7280">(${dupCount} × ${item.pn} P.N = ${dupCount * item.pn} P.N${canAddDup?'':' — sem P.N ⚡'})</span>
                </div>` : '';

            // Controles de cópia para efeitos repetíveis (evoluem a cada nível, ex: Aumento de Duração).
            // Linha "Nível atual": compra/desfaz usando o P.N normal do nível corrente (1 por nível).
            // Linha "Extra ⚡": só aparece com Restrição Extrema Pura ativa — compra cópias adicionais
            // além do limite de 1-por-nível, usando o P.N da extrema. As duas linhas somam no mesmo total.
            const canAddRepetivel = showRepetivelBadge && !repetivelNesteNivel && (!item.maxUsos || totalCopies < item.maxUsos) && pnLeft >= item.pn;
            // NPCs podem desfazer a última cópia comprada mesmo que não tenha sido neste nível
            // (ficha montada livremente pelo mestre, sem seguir a progressão 1-por-nível).
            const canRemoveRepetivel = showRepetivelBadge && (_podeRepetir ? repetivelTracked > 0 : repetivelCompradoNesteNivel);
            const repetivelControlsHtml = showRepetivelBadge ? `
                <div style="margin-top:6px" onclick="event.stopPropagation()">
                    <div style="display:flex;align-items:center;gap:6px">
                        <span style="font-size:8px;color:#4ade80;font-weight:700">Nível atual:</span>
                        <button onclick="${canRemoveRepetivel ? `window._hRemoveRepetivelE('${item.id}','${tipo}')` : 'void(0)'}"
                            style="width:22px;height:22px;border-radius:6px;background:${canRemoveRepetivel?'#1f2937':'#1f293755'};border:1px solid ${canRemoveRepetivel?'#374151':'#1f2937'};color:${canRemoveRepetivel?'#f87171':'#4b5563'};font-size:14px;font-weight:900;cursor:${canRemoveRepetivel?'pointer':'not-allowed'};display:flex;align-items:center;justify-content:center;line-height:1">−</button>
                        <span style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:14px;color:#4ade80;min-width:16px;text-align:center">${repetivelTracked}</span>
                        <button onclick="${canAddRepetivel ? `window._hAddRepetivelE('${item.id}','${tipo}',${item.pn})` : 'void(0)'}"
                            style="width:22px;height:22px;border-radius:6px;background:${canAddRepetivel?'#22c55e22':'#1f293755'};border:1px solid ${canAddRepetivel?'#22c55e55':'#374151'};color:${canAddRepetivel?'#4ade80':'#4b5563'};font-size:14px;font-weight:900;cursor:${canAddRepetivel?'pointer':'not-allowed'};display:flex;align-items:center;justify-content:center;line-height:1">+</button>
                        <span style="font-size:8px;color:#6b7280">${repetivelNesteNivel ? 'já evoluído neste nível' : (canAddRepetivel ? `evoluir custa ${item.pn} P.N` : (item.maxUsos && totalCopies >= item.maxUsos ? 'máximo de usos atingido' : 'sem P.N para evoluir'))}</span>
                        ${(_podeRepetir && !char.isNPC) ? `<span title="Mestres e admins podem comprar várias cópias no mesmo nível, para montar NPC já pronto" style="font-size:7px;font-weight:900;padding:1px 6px;border-radius:8px;background:#a855f722;color:#c084fc;border:1px solid #a855f744">🔑 mestre</span>` : ''}
                    </div>
                    ${hasPureExtreme ? `<div style="display:flex;align-items:center;gap:6px;margin-top:4px">
                        <span style="font-size:8px;color:#fbbf24;font-weight:700">Extra ⚡:</span>
                        <button onclick="${dupCount > 0 ? `window._hRemoveDuplicateE('${item.id}','${tipo}')` : 'void(0)'}"
                            style="width:22px;height:22px;border-radius:6px;background:${dupCount>0?'#1f2937':'#1f293755'};border:1px solid ${dupCount>0?'#374151':'#1f2937'};color:${dupCount>0?'#f87171':'#4b5563'};font-size:14px;font-weight:900;cursor:${dupCount>0?'pointer':'not-allowed'};display:flex;align-items:center;justify-content:center;line-height:1">−</button>
                        <span style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:14px;color:#fbbf24;min-width:16px;text-align:center">${dupCount}</span>
                        <button onclick="${canAddDup ? `window._hAddDuplicateE('${item.id}','${tipo}',${item.pn})` : 'void(0)'}"
                            style="width:22px;height:22px;border-radius:6px;background:${canAddDup?'#fbbf2422':'#1f293755'};border:1px solid ${canAddDup?'#fbbf2455':'#374151'};color:${canAddDup?'#fbbf24':'#4b5563'};font-size:14px;font-weight:900;cursor:${canAddDup?'pointer':'not-allowed'};display:flex;align-items:center;justify-content:center;line-height:1">+</button>
                        <span style="font-size:8px;color:#6b7280">${canAddDup ? `${extremePNLeft} P.N extremo disp.` : 'sem P.N extremo'}</span>
                    </div>` : ''}
                    <div style="font-size:8px;color:#6b7280;margin-top:4px">Total: ${totalCopies}${item.maxUsos ? `/${item.maxUsos}` : ''}</div>
                </div>` : '';

            // Main card onclick: normal toggle unless showing dup/repetível controls (então o clique no card não faz nada)
            const mainClick = blocked
                ? clickAction
                : (showDupControls || showRepetivelBadge)
                    ? 'void(0)'
                    : clickAction;

            return `<div onclick="${mainClick}"
                style="padding:8px 10px;border-radius:10px;border:2px solid ${sel ? color : blocked ? (levelCapBlocked ? '#3b82f633' : '#ef444433') : '#1f2937'};background:${sel ? color+'18' : blocked ? '#0f1117' : '#0f1117'};cursor:${blocked ? 'pointer' : (showDupControls || showRepetivelBadge) ? 'default' : afford ? 'pointer' : 'not-allowed'};opacity:${blocked ? '0.45' : afford ? '1' : '0.3'};margin-bottom:8px;transition:all .15s">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px">
                    <span style="font-size:9px;font-weight:900;text-transform:uppercase;color:${sel ? color : blocked ? '#6b7280' : '#d1d5db'}">${item.nome}</span>
                    <span style="font-size:7px;font-weight:900;padding:1px 5px;border-radius:4px;background:${costColor}22;color:${costColor}">${item.pn} P.N</span>
                    ${sel ? `<span style="font-size:7px;font-weight:900;padding:1px 5px;border-radius:4px;background:${color}33;color:${color}">✓</span>` : ''}
                    ${lockBadge}
                </div>
                <div style="font-size:8px;color:#6b7280;line-height:1.4">${item.desc}${window.notaIcone ? window.notaIcone(item) : ''}</div>
                <div style="font-size:7px;color:${blocked ? (levelCapBlocked ? '#60a5fa77' : '#ef444499') : '#374151'};font-style:italic;margin-top:3px">Req: ${item.req}${blocked && !levelCapBlocked ? ` — <span style="color:#f87171;font-weight:700">${blockReason}</span>` : ''}</div>
                ${dupControlsHtml}
                ${repetivelControlsHtml}
                ${specialHtml}
            </div>`;
        }).join('');
    }

    // ── conteúdo por etapa ──
    let content = '', canNext = false;

    // ETAPA 0 — CONCEITO
    // ── Barra de abas das etapas de efeitos ──────────────────────────────────────
    // As três etapas de efeitos (Maldição, Gerais, Categoria) aparecem como abas para o
    // jogador poder ir e voltar sem passar pelo Próximo. Cada aba continua sendo uma
    // etapa própria por baixo — as abas só trocam hb.step.
    function buildAbasEfeitosHtml(atual) {
        const _tg = hb.tag || 'P';
        const _rot = { M: 'MALDIÇÃO', E: 'EXORCISMO', B: 'BESTA' };
        const _corTag = { M: '#a855f7', E: '#38bdf8', B: '#fb923c' };
        const abas = [];
        if (_tg !== 'P') abas.push({ step: 3, label: _rot[_tg], cor: _corTag[_tg], n: (hb.em || []).length });
        abas.push({ step: 4, label: 'GERAIS',   cor: '#9ca3af', n: (hb.eg || []).length });
        abas.push({ step: 5, label: 'CATEGORIA', cor: tc,      n: (hb.ec || []).length });
        return '<div style="display:flex;gap:4px;background:#0f1117;border-radius:10px;padding:3px;margin-bottom:12px">'
            + abas.map(function (a) {
                const sel = atual === a.step;
                return '<button onclick="window._hIrParaEtapa(' + a.step + ')"'
                    + ' style="flex:1;padding:9px 4px;border-radius:8px;border:none;cursor:pointer;font-family:\'Orbitron\',sans-serif;font-weight:900;font-size:8px;text-transform:uppercase;letter-spacing:1px;'
                    + 'background:' + (sel ? a.cor : 'transparent') + ';color:' + (sel ? '#000' : '#6b7280') + '">'
                    + a.label + (a.n > 0 ? ' <span style="font-size:8px;background:' + (sel ? '#00000033' : '#ffffff22') + ';padding:1px 5px;border-radius:10px">' + a.n + '</span>' : '')
                    + '</button>';
            }).join('')
            + '</div>';
    }

    if (hb.step === 0) {
        canNext = hb.nome.trim().length > 0;
        content = `
        <div style="padding:16px;background:${tc}0f;border:2px solid ${tc}44;border-radius:14px;text-align:center;margin-bottom:20px">
            <div style="font-size:24px;margin-bottom:4px">✦</div>
            <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:14px;color:#fff;text-transform:uppercase;letter-spacing:3px">Conceito do Hatsu</div>
            <div style="font-size:9px;color:#6b7280;margin-top:4px;text-transform:uppercase;letter-spacing:2px">Defina a identidade do seu poder</div>
        </div>
        <div style="margin-bottom:16px">
            <label style="display:block;font-size:9px;font-weight:900;color:#6b7280;text-transform:uppercase;letter-spacing:2px;margin-bottom:6px">Nome do Hatsu *</label>
            <input type="text" id="hatsu-nome-input" value="${hb.nome.replace(/"/g,'&quot;')}" placeholder="Ex: Corrente do Aprisionamento..."
                style="width:100%;background:#0f1117;border:2px solid ${hb.nome?tc:'#1f2937'};border-radius:10px;padding:12px;color:#fff;font-family:'Orbitron',sans-serif;font-weight:700;font-size:12px;text-transform:uppercase;outline:none;box-sizing:border-box;letter-spacing:1px"
                oninput="window._hUpdateNome(this.value,'${tc}',this)">
        </div>
        <div style="margin-bottom:16px">
            <label style="display:block;font-size:9px;font-weight:900;color:#6b7280;text-transform:uppercase;letter-spacing:2px;margin-bottom:6px">Descrição narrativa <span style="color:#374151;font-weight:400;text-transform:none">(opcional)</span></label>
            <textarea rows="3" placeholder="Como se manifesta? Qual a origem deste poder..."
                style="width:100%;background:#0f1117;border:2px solid #1f2937;border-radius:10px;padding:12px;color:#9ca3af;font-size:11px;resize:none;outline:none;box-sizing:border-box;line-height:1.5"
                oninput="state.hatsuBuilder.descricao=this.value">${hb.descricao}</textarea>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
            <div style="background:#0f1117;border:1px solid #1f2937;border-radius:10px;padding:10px;text-align:center">
                <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700;margin-bottom:4px">Categoria</div>
                <div style="font-size:10px;font-weight:900;color:${tc}">${cls}</div>
            </div>
            <div style="background:#0f1117;border:1px solid #1f2937;border-radius:10px;padding:10px;text-align:center">
                <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700;margin-bottom:4px">Nível</div>
                <div style="font-size:10px;font-weight:900;color:#fff">${char.level}</div>
            </div>
            <div style="background:#0f1117;border:1px solid #1f2937;border-radius:10px;padding:10px;text-align:center">
                <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700;margin-bottom:4px">P.N Disponíveis</div>
                <div style="font-size:10px;font-weight:900;color:${pnLeft<=0?'#f87171':'#fff'}">${pnLeft}<span style="font-size:8px;color:#374151"> / ${pnMax}</span></div>
                <div style="display:flex;gap:4px;margin-top:3px;flex-wrap:wrap">
                    <span style="font-size:7px;font-weight:700;padding:1px 5px;border-radius:4px;background:#6b728018;color:#9ca3af">Base: ${pnBaseLeft}</span>
                    ${pnFromPureNonExtreme>0?`<span style="font-size:7px;font-weight:700;padding:1px 5px;border-radius:4px;background:#fbbf2418;color:#fbbf24">Puras: ${pnPureNonExtremeLeft}</span>`:''}
                    ${pnFromExtreme>0?`<span style="font-size:7px;font-weight:700;padding:1px 5px;border-radius:4px;background:#f9731618;color:#fb923c">Extr.: ${pnExtremeLeft}</span>`:''}
                </div>
                ${pnSpentOthers>0?`<div style="font-size:7px;color:#f87171;margin-top:1px">−${pnSpentOthers} em outros Hatsus</div>`:''}
            </div>
        </div>`;
    }

    // ETAPA 1 — TIPO
    else if (hb.step === 1) {
        canNext = hb.tipoA !== '' && hb.tipoB !== '';
        const tiposA = [
            { id:'hostil',   icon:'⚔️', label:'HOSTIL',   sub:'Dano direto e condições negativas', tip:'Começa com 2d6+Atributo. Focado em ofensa.' },
            { id:'suporte',  icon:'🛡️', label:'SUPORTE',  sub:'Cura, buffs, sem dano direto',      tip:'Sem 2d6 inicial. Curas: 2d6+CON do alvo.' },
            { id:'versatil', icon:'🌀', label:'VERSÁTIL',  sub:'Mescla hostil e suporte',           tip:'Pode causar dano E suportar.' },
        ];
        const tiposB = [
            { id:'instantaneo',   icon:'⚡', label:'INSTANTÂNEO',   sub:'Ativa e termina no mesmo turno', tip:'Investe em dano, alcance ou área.' },
            { id:'longa_duracao', icon:'⏳', label:'LONGA DURAÇÃO',  sub:'Persiste por múltiplas rodadas', tip:'Investe em duração, alcance ou CD.' },
        ];

        // ── Tags P/M/E/B ────────────────────────────────────────────────────────────
        // Não são um terceiro grupo de botões grandes: são etiquetas compactas aplicadas
        // sobre os tipos que já existem. P é o padrão. M, E e B limitam o personagem a
        // 2 Hatsus NO TOTAL (Manual: "a escolha de um Hatsu de Exorcismo, Besta de NEN
        // Especial ou Maldição de NEN limita o usuário a no máximo 2 Hatsus").
        const _tags = (window.HATSU_TAGS || []);
        const _tagAtual = hb.tag || 'P';
        const _tagCores = { P: '#9ca3af', M: '#a855f7', E: '#38bdf8', B: '#fb923c' };
        const _tagsHtml = '<div style="display:flex;gap:6px">'
            + _tags.map(function (tg) {
                const sel = _tagAtual === tg.id;
                const cor = _tagCores[tg.id] || tc;
                return '<button onclick="window._hSetTag(\'' + tg.id + '\')" title="' + tg.nome + '"'
                    + ' style="flex:1;padding:10px 4px;border-radius:10px;border:2px solid ' + (sel ? cor : '#1f2937')
                    + ';background:' + (sel ? cor + '22' : '#0f1117') + ';cursor:pointer;transition:all .15s">'
                    + '<div style="font-family:\'Orbitron\',sans-serif;font-weight:900;font-size:15px;color:' + (sel ? cor : '#6b7280') + '">' + tg.id + '</div>'
                    + '<div style="font-size:7px;color:' + (sel ? cor : '#4b5563') + ';margin-top:2px;line-height:1.2">' + tg.nome.replace('Hatsu de ', '').replace('Hatsu ', '') + '</div>'
                    + '</button>';
            }).join('')
            + '</div>'
            + '<div style="font-size:8px;color:#6b7280;margin-top:5px;text-align:center">Toque em uma tag para ver o significado</div>'
            + (_tagAtual !== 'P'
                // O aviso pisca na cor do TEMA (que segue a categoria de Nen), não numa cor fixa.
                ? '<div class="aviso-tag-piscando" style="margin-top:8px;background:' + tc + '18;border:1px solid ' + tc + '55;border-radius:10px;padding:9px 11px;font-size:9px;color:' + tc + ';font-weight:700;line-height:1.5">⚠ ' + (window.HATSU_TAG_AVISO || '') + '</div>'
                : '');
        content = `
        <div style="text-align:center;margin-bottom:14px">
            <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:13px;color:#fff;text-transform:uppercase;letter-spacing:2px">Tipo de Hatsu</div>
            <div style="font-size:9px;color:#6b7280;margin-top:4px;text-transform:uppercase;letter-spacing:1px">Escolha um de cada grupo</div>
        </div>

        <div style="font-size:8px;font-weight:900;color:#4b5563;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px">🎯 Grupo 1 — Foco</div>
        ${tiposA.map(t => {
            const sel = hb.tipoA === t.id;
            return `<div onclick="state.hatsuBuilder.tipoA='${t.id}';render()"
                style="padding:11px;border-radius:12px;border:2px solid ${sel?tc:'#1f2937'};background:${sel?tc+'18':'#0f1117'};cursor:pointer;margin-bottom:8px;transition:all .15s">
                <div style="display:flex;align-items:center;gap:10px">
                    <span style="font-size:18px;flex-shrink:0">${t.icon}</span>
                    <div style="flex:1">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                            <span style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:10px;text-transform:uppercase;color:${sel?tc:'#d1d5db'}">${t.label}</span>
                            ${sel?`<span style="font-size:7px;font-weight:900;padding:2px 6px;border-radius:20px;background:${tc}33;color:${tc}">✓</span>`:''}
                        </div>
                        <div style="font-size:9px;color:#6b7280;margin-top:2px">${t.sub}</div>
                    </div>
                </div>
                ${sel?`<div style="font-size:9px;color:${tc}cc;margin-top:6px;padding-left:28px;line-height:1.5">${t.tip}</div>`:''}
            </div>`;
        }).join('')}

        <div style="font-size:8px;font-weight:900;color:#4b5563;text-transform:uppercase;letter-spacing:2px;margin:12px 0 8px">⏱ Grupo 2 — Duração</div>
        ${tiposB.map(t => {
            const sel = hb.tipoB === t.id;
            return `<div onclick="state.hatsuBuilder.tipoB='${t.id}';render()"
                style="padding:11px;border-radius:12px;border:2px solid ${sel?tc:'#1f2937'};background:${sel?tc+'18':'#0f1117'};cursor:pointer;margin-bottom:8px;transition:all .15s">
                <div style="display:flex;align-items:center;gap:10px">
                    <span style="font-size:18px;flex-shrink:0">${t.icon}</span>
                    <div style="flex:1">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                            <span style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:10px;text-transform:uppercase;color:${sel?tc:'#d1d5db'}">${t.label}</span>
                            ${sel?`<span style="font-size:7px;font-weight:900;padding:2px 6px;border-radius:20px;background:${tc}33;color:${tc}">✓</span>`:''}
                        </div>
                        <div style="font-size:9px;color:#6b7280;margin-top:2px">${t.sub}</div>
                    </div>
                </div>
                ${sel?`<div style="font-size:9px;color:${tc}cc;margin-top:6px;padding-left:28px;line-height:1.5">${t.tip}</div>`:''}
            </div>`;
        }).join('')}

        <div style="font-size:8px;font-weight:900;color:#4b5563;text-transform:uppercase;letter-spacing:2px;margin:12px 0 8px">🏷 Tag do Hatsu</div>
        ${_tagsHtml}

        ${hb.tipoA && hb.tipoB ? `<div style="background:${tc}18;border:2px solid ${tc};border-radius:12px;padding:10px;margin-top:4px;text-align:center">
            <div style="font-size:9px;font-weight:900;color:${tc};text-transform:uppercase;letter-spacing:1px">✓ Combinação: ${hb.tipoA.toUpperCase()} + ${hb.tipoB.toUpperCase()}</div>
        </div>` : `<div style="text-align:center;font-size:9px;color:#4b5563;margin-top:8px">Selecione um item de cada grupo para continuar</div>`}
        `;
    }

    // ETAPA 2 — RESTRIÇÕES (Gerais + Categoria em tabs)
    else if (hb.step === 2) {
        canNext = true;
        if (!hb.restrTab) hb.restrTab = 'gerais';
        var isGerais = hb.restrTab === 'gerais';
        var db = window.HATSU_DB.restricoes_gerais;
        var grupos = [
            { key:'leves',    label:'LEVES',    peso:'leve',    cor:'#4ade80', cb:'#22c55e33' },
            { key:'moderadas',label:'MODERADAS',peso:'moderada',cor:'#fbbf24', cb:'#eab30833' },
            { key:'pesadas',  label:'PESADAS',  peso:'pesada',  cor:'#f87171', cb:'#ef444433' },
            { key:'variaveis',label:'VARIÁVEIS',peso:'variavel',cor:'#c084fc', cb:'#a855f733' },
            { key:'extremas', label:'EXTREMAS', peso:'extrema', cor:'#fb923c', cb:'#f9731633' },
        ];
        var catItems = catDB.restricoes || [];
        var totalRG = hb.rg.length;
        var totalRC = hb.rc.length;

        // rev. Manual 2.0 — indicador de Grau de Potência usado por característica (limite por nível)
        var grauPanelHtml = buildGrauPanelHtml();

        // Tabs
        var tabGeraisStyle = isGerais
            ? 'background:#1f2937;color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.4)'
            : 'background:transparent;color:#4b5563';
        var tabCatStyle = !isGerais
            ? 'background:' + tc + '33;color:' + tc + ';box-shadow:0 2px 8px rgba(0,0,0,.4);border:1px solid ' + tc + '55'
            : 'background:transparent;color:#4b5563;border:1px solid transparent';

        var tabGeraisLabel = 'GERAIS' + (totalRG > 0 ? ' <span style="font-size:8px;background:#ffffff22;padding:1px 5px;border-radius:10px">' + totalRG + '</span>' : '');
        var tabCatLabel = cls + (totalRC > 0 ? ' <span style="font-size:8px;background:' + tc + '33;padding:1px 5px;border-radius:10px">' + totalRC + '</span>' : '');

        var tabsHtml = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px;background:#0a0f1a;border-radius:12px;padding:4px">'
            + '<button onclick="state.hatsuBuilder.restrTab=\'gerais\';renderHatsuInPlace()" style="padding:10px;border-radius:9px;font-family:\'Orbitron\',sans-serif;font-weight:900;font-size:10px;text-transform:uppercase;letter-spacing:1px;border:none;cursor:pointer;transition:all .15s;' + tabGeraisStyle + '">' + tabGeraisLabel + '</button>'
            + '<button onclick="state.hatsuBuilder.restrTab=\'categoria\';renderHatsuInPlace()" style="padding:10px;border-radius:9px;font-family:\'Orbitron\',sans-serif;font-weight:900;font-size:10px;text-transform:uppercase;letter-spacing:1px;border:none;cursor:pointer;transition:all .15s;' + tabCatStyle + '">' + tabCatLabel + '</button>'
            + '</div>';

        // Search bar for restrictions
        var ft2 = hb.filterText || '';
        var searchBarHtml = '<div style="display:flex;gap:6px;margin-bottom:10px">'
            + '<div style="position:relative;flex:1">'
            + '<span style="position:absolute;left:10px;top:50%;transform:translateY(-50%);font-size:12px;color:#4b5563">🔍</span>'
            + '<input id="hb-filter-input" type="text" value="' + ft2.replace(/"/g,'&quot;') + '" placeholder="Buscar restrição..."'
            + ' onkeydown="if(event.key===\'Enter\'){window._hSetFilterText(this.value);}"'
            + ' oninput="this.style.borderColor=this.value?\'' + tc + '\':\'#1f2937\'"'
            + ' style="width:100%;box-sizing:border-box;background:#0a0f1a;border:1.5px solid ' + (ft2 ? tc : '#1f2937') + ';border-radius:9px;padding:8px 10px 8px 30px;color:#fff;font-size:11px;outline:none;transition:border-color .15s">'
            + '</div>'
            + '<button onclick="window._hSetFilterText(document.getElementById(\'hb-filter-input\').value)"'
            + ' style="padding:8px 14px;border-radius:9px;background:' + tc + ';color:#000;border:none;font-size:11px;font-weight:900;cursor:pointer;flex-shrink:0;font-family:\'Orbitron\',sans-serif">🔍</button>'
            + (ft2 ? '<button onclick="window._hSetFilterText(\'\');document.getElementById(\'hb-filter-input\').value=\'\';"'
                + ' style="padding:8px 12px;border-radius:9px;background:#1f2937;color:#9ca3af;border:none;font-size:11px;font-weight:900;cursor:pointer;flex-shrink:0">✕</button>' : '')
            + '</div>';

        var bodyHtml = '';
        if (isGerais) {
            bodyHtml += '<div style="background:#0f1117;border:1px solid #1f2937;border-radius:10px;padding:9px;margin-bottom:10px;font-size:9px;color:#6b7280;line-height:1.5">'
                + '💡 <span style="color:#fb923c;font-weight:700">Extremas</span> = acesso +2 níveis. <span style="color:#9ca3af;font-weight:700">Puras</span> = benefício vira P.N.'
                + '<span style="float:right;color:#fff;font-weight:900">' + totalRG + ' selecionadas</span></div>';

            bodyHtml += grupos.map(function(g) {
                var rawItems = (db[g.key]||[]).map(function(i){ return Object.assign({}, i, {peso:g.peso}); });
                // Apply text filter
                var items = ft2 ? rawItems.filter(function(i){ return i.nome.toLowerCase().includes(ft2.toLowerCase()) || (i.desc||'').toLowerCase().includes(ft2.toLowerCase()); }) : rawItems;
                var cnt = rawItems.filter(function(i){ return hb.rg.includes(i.id); }).length;
                if (ft2 && items.length === 0) return ''; // hide empty groups when filtering
                var isOpen = ft2 ? true : ((hb.openAccordions||[]).includes(g.key) || cnt > 0);
                var cntBadge = cnt ? '<span style="font-size:9px;font-weight:900;padding:2px 8px;border-radius:20px;background:' + g.cb + ';color:' + g.cor + '">' + cnt + ' sel.</span>' : '';
                var arrow = isOpen ? '▼' : '▸';
                var innerContent = isOpen ? '<div style="padding:8px">' + renderR(items, hb.rg, 'rg') + '</div>' : '';
                return '<div style="margin-bottom:6px;border-radius:10px;border:1px solid ' + (cnt > 0 ? g.cor + '55' : '#1f2937') + ';overflow:hidden">'
                    + '<div onclick="window._hToggleAccordion(\'' + g.key + '\')" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;cursor:pointer;background:' + g.cb + '44;user-select:none">'
                    + '<span style="font-size:10px;font-weight:900;text-transform:uppercase;letter-spacing:2px;color:' + g.cor + '">' + g.label + '</span>'
                    + '<div style="display:flex;align-items:center;gap:6px">' + cntBadge + '<span style="font-size:10px;color:' + g.cor + ';display:inline-block">' + arrow + '</span></div>'
                    + '</div>' + innerContent + '</div>';
            }).join('');
        } else {
            // CATEGORIA TAB
            bodyHtml += '<div style="background:#0f1117;border:1px solid ' + tc + '22;border-radius:10px;padding:9px;margin-bottom:10px;font-size:9px;color:#6b7280;line-height:1.5">'
                + '<span style="color:' + tc + ';font-weight:700">Attr. Principal:</span> ' + (catDB.attr_princ || '—')
                + ' &nbsp;•&nbsp; <span style="color:#6b7280">Graus:</span> ' + (catDB.graus || '—')
                + '<span style="float:right;color:' + tc + ';font-weight:900">' + totalRC + ' selecionadas</span></div>';

            var filteredCatItems = ft2 ? catItems.filter(function(i){ return i.nome.toLowerCase().includes(ft2.toLowerCase()) || (i.desc||'').toLowerCase().includes(ft2.toLowerCase()); }) : catItems;

            if (catItems.length === 0) {
                bodyHtml += '<div style="text-align:center;color:#374151;font-style:italic;padding:30px 0">Nenhuma restrição específica para ' + cls + '.</div>';
            } else if (filteredCatItems.length === 0) {
                bodyHtml += '<div style="text-align:center;color:#374151;font-style:italic;padding:20px">Nenhuma restrição encontrada.</div>';
            } else {
                bodyHtml += renderR(filteredCatItems, hb.rc, 'rc');
            }
        }

        content = '<div style="text-align:center;margin-bottom:10px">'
            + '<div style="font-family:\'Orbitron\',sans-serif;font-weight:900;font-size:13px;color:#fff;text-transform:uppercase;letter-spacing:2px">Restrições</div>'
            + '</div>' + grauPanelHtml + tabsHtml + searchBarHtml + bodyHtml;
    }

    // ── ETAPA 3 — EFEITOS DE MALDIÇÃO ───────────────────────────────────────────
    // Só existe com a tag M. Cada efeito custa 1 P.N, mas é liberado por LIMIAR: o total
    // de P.N já investido EM EFEITOS neste Hatsu. P.N devolvido por restrição não conta.
    else if (hb.step === 3 && (hb.tag || 'P') === 'M') {
        canNext = true;
        const _mdb = (window.MALDICAO_DB || { efeitos: [], temporizadores: [] });
        if (!Array.isArray(hb.em)) hb.em = [];
        // P.N investido em efeitos = soma do custo dos efeitos escolhidos (gerais + categoria
        // + maldição). Não entra nada que venha de restrição, por definição da regra.
        const _investido = window.calcPNInvestidoEmEfeitos ? window.calcPNInvestidoEmEfeitos(hb) : 0;

        const _listaMal = _mdb.efeitos.map(function (ef) {
            const sel = hb.em.indexOf(ef.id) >= 0;
            const liberado = _investido >= ef.limiar;
            const cor = sel ? '#a855f7' : (liberado ? '#d1d5db' : '#4b5563');
            const clique = liberado
                ? 'window._hToggleMaldicao(\'' + ef.id + '\')'
                : "alert('🔒 Bloqueado\\n\\nEste efeito exige " + ef.limiar + " P.N já investidos em efeitos deste Hatsu. Você tem " + _investido + ".\\n\\nP.N devolvido por restrições não conta para o limiar.')";
            return '<div onclick="' + clique + '" style="background:#0d1117;border:1px solid ' + (sel ? '#a855f788' : '#1f2937')
                + ';border-radius:12px;padding:11px 12px;margin-bottom:7px;cursor:pointer;opacity:' + (liberado ? '1' : '.55') + '">'
                + '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">'
                + '<div style="font-size:10px;color:' + cor + ';line-height:1.45;flex:1">' + (sel ? '✓ ' : '') + ef.desc + '</div>'
                + '<div style="flex-shrink:0;text-align:right">'
                + '<div style="font-size:8px;font-weight:900;padding:2px 7px;border-radius:6px;background:' + (liberado ? '#a855f722' : '#1f2937') + ';color:' + (liberado ? '#c084fc' : '#4b5563') + ';white-space:nowrap">' + ef.limiar + ' P.N inv.' + (liberado ? '' : ' 🔒') + '</div>'
                + '<div style="font-size:7px;color:#6b7280;margin-top:3px">custa 1 P.N</div>'
                + '</div></div></div>';
        }).join('');

        // ── Interruptor: Maldição Positiva ──────────────────────────────────────
        // A positiva abençoa em vez de punir e ganha dois requisitos extras: teto de
        // +3 Graus de Potência e bloqueio por desmaio ou selamento.
        const _ehPositiva = !!hb.maldicaoPositiva;
        const _positivaHtml = '<div style="background:#0f1117;border:1px solid ' + (_ehPositiva ? '#4ade8055' : '#1f2937') + ';border-radius:12px;padding:12px;margin-top:16px">'
            + '<div style="display:flex;align-items:center;gap:10px">'
            + '<div onclick="window._hToggleMaldicaoPositiva()" style="width:40px;height:22px;border-radius:11px;background:' + (_ehPositiva ? '#4ade80' : '#374151') + ';position:relative;flex-shrink:0;cursor:pointer;transition:all .15s">'
            + '<div style="position:absolute;top:3px;left:' + (_ehPositiva ? '21px' : '3px') + ';width:16px;height:16px;border-radius:50%;background:#0d1117;transition:all .15s"></div></div>'
            + '<div onclick="window._hToggleMaldicaoPositiva()" style="cursor:pointer"><div style="font-size:10px;font-weight:900;color:' + (_ehPositiva ? '#4ade80' : '#9ca3af') + ';text-transform:uppercase;letter-spacing:1px">Maldição Positiva</div>'
            + '<div style="font-size:8px;color:#6b7280;margin-top:2px">Abençoa em vez de punir — dois requisitos a mais</div></div>'
            + '<button onclick="event.stopPropagation();window._hExplicarPositiva()" title="O que é uma Maldição Positiva?" style="margin-left:auto;flex-shrink:0;width:24px;height:24px;border-radius:50%;background:transparent;border:1px solid #374151;color:#9ca3af;font-size:12px;font-weight:900;cursor:pointer;padding:0">?</button>'
            + '</div></div>';

        // ── Painel dos requisitos (6, ou 8 quando positiva) ─────────────────────
        const _req = window.calcRequisitosMaldicao(hb);
        const _reqHtml = _req.itens.map(function (r) {
            const cor = r.ok ? '#4ade80' : '#f87171';
            const nomeEsc = r.escolhido
                ? (r.candidatos.find(function (c) { return c.id === r.escolhido; }) || {}).nome
                : '';
            const podeClicar = !r.auto && r.candidatos.length > 0;
            return '<div style="background:#0d1117;border:1px solid ' + (r.ok ? '#4ade8044' : '#1f2937') + ';border-radius:11px;padding:10px 12px;margin-bottom:6px">'
                + '<div style="display:flex;align-items:flex-start;gap:8px">'
                + '<span style="font-size:12px;flex-shrink:0;color:' + cor + '">' + (r.ok ? '✓' : '○') + '</span>'
                + '<div style="flex:1">'
                + '<div style="font-size:9px;font-weight:700;color:' + (r.ok ? '#d1d5db' : '#9ca3af') + ';line-height:1.45">' + r.n + '. ' + r.texto + '</div>'
                + (r.detalhe ? '<div style="font-size:8px;color:#6b7280;margin-top:3px">' + r.detalhe + '</div>' : '')
                + (nomeEsc ? '<div style="font-size:8px;color:#c084fc;font-weight:700;margin-top:3px">Cumprido por: ' + nomeEsc + '</div>' : '')
                + (r.aceite
                    ? '<button onclick="window._hSetReqMaldicao(' + r.n + ', ' + (r.ok ? 'null' : 'true') + ')" style="margin-top:6px;padding:5px 10px;border-radius:7px;background:' + (r.ok ? '#4ade8022' : '#a855f722') + ';border:1px solid ' + (r.ok ? '#4ade8055' : '#a855f755') + ';color:' + (r.ok ? '#4ade80' : '#c084fc') + ';font-size:8px;font-weight:900;text-transform:uppercase;cursor:pointer">' + (r.ok ? '✓ Ciente' : 'Estou ciente') + '</button>'
                    : (podeClicar
                        ? '<button onclick="window._hAbrirEscolhaReq(' + r.n + ')" style="margin-top:6px;padding:5px 10px;border-radius:7px;background:#a855f722;border:1px solid #a855f755;color:#c084fc;font-size:8px;font-weight:900;text-transform:uppercase;cursor:pointer">'
                            + (nomeEsc ? 'Trocar' : 'Escolher') + (r.candidatos.length > 1 ? ' (' + r.candidatos.length + ' elegíveis)' : '') + '</button>'
                        : ''))
                + '</div></div></div>';
        }).join('');

        const _temporizadorAtual = hb.temporizador || '';
        const _listaTemp = _mdb.temporizadores.map(function (tp) {
            const sel = _temporizadorAtual === tp.id;
            return '<div onclick="window._hSetTemporizador(\'' + tp.id + '\')" style="background:#0d1117;border:1px solid ' + (sel ? '#a855f788' : '#1f2937')
                + ';border-radius:10px;padding:9px 11px;margin-bottom:6px;cursor:pointer">'
                + '<div style="font-size:10px;font-weight:700;color:' + (sel ? '#c084fc' : '#d1d5db') + '">' + (sel ? '✓ ' : '') + tp.nome + '</div>'
                + '<div style="font-size:8px;color:#6b7280;margin-top:2px">Mínimo: ' + tp.min + ' &nbsp;·&nbsp; Máximo: ' + tp.max + '</div>'
                + '</div>';
        }).join('');

        content = `
        <div style="text-align:center;margin-bottom:10px">
            <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:13px;color:#c084fc;text-transform:uppercase;letter-spacing:2px">Efeitos de Maldição</div>
            <div style="font-size:9px;color:#6b7280;margin-top:3px">Liberados por P.N já investido em efeitos deste Hatsu</div>
        </div>
        ${buildAbasEfeitosHtml(3)}
        <div style="background:#0f1117;border:1px solid #1f2937;border-radius:12px;padding:12px;margin-bottom:12px;text-align:center">
            <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700;margin-bottom:4px">P.N investido em efeitos</div>
            <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:24px;color:#c084fc">${_investido}</div>
            <div style="font-size:8px;color:#6b7280;margin-top:3px">Restrições não contam para o limiar</div>
        </div>
        ${_listaMal}
        <div style="font-size:8px;font-weight:900;color:#4b5563;text-transform:uppercase;letter-spacing:2px;margin:16px 0 8px">⏳ Temporizador (obrigatório)</div>
        ${_listaTemp}
        ${_positivaHtml}
        <div style="font-size:8px;font-weight:900;color:#4b5563;text-transform:uppercase;letter-spacing:2px;margin:16px 0 8px">📋 Requisitos da Maldição (${_req.cumpridos}/${_req.total})</div>
        ${_reqHtml}
        `;
    }

    // ── ETAPA 3 (tag E) — EXORCISMO ─────────────────────────────────────────────
    // Os efeitos de exorcista são liberados por NÍVEL do personagem. A tabela de
    // resultados do ritual fica como referência de mesa: o app não rola o ritual,
    // porque ele acontece na narrativa e depende da CD que o mestre define.
    else if (hb.step === 3 && (hb.tag || 'P') === 'E') {
        canNext = true;
        const _edb = (window.EXORCISMO_DB || { efeitos: [], resultados: [] });
        if (!Array.isArray(hb.ex)) hb.ex = [];
        const _nivel = parseInt(char.level) || 0;

        const _listaExo = _edb.efeitos.map(function (ef) {
            const nv = parseInt(String(ef.req).replace(/\D/g, '')) || 1;
            const liberado = _nivel >= nv;
            const sel = hb.ex.indexOf(ef.id) >= 0;
            const cor = sel ? '#38bdf8' : (liberado ? '#d1d5db' : '#4b5563');
            const clique = liberado
                ? 'window._hToggleExorcismo(\'' + ef.id + '\')'
                : "alert('🔒 Bloqueado\\n\\nEste efeito exige nível " + nv + ". Você está no nível " + _nivel + ".')";
            return '<div onclick="' + clique + '" style="background:#0d1117;border:1px solid ' + (sel ? '#38bdf888' : '#1f2937')
                + ';border-radius:12px;padding:11px 12px;margin-bottom:7px;cursor:pointer;opacity:' + (liberado ? '1' : '.55') + '">'
                + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:3px">'
                + '<div style="font-size:10px;font-weight:900;color:' + cor + '">' + (sel ? '✓ ' : '') + ef.nome + '</div>'
                + '<div style="font-size:8px;font-weight:900;padding:2px 7px;border-radius:6px;background:' + (liberado ? '#38bdf822' : '#1f2937') + ';color:' + (liberado ? '#7dd3fc' : '#4b5563') + ';white-space:nowrap">' + ef.req + (liberado ? '' : ' 🔒') + '</div>'
                + '</div>'
                + '<div style="font-size:9px;color:#6b7280;line-height:1.45">' + ef.desc + '</div></div>';
        }).join('');

        const _listaRes = _edb.resultados.map(function (r) {
            return '<div style="background:#0d1117;border:1px solid #1f2937;border-radius:10px;padding:9px 11px;margin-bottom:6px">'
                + '<div style="font-size:9px;font-weight:900;color:#7dd3fc">' + r.comparacao + '</div>'
                + '<div style="font-size:9px;color:#d1d5db;margin-top:2px;line-height:1.4">' + r.resultado + '</div>'
                + '<div style="font-size:8px;color:#6b7280;margin-top:2px;line-height:1.4">' + r.consequencia + '</div></div>';
        }).join('');

        content = `
        <div style="text-align:center;margin-bottom:10px">
            <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:13px;color:#7dd3fc;text-transform:uppercase;letter-spacing:2px">Exorcismo de Nen</div>
            <div style="font-size:9px;color:#6b7280;margin-top:3px">Efeitos liberados pelo seu nível (${_nivel})</div>
        </div>
        ${buildAbasEfeitosHtml(3)}
        ${_listaExo}
        <div style="font-size:8px;font-weight:900;color:#4b5563;text-transform:uppercase;letter-spacing:2px;margin:16px 0 8px">📜 Resultados do Ritual (referência de mesa)</div>
        <div style="font-size:8px;color:#6b7280;margin-bottom:8px">O ritual é narrado na mesa; o app não rola por você. A CD é definida pelo mestre conforme a maldição enfrentada.</div>
        ${_listaRes}
        `;
    }

    // ── ETAPA 3 (tag B) — BESTA DE NEN ──────────────────────────────────────────
    // A categoria da besta é INDEPENDENTE da do usuário e ALEATÓRIA (1d6). A escolha
    // entre Manifestação A (auto-imposta ou em aliado) e B (imposta a oponentes) é do
    // jogador. Os efeitos favoráveis são filtrados pela categoria sorteada; os hostis não.
    else if (hb.step === 3 && (hb.tag || 'P') === 'B') {
        canNext = true;
        const _bdb = (window.BESTA_DB || { categorias: [], favoraveis: [], hostis: [], lendarios: [] });
        if (!Array.isArray(hb.be)) hb.be = [];
        const _nivelB = parseInt(char.level) || 0;
        const _catBesta = hb.bestaCategoria || '';
        const _manif = hb.bestaManifestacao || '';

        const _catHtml = _catBesta
            ? '<div style="background:#0f1117;border:1px solid #fb923c55;border-radius:12px;padding:12px;text-align:center;margin-bottom:12px">'
                + '<div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700;margin-bottom:4px">Categoria da Besta (sorteada)</div>'
                + '<div style="font-family:\'Orbitron\',sans-serif;font-weight:900;font-size:15px;color:#fb923c">' + _catBesta + '</div>'
                + '<div style="font-size:8px;color:#6b7280;margin-top:4px">Independente da sua categoria</div>'
                + '<button onclick="window._hRolarCategoriaBesta()" style="margin-top:8px;padding:5px 12px;border-radius:7px;background:#fb923c22;border:1px solid #fb923c55;color:#fb923c;font-size:8px;font-weight:900;text-transform:uppercase;cursor:pointer">🎲 Rolar de novo</button>'
                + '</div>'
            : '<div style="background:#0f1117;border:1px dashed #374151;border-radius:12px;padding:16px;text-align:center;margin-bottom:12px">'
                + '<div style="font-size:10px;color:#9ca3af;margin-bottom:8px">A categoria da Besta é sorteada e independe da sua.</div>'
                + '<button onclick="window._hRolarCategoriaBesta()" style="padding:9px 16px;border-radius:9px;background:#fb923c22;border:1px solid #fb923c77;color:#fb923c;font-size:10px;font-weight:900;text-transform:uppercase;cursor:pointer">🎲 Rolar 1d6</button>'
                + '</div>';

        const _manifHtml = '<div style="display:flex;gap:6px;margin-bottom:12px">'
            + [['A','Auto-imposta / Aliado'],['B','Imposta a Oponentes']].map(function (par) {
                const sel = _manif === par[0];
                return '<button onclick="window._hSetManifestacao(\'' + par[0] + '\')" style="flex:1;padding:10px 6px;border-radius:10px;border:2px solid '
                    + (sel ? '#fb923c' : '#1f2937') + ';background:' + (sel ? '#fb923c22' : 'transparent') + ';cursor:pointer">'
                    + '<div style="font-family:\'Orbitron\',sans-serif;font-weight:900;font-size:13px;color:' + (sel ? '#fb923c' : '#6b7280') + '">Manif. ' + par[0] + '</div>'
                    + '<div style="font-size:7px;color:' + (sel ? '#fb923c' : '#4b5563') + ';margin-top:2px;line-height:1.2">' + par[1] + '</div></button>';
            }).join('') + '</div>';

        let _listaB = '';
        if (!_manif) {
            _listaB = '<div style="font-size:9px;color:#f87171;text-align:center;padding:16px">Escolha a Manifestação para ver os efeitos.</div>';
        } else if (_manif === 'A' && !_catBesta) {
            _listaB = '<div style="font-size:9px;color:#f87171;text-align:center;padding:16px">Role a categoria da Besta para ver os efeitos favoráveis.</div>';
        } else {
            const fonte = _manif === 'A'
                ? _bdb.favoraveis.filter(function (e) { return e.cat === _catBesta; })
                : _bdb.hostis;
            _listaB = fonte.length ? fonte.map(function (ef) {
                const nv = parseInt(String(ef.req).replace(/\D/g, '')) || 1;
                const liberado = _nivelB >= nv;
                const sel = hb.be.indexOf(ef.id) >= 0;
                const cor = sel ? '#fb923c' : (liberado ? '#d1d5db' : '#4b5563');
                const clique = liberado
                    ? 'window._hToggleBesta(\'' + ef.id + '\')'
                    : "alert('🔒 Bloqueado\\n\\nEste efeito exige " + ef.req + ". Você está no nível " + _nivelB + ".')";
                return '<div onclick="' + clique + '" style="background:#0d1117;border:1px solid ' + (sel ? '#fb923c88' : '#1f2937')
                    + ';border-radius:12px;padding:11px 12px;margin-bottom:7px;cursor:pointer;opacity:' + (liberado ? '1' : '.55') + '">'
                    + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:3px">'
                    + '<div style="font-size:10px;font-weight:900;color:' + cor + '">' + (sel ? '✓ ' : '') + ef.nome + '</div>'
                    + '<div style="font-size:8px;font-weight:900;padding:2px 7px;border-radius:6px;background:' + (liberado ? '#fb923c22' : '#1f2937') + ';color:' + (liberado ? '#fdba74' : '#4b5563') + ';white-space:nowrap">' + ef.req + (liberado ? '' : ' 🔒') + '</div>'
                    + '</div>'
                    + '<div style="font-size:9px;color:#6b7280;line-height:1.45">' + ef.desc + '</div></div>';
            }).join('')
            : '<div style="font-size:9px;color:#6b7280;text-align:center;padding:16px">Nenhum efeito desta categoria.</div>';
        }

        // Efeito Lendário: só no nível 12, e escolhe apenas UM.
        const _lend = hb.bestaLendario || '';
        const _lendHtml = _nivelB >= 12
            ? '<div style="font-size:8px;font-weight:900;color:#4b5563;text-transform:uppercase;letter-spacing:2px;margin:16px 0 8px">✦ Efeito Lendário (nível 12 — escolha 1)</div>'
                + _bdb.lendarios.map(function (l) {
                    const sel = _lend === l.id;
                    return '<div onclick="window._hSetLendario(\'' + l.id + '\')" style="background:#0d1117;border:1px solid ' + (sel ? '#fbbf2488' : '#1f2937') + ';border-radius:11px;padding:10px 12px;margin-bottom:6px;cursor:pointer">'
                        + '<div style="font-size:10px;font-weight:900;color:' + (sel ? '#fbbf24' : '#d1d5db') + '">' + (sel ? '✓ ' : '') + l.nome + '</div>'
                        + '<div style="font-size:8px;color:#6b7280;margin-top:2px;line-height:1.45">' + l.desc + '</div></div>';
                }).join('')
            : '<div style="font-size:8px;color:#4b5563;text-align:center;margin-top:16px;font-style:italic">Efeitos Lendários são liberados no nível 12.</div>';

        content = `
        <div style="text-align:center;margin-bottom:10px">
            <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:13px;color:#fb923c;text-transform:uppercase;letter-spacing:2px">Besta de Nen</div>
            <div style="font-size:9px;color:#6b7280;margin-top:3px">Parasita ou Guardiã — categoria própria e aleatória</div>
        </div>
        ${buildAbasEfeitosHtml(3)}
        ${_catHtml}
        ${_manifHtml}
        ${_listaB}
        ${_lendHtml}
        `;
    }

    // ETAPA 4 — EFEITOS GERAIS
    else if (hb.step === 4) {
        canNext = true;
        content = `
        <div style="text-align:center;margin-bottom:10px">
            <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:13px;color:#fff;text-transform:uppercase;letter-spacing:2px">Efeitos Gerais</div>
            <div style="font-size:9px;color:#6b7280;margin-top:3px">Disponíveis para qualquer categoria</div>
        </div>
        ${buildAbasEfeitosHtml(4)}
        ${buildGrauPanelHtml()}
        <div style="background:#0a0f1a;border:1px solid #1f2937;border-radius:10px;padding:9px;margin-bottom:10px">
            <div style="display:flex;align-items:flex-start;gap:7px">
                <span style="font-size:12px;flex-shrink:0">📍</span>
                <div>
                    <div style="font-size:8px;font-weight:700;color:#9ca3af;margin-bottom:4px">P.N restantes podem ser usados nos Princípios de Nen:</div>
                    <div style="display:flex;flex-wrap:wrap;gap:3px;margin-bottom:3px">
                        ${['TEN','REN','ZETSU','HATSU','GYO','EN','IN','KEN','KO','RYU'].map(pn => '<span style="font-size:7px;font-weight:700;padding:2px 5px;border-radius:5px;background:#1f2937;color:#6b7280">'+pn+'</span>').join('')}
                    </div>
                    <div style="font-size:7px;color:#374151">Máx. 10 P.N por princípio · Hatsus não têm limite</div>
                </div>
            </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#0f1117;border:1px solid #1f2937;border-radius:12px;padding:12px;margin-bottom:14px">
            <div>
                <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700;margin-bottom:4px">P.N Disponíveis</div>
                <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:24px;color:${pnLeft<=0?'#f87171':'#fff'}">${pnLeft}<span style="font-size:12px;color:#374151;font-weight:400"> / ${pnMax}</span></div>
                <div style="display:flex;gap:5px;margin-top:5px;flex-wrap:wrap">
                    <span style="font-size:8px;font-weight:700;padding:2px 8px;border-radius:6px;background:#1f2937;color:#9ca3af" title="Pode ser guardado para outro hatsu">Base <span style="color:#fff">${pnBaseLeft}</span>/${pnBaseAvail}</span>
                    ${pnFromPureNonExtreme>0?`<span style="font-size:8px;font-weight:700;padding:2px 8px;border-radius:6px;background:#fbbf2418;color:#fbbf24" title="Deve ser gasto aqui">Puras <span style="color:#fff">${pnPureNonExtremeLeft}</span>/${pnFromPureNonExtreme}</span>`:''}
                    ${pnFromExtreme>0?`<span style="font-size:8px;font-weight:700;padding:2px 8px;border-radius:6px;background:#f9731618;color:#fb923c" title="Deve ser gasto aqui">Extr. <span style="color:#fff">${pnExtremeLeft}</span>/${pnFromExtreme}</span>`:''}
                </div>
                ${pnSpentOthers>0?`<div style="font-size:8px;color:#f87171;font-weight:700;margin-top:1px">−${pnSpentOthers} em outros Hatsus</div>`:''}
            </div>
            <div style="text-align:right">
                <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700;margin-bottom:4px">Selecionados</div>
                <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:24px;color:#fff">${hb.eg.length}</div>
            </div>
        </div>
        ${buildFilterBar(true, '#9ca3af')}
        ${renderE(window.HATSU_DB.efeitos_gerais, hb.eg, 'eg', '#9ca3af')}
        ${(() => { const ft = hb.filterText||''; const fs = hb.filterStatus||'todos'; const allItems = window.HATSU_DB.efeitos_gerais; const shown = allItems.filter(item => { if (ft && !item.nome.toLowerCase().includes(ft.toLowerCase()) && !(item.desc||'').toLowerCase().includes(ft.toLowerCase())) return false; return true; }); return shown.length === 0 ? `<div style="text-align:center;color:#374151;font-style:italic;font-size:11px;padding:20px">Nenhum efeito encontrado.</div>` : ''; })()}`;
    }
    // ETAPA 5 — EFEITOS DE CATEGORIA
    else if (hb.step === 5) {
        canNext = true;

        const charLevel = parseInt(char.level) || 0;

        // Conta restrições extremas selecionadas (+2 níveis se houver alguma, sem acumular)
        const allRDB_flat = [
            ...(window.HATSU_DB.restricoes_gerais.extremas||[]),
            ...(catDB.restricoes||[]).filter(r => r.peso === 'extrema')
        ];
        const extremeCount = [...hb.rg, ...hb.rc].filter(id => allRDB_flat.some(r => r.id === id)).length;
        const effectiveLevel = window.nivelAcessoComExtremas(charLevel, extremeCount);
        const access = window.calcCategoryAccess(charLevel, extremeCount);

        // Todas as categorias disponíveis no HATSU_DB
        const ALL_CATS = ['INTENSIFICAÇÃO','TRANSMUTAÇÃO','MATERIALIZAÇÃO','MANIPULAÇÃO','EMISSÃO','ESPECIALIZAÇÃO'];
        const CAT_COLORS = {
            'INTENSIFICAÇÃO':'#00ff9d','TRANSMUTAÇÃO':'#d946ef','MATERIALIZAÇÃO':'#ff0055',
            'MANIPULAÇÃO':'#9ca3af','EMISSÃO':'#ffe600','ESPECIALIZAÇÃO':'#00f0ff'
        };
        const affinityMap = window.CATEGORY_AFFINITY[cls] || {};
        const pctLabel = { 80:'80%', 60:'60%', 40:'40%', 1:'1%' };

        // Info card — tabela de acesso atual
        const accessRows = [
            { pct: '100%', max: access.pct100, color: '#4ade80' },
            { pct: '80%',  max: access.pct80,  color: '#60a5fa' },
            { pct: '60%',  max: access.pct60,  color: '#fbbf24' },
            { pct: '40%',  max: access.pct40,  color: '#f87171' },
        ].filter(r => r.max > 0);

        const accessInfoHtml = `
        <div style="background:#0a0f1a;border:1px solid #1f2937;border-radius:12px;padding:12px;margin-bottom:14px">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                <div style="font-size:8px;font-weight:900;color:#6b7280;text-transform:uppercase;letter-spacing:2px">🌐 Acesso a Categorias</div>
                <div style="font-size:8px;color:#4b5563">Nível ${charLevel}${extremeCount>0?` + ${extremeCount*2} (ext.)`:''} = Efetivo ${effectiveLevel}</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px">
                ${accessRows.map(r => `<span style="font-size:8px;font-weight:700;padding:3px 8px;border-radius:6px;background:${r.color}18;color:${r.color};border:1px solid ${r.color}33">${r.pct} → até Nível ${r.max}</span>`).join('')}
                ${extremeCount>0?`<span style="font-size:8px;font-weight:700;padding:3px 8px;border-radius:6px;background:#f9731618;color:#fb923c;border:1px solid #f9731633">⚡ +${extremeCount} Extrema${extremeCount>1?'s':''}</span>`:''}
            </div>
        </div>`;

        // Gera seções de outras categorias acessíveis
        let otherCatSections = '';

        // Salva a classe atual para checkEspecializacaoAccess
        window._currentBuilderClass = cls;

        for (const otherCls of ALL_CATS) {
            if (otherCls === cls) continue;

            // Especialização: tratamento especial para Manipulação e Materialização
            if (otherCls === 'ESPECIALIZAÇÃO') {
                if (cls !== 'MANIPULAÇÃO' && cls !== 'MATERIALIZAÇÃO') continue; // outras categorias: sem acesso
                const espCheck = window.checkEspecializacaoAccess(hb);
                const espDB = window.HATSU_DB.categorias['ESPECIALIZAÇÃO'];
                const espColor = '#a78bfa';
                const openKey = 'xcat_ESPECIALIZAÇÃO';
                const isOpen = (hb.openAccordions||[]).includes(openKey);

                if (espCheck.ok) {
                    // Acesso liberado — mostra efeitos até nível 3
                    otherCatSections += `
                    <div style="margin-bottom:10px">
                        <div onclick="window._hToggleAccordion('${openKey}')"
                            style="display:flex;align-items:center;justify-content:space-between;background:#0a0f1a;border:2px solid ${espColor}44;border-radius:${isOpen?'12px 12px 0 0':'12px'};padding:10px 12px;cursor:pointer;user-select:none">
                            <div style="display:flex;align-items:center;gap:8px">
                                <span style="font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:1px;color:${espColor}">ESPECIALIZAÇÃO</span>
                                <span style="font-size:7px;font-weight:900;padding:2px 6px;border-radius:4px;background:${espColor}22;color:${espColor}">1% — desbloqueado ✓</span>
                                <span style="font-size:7px;font-weight:700;color:#6b7280">até Nível 3</span>
                            </div>
                            <span style="color:#4b5563;font-size:12px">${isOpen?'▲':'▼'}</span>
                        </div>
                        ${isOpen ? `<div style="background:#0a0f1a;border:2px solid ${espColor}44;border-top:none;border-radius:0 0 12px 12px;padding:10px">
                            ${renderE((espDB&&espDB.efeitos)||[], hb.ec, 'ec', espColor, 3)}
                        </div>` : ''}
                    </div>`;
                } else {
                    // Bloqueado — mostra card com regra e progresso
                    const { specEfeitos, totalRestr, needed, counts, pyramidOk, pyramidMsg } = espCheck;
                    const progressPct = Math.min(100, Math.round((totalRestr/needed)*100));
                    otherCatSections += `
                    <div style="margin-bottom:10px">
                        <div onclick="window._showEspRule()"
                            style="display:flex;align-items:center;justify-content:space-between;background:#0a0f1a;border:2px solid ${espColor}33;border-radius:12px;padding:10px 12px;cursor:pointer;user-select:none;opacity:0.75">
                            <div style="display:flex;align-items:center;gap:8px">
                                <span style="font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:1px;color:${espColor}">ESPECIALIZAÇÃO</span>
                                <span style="font-size:7px;font-weight:900;padding:2px 6px;border-radius:4px;background:#ef444422;color:#f87171">🔒 1% — bloqueado</span>
                            </div>
                            <span style="font-size:8px;color:${espColor};font-weight:700">${totalRestr}/${needed} restr. â„¹️</span>
                        </div>
                        <div style="background:#0a0f1a;border:2px solid ${espColor}22;border-top:none;border-radius:0 0 12px 12px;padding:10px 12px">
                            <div style="display:flex;justify-content:space-between;margin-bottom:6px">
                                <span style="font-size:8px;color:#6b7280">Restrições necessárias</span>
                                <span style="font-size:8px;font-weight:700;color:${totalRestr>=needed?'#4ade80':'#f87171'}">${totalRestr} / ${needed}</span>
                            </div>
                            <div style="background:#1f2937;border-radius:99px;height:6px;overflow:hidden;margin-bottom:8px">
                                <div style="height:100%;width:${progressPct}%;background:${totalRestr>=needed?'#4ade80':espColor};border-radius:99px;transition:width .3s"></div>
                            </div>
                            ${!pyramidOk ? `<div style="font-size:8px;color:#f87171;margin-bottom:6px">⚠️ Pirâmide inválida: ${pyramidMsg}</div>` : ''}
                            <div style="display:flex;gap:6px;flex-wrap:wrap">
                                ${['leve','moderada','pesada','extrema'].map(p => `<span style="font-size:7px;padding:2px 6px;border-radius:4px;background:#1f2937;color:#9ca3af">${p[0].toUpperCase()+p.slice(1)}: ${counts[p]||0}</span>`).join('')}
                            </div>
                            <button onclick="window._showEspRule()" style="margin-top:8px;width:100%;padding:6px;border-radius:8px;background:${espColor}18;border:1px solid ${espColor}44;color:${espColor};font-size:9px;font-weight:900;text-transform:uppercase;cursor:pointer;letter-spacing:1px">â„¹️ Ver Regra Completa</button>
                        </div>
                    </div>`;
                }
                continue;
            }

            // Acesso normal para outras categorias
            const maxLvl = window.getMaxLevelForCategory(cls, otherCls, charLevel, extremeCount);
            if (!maxLvl || maxLvl <= 0) continue;
            const otherDB = window.HATSU_DB.categorias[otherCls];
            if (!otherDB || !otherDB.efeitos) continue;
            const pct = (window.CATEGORY_AFFINITY[cls]||{})[otherCls] || 0;
            const otherColor = CAT_COLORS[otherCls] || '#9ca3af';
            const pctStr = pct + '%';
            const openKey = 'xcat_' + otherCls;
            const isOpen = (hb.openAccordions||[]).includes(openKey);
            otherCatSections += `
            <div style="margin-bottom:10px">
                <div onclick="window._hToggleAccordion('${openKey}')"
                    style="display:flex;align-items:center;justify-content:space-between;background:#0a0f1a;border:2px solid ${otherColor}44;border-radius:${isOpen?'12px 12px 0 0':'12px'};padding:10px 12px;cursor:pointer;user-select:none">
                    <div style="display:flex;align-items:center;gap:8px">
                        <span style="font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:1px;color:${otherColor}">${otherCls}</span>
                        <span style="font-size:7px;font-weight:900;padding:2px 6px;border-radius:4px;background:${otherColor}22;color:${otherColor}">${pctStr} afinidade</span>
                        <span style="font-size:7px;font-weight:700;color:#6b7280">até Nível ${maxLvl}</span>
                    </div>
                    <span style="color:#4b5563;font-size:12px">${isOpen?'▲':'▼'}</span>
                </div>
                ${isOpen ? `<div style="background:#0a0f1a;border:2px solid ${otherColor}44;border-top:none;border-radius:0 0 12px 12px;padding:10px">
                    ${renderE(otherDB.efeitos, hb.ec, 'ec', otherColor, maxLvl)}
                </div>` : ''}
            </div>`;
        }

        content = `
        <div style="text-align:center;margin-bottom:10px">
            <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:12px;color:#fff;text-transform:uppercase;letter-spacing:2px">Efeitos de ${cls}</div>
            <div style="font-size:9px;font-weight:700;margin-top:3px;color:${tc}">${catDB.graus}</div>
        </div>
        ${buildAbasEfeitosHtml(5)}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#0f1117;border:1px solid #1f2937;border-radius:12px;padding:12px;margin-bottom:14px">
            <div>
                <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700;margin-bottom:4px">P.N Disponíveis</div>
                <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:24px;color:${pnLeft<=0?'#f87171':'#fff'}">${pnLeft}<span style="font-size:12px;color:#374151;font-weight:400"> / ${pnMax}</span></div>
                <div style="display:flex;gap:5px;margin-top:5px;flex-wrap:wrap">
                    <span style="font-size:8px;font-weight:700;padding:2px 8px;border-radius:6px;background:#1f2937;color:#9ca3af" title="Pode ser guardado para outro hatsu">Base <span style="color:#fff">${pnBaseLeft}</span>/${pnBaseAvail}</span>
                    ${pnFromPureNonExtreme>0?`<span style="font-size:8px;font-weight:700;padding:2px 8px;border-radius:6px;background:#fbbf2418;color:#fbbf24" title="Deve ser gasto aqui">Puras <span style="color:#fff">${pnPureNonExtremeLeft}</span>/${pnFromPureNonExtreme}</span>`:''}
                    ${pnFromExtreme>0?`<span style="font-size:8px;font-weight:700;padding:2px 8px;border-radius:6px;background:#f9731618;color:#fb923c" title="Deve ser gasto aqui">Extr. <span style="color:#fff">${pnExtremeLeft}</span>/${pnFromExtreme}</span>`:''}
                </div>
                ${pnSpentOthers>0?`<div style="font-size:8px;color:#f87171;font-weight:700;margin-top:1px">−${pnSpentOthers} em outros Hatsus</div>`:''}
            </div>
            <div style="text-align:right">
                <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700;margin-bottom:4px">Attr. Principal</div>
                ${cls === 'MANIPULAÇÃO' ? (() => {
                    const hasCSO = hb.ec.includes('ma_e1');
                    const hasCSC = hb.ec.includes('ma_e2');
                    const activeAttr = (hasCSO && !hasCSC) ? 'INT' : 'PRE';
                    const inactiveAttr = activeAttr === 'INT' ? 'PRE' : 'INT';
                    const activeLabel = activeAttr === 'INT' ? 'INT — Objetos' : 'PRE — Pessoas';
                    const inactiveLabel = inactiveAttr === 'INT' ? 'INT — Objetos' : 'PRE — Pessoas';
                    return `<div style="font-size:12px;font-weight:900;color:${tc}">${activeLabel}</div>
                            <div style="font-size:9px;color:#4b5563;margin-top:2px">${inactiveLabel} (outro modo)</div>`;
                })() : `<div style="font-size:13px;font-weight:900;color:${tc}">${catDB.attr_princ}</div>`}
                <div style="font-size:9px;color:#4b5563">${catDB.attr_sec}</div>
            </div>
        </div>
        ${buildGrauPanelHtml()}
        ${accessInfoHtml}
        ${buildFilterBar(true, tc)}
        <!-- Efeitos da categoria principal -->
        <div style="font-size:9px;font-weight:900;color:${tc};text-transform:uppercase;letter-spacing:2px;margin-bottom:8px">⚡ ${cls} — 100%</div>
        ${renderE(catDB.efeitos, hb.ec, 'ec', tc)}
        <!-- Efeitos de outras categorias acessíveis -->
        ${otherCatSections ? `<div style="margin-top:16px;padding-top:12px;border-top:1px solid #1f2937">
            <div style="font-size:9px;font-weight:900;color:#6b7280;text-transform:uppercase;letter-spacing:2px;margin-bottom:10px">🌐 Outras Categorias (por Afinidade)</div>
            ${otherCatSections}
        </div>` : ''}`;
    }

    // ETAPA 6 — RESUMO
    else if (hb.step === 6) {
        canNext = hb.nome.trim().length > 0 && pnBonusLeft === 0;
        const allRDB = [
            ...(window.HATSU_DB.restricoes_gerais.leves||[]).map(r=>({...r,peso:'leve'})),
            ...(window.HATSU_DB.restricoes_gerais.moderadas||[]).map(r=>({...r,peso:'moderada'})),
            ...(window.HATSU_DB.restricoes_gerais.pesadas||[]).map(r=>({...r,peso:'pesada'})),
            ...(window.HATSU_DB.restricoes_gerais.variaveis||[]).map(r=>({...r,peso:'variavel'})),
            ...(window.HATSU_DB.restricoes_gerais.extremas||[]).map(r=>({...r,peso:'extrema'})),
        ];
        const rGSel = hb.rg.map(id => allRDB.find(r=>r.id===id)).filter(Boolean);
        const rCSel = hb.rc.map(id => catDB.restricoes.find(r=>r.id===id)).filter(Boolean);
        const efGSel = hb.eg.map(id => window.HATSU_DB.efeitos_gerais.find(e=>e.id===id)).filter(Boolean);
        // Resolve efeitos de categoria de TODAS as categorias (suporte cross-category)
        const allCatEfeitos = [];
        Object.values(window.HATSU_DB.categorias||{}).forEach(cat => {
            if (cat && cat.efeitos) cat.efeitos.forEach(e => { if (!allCatEfeitos.find(x=>x.id===e.id)) allCatEfeitos.push(e); });
        });
        const efCSel = hb.ec.map(id => allCatEfeitos.find(e=>e.id===id)).filter(Boolean);
        const allR = [...rGSel, ...rCSel];
        const allE = [...efGSel, ...efCSel];
        const _tipoIconsMap = { hostil:'⚔️', suporte:'🛡️', versatil:'🌀', instantaneo:'⚡', longa_duracao:'⏳' };
    const tipoIcons = new Proxy(_tipoIconsMap, { get(t,k) { if(k in t) return t[k]; const parts=(k||'').split('+'); return parts.map(p=>t[p]||'✦').join(''); } });
        const _tipoLabels = { hostil:'Hostil', suporte:'Suporte', versatil:'Versátil', instantaneo:'Instantâneo', longa_duracao:'Longa Duração' };
    const tipoNames = new Proxy(_tipoLabels, { get(t,k) { if(k in t) return t[k]; const parts=(k||'').split('+'); return parts.map(p=>t[p]||p).join(' + '); } });

        content = `
        ${pnBonusLeft > 0 ? `<div style="background:#7f1d1d22;border:2px solid #ef4444;border-radius:12px;padding:12px 14px;margin-bottom:16px;display:flex;align-items:center;gap:10px">
            <span style="font-size:18px;flex-shrink:0">⚠️</span>
            <div>
                <div style="font-size:10px;font-weight:900;color:#f87171;text-transform:uppercase;letter-spacing:1px">P.N de restrições não gastos: ${pnBonusLeft}</div>
                <div style="font-size:8px;color:#9ca3af;margin-top:3px">P.N de restrições puras e extremas não podem ser guardados. Volte e gaste ${pnBonusLeft} P.N de restrição antes de finalizar${pnBaseLeft > 0 ? ` (${pnBaseLeft} P.N de nível podem ser guardados para outro hatsu)` : ''}.</div>
            </div>
        </div>` : ''}
        <!-- Cabeçalho do Hatsu -->
        <div style="text-align:center;padding:20px;border-radius:16px;border:2px solid ${tc};background:${tc}0a;margin-bottom:16px">
            <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:18px;letter-spacing:3px;color:${tc};text-transform:uppercase">${hb.nome||'SEM NOME'}</div>
            <div style="font-size:9px;color:#6b7280;text-transform:uppercase;letter-spacing:2px;margin-top:4px">${cls}</div>
            <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:8px">
                <span style="font-size:14px">${tipoIcons[hb.tipo]||'✦'}</span>
                <span style="font-size:10px;font-weight:700;color:#d1d5db">${tipoNames[hb.tipo]||'—'}</span>
                <span style="color:#374151">•</span>
                <span style="font-size:10px;color:#6b7280">Nível ${char.level}</span>
            </div>
            ${hb.descricao?`<div style="font-size:9px;color:#6b7280;font-style:italic;margin-top:10px;line-height:1.6">"${hb.descricao}"</div>`:''}
        </div>
        <!-- Stats -->
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:16px">
            <div style="background:#0f1117;border:1px solid #1f2937;border-radius:10px;padding:10px;text-align:center">
                <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700;margin-bottom:4px">P.N Usados</div>
                <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:18px;color:#fff">${pnUsed}<span style="font-size:9px;color:#374151">/${pnMax}</span></div>
            </div>
            <div style="background:#0f1117;border:1px solid #1f2937;border-radius:10px;padding:10px;text-align:center">
                <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700;margin-bottom:4px">Restrições</div>
                <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:18px;color:#fff">${allR.length}</div>
            </div>
            <div style="background:#0f1117;border:1px solid ${tc}44;border-radius:10px;padding:10px;text-align:center">
                <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700;margin-bottom:4px">Efeitos</div>
                <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:18px;color:${tc}">${allE.length}</div>
            </div>
        </div>
        <!-- Custo base de aura -->
        <div style="background:#0f1117;border:1px solid #1f2937;border-radius:10px;padding:10px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center">
            <div>
                <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700">Tempo de Ativação</div>
                <div style="font-size:10px;color:#d1d5db;font-weight:700;margin-top:2px">Ação Principal</div>
            </div>
            <div style="text-align:right">
                <div style="font-size:8px;color:#4b5563;text-transform:uppercase;font-weight:700">Custo de Aura Base</div>
                ${(() => { const cc = window.calcAuraCost ? window.calcAuraCost(hb) : {pct:50,label:'50% de Aura'}; const reduced = cc.pct < 50; return `<div style="font-size:10px;color:${reduced?'#4ade80':'#d1d5db'};font-weight:700;margin-top:2px">${cc.label}${reduced?` <span style="font-size:8px;color:#4b5563">(reduzido)</span>`:''}</div>`; })()}
            </div>
        </div>
        <!-- Restrições -->
        ${allR.length ? `<div style="margin-bottom:16px">
            <div style="font-size:9px;font-weight:900;color:#6b7280;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px">⛓ Restrições (${allR.length})</div>
            ${allR.map(r=>`<div style="display:flex;align-items:flex-start;gap:8px;background:#0f1117;border-radius:8px;padding:8px;border:1px solid #1f2937;margin-bottom:6px">
                <span style="color:#ef4444;font-size:11px;flex-shrink:0;margin-top:1px">⛓</span>
                <div>
                    <div style="font-size:9px;font-weight:700;color:#d1d5db">${r.nome} <span style="font-size:7px;color:#4b5563">(${r.peso||'geral'})</span></div>
                    <div style="font-size:8px;color:#6b7280;font-style:italic;margin-top:2px">${r.bnf||r.desc}${window.notaIcone ? window.notaIcone(r) : ''}</div>
                </div>
            </div>`).join('')}
        </div>` : ''}
        <!-- Efeitos -->
        ${allE.length ? `<div>
            <div style="font-size:9px;font-weight:900;color:#6b7280;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px">⚡ Efeitos (${allE.length})</div>
            ${allE.map(e=>`<div style="display:flex;align-items:flex-start;gap:8px;background:#0f1117;border-radius:8px;padding:8px;border:2px solid ${tc}22;margin-bottom:6px">
                <span style="color:${tc};font-size:11px;flex-shrink:0;margin-top:1px">⚡</span>
                <div>
                    <div style="font-size:9px;font-weight:700;color:${tc}">${e.nome} <span style="font-size:8px;color:#4b5563;font-weight:400">(${e.pn} P.N)</span></div>
                    <div style="font-size:8px;color:#6b7280;margin-top:2px;line-height:1.4">${e.desc}${window.notaIcone ? window.notaIcone(e) : ''}</div>
                </div>
            </div>`).join('')}
        </div>` : ''}`;
    }

    // ── botões de nav ──
    const isLast = hb.step === STEPS.length - 1;
    const btnNext = `<button id="hatsu-next-btn" onclick="window._hNext()"
        style="${canNext?`background:${tc};color:#000;box-shadow:0 0 18px ${tc}66`:'background:#1f2937;color:#4b5563;opacity:0.55'};flex:1;padding:14px;border-radius:12px;font-family:'Orbitron',sans-serif;font-weight:900;font-size:11px;text-transform:uppercase;letter-spacing:2px;border:none;cursor:pointer;transition:all .15s">
        ${isLast ? '⚔️ FINALIZAR HATSU' : 'PRÓXIMO →'}
    </button>`;
    const btnPrev = hb.step > 0
        ? `<button onclick="window._hPrev()" style="padding:14px 18px;border-radius:12px;background:#111827;color:#9ca3af;border:1px solid #374151;font-family:'Orbitron',sans-serif;font-weight:900;font-size:10px;text-transform:uppercase;cursor:pointer;letter-spacing:1px">← VOLTAR</button>`
        : '';

    // ── render final ──
    container.innerHTML = `
    <div style="display:flex;flex-direction:column;height:100%;background:#030712;color:#d1d5db;font-family:'Rajdhani',sans-serif">
        <!-- HEADER -->
        <div style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #111827;background:#0a0f1a;flex-shrink:0">
            <button onclick="closeHatsuCreator()"
                style="flex-shrink:0;width:28px;height:28px;display:flex;align-items:center;justify-content:center;border-radius:8px;background:#111827;border:1px solid #1f2937;cursor:pointer;color:#6b7280;font-size:14px">✕</button>
            <div style="display:flex;align-items:center;gap:2px;flex:1">${progressBar}</div>
            <div style="flex-shrink:0;text-align:right">
                <div style="font-size:7px;color:#4b5563;text-transform:uppercase;font-weight:700">P.N</div>
                <div style="font-family:'Orbitron',sans-serif;font-weight:900;font-size:14px;line-height:1;color:${pnLeft<0?'#f87171':'#fff'}">${pnLeft}</div>
            </div>
        </div>
        <!-- STEP LABEL -->
        <div style="padding:6px 14px;background:#0a0f1a;border-bottom:1px solid #0f1117;flex-shrink:0;display:flex;align-items:center;justify-content:space-between">
            <span style="font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:2px;color:#4b5563">Etapa ${hb.step+1} / ${STEPS.length}</span>
            <span style="font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:2px;color:${tc}">${STEPS[hb.step]}</span>
        </div>
        <!-- CONTEÚDO -->
        <div style="flex:1;overflow-y:auto;padding:16px" class="custom-scrollbar hatsu-creator-scroll">${content}</div>
        <!-- RODAPÉ -->
        <div style="display:flex;gap:10px;padding:14px;border-top:1px solid #111827;background:#0a0f1a;flex-shrink:0">
            ${btnPrev}${btnNext}
        </div>
    </div>`;

    if (window.lucide) lucide.createIcons();
}

// ── Handlers globais do Hatsu Creator ──
window._hUpdateNome = function(val, tc, el) {
    if (!state.hatsuBuilder) return;
    state.hatsuBuilder.nome = val;
    if (el) el.style.borderColor = val.trim() ? tc : '#1f2937';
    // Atualiza visual do botão sem re-renderizar toda a tela
    const btn = document.querySelector('#hatsu-next-btn');
    if (btn) {
        if (val.trim()) {
            btn.style.background = tc;
            btn.style.color = '#000';
            btn.style.opacity = '1';
            btn.style.boxShadow = '0 0 18px ' + tc + '66';
        } else {
            btn.style.background = '#1f2937';
            btn.style.color = '#4b5563';
            btn.style.opacity = '0.55';
            btn.style.boxShadow = 'none';
        }
    }
};

window._hNext = function() {
    const hb = state.hatsuBuilder; if (!hb) return;
    // Validação por etapa
    if (hb.step === 0 && !hb.nome.trim()) {
        const input = document.getElementById('hatsu-nome-input');
        if (input) { input.focus(); input.style.borderColor = '#ef4444'; }
        return;
    }
    if (hb.step === 1 && (!hb.tipoA || !hb.tipoB)) {
        return; // usuário precisa selecionar um tipo de cada grupo
    }
    if (hb.step === 6) {
        // Bloqueia se há P.N não gastos — P.N não podem ser guardados para outro nível
        const _char5 = state.currentChar;
        const _pnBonus5 = window.calcPNBonusFromRestr(hb);
        const _pnBaseAvail5 = window.calcPNDisponivelParaHatsu(_char5, hb.editingIdx);
        let _pnUsed5 = 0;
        hb.eg.forEach(id => { const e = window.HATSU_DB.efeitos_gerais.find(x=>x.id===id); if(e) _pnUsed5+=e.pn; });
        hb.ec.forEach(id => { for (const cat of Object.values(window.HATSU_DB.categorias||{})) { if (!cat||!cat.efeitos) continue; const e=cat.efeitos.find(x=>x.id===id); if(e){_pnUsed5+=e.pn;break;} } });
        // Mesma ordem do painel: BASE → Pura → Extremo. Com o base sendo consumido antes,
        // sobrar P.N de restrição passou a ser NORMAL (o excedente é desperdiçado, porque
        // não pode migrar para os princípios). Antes isso travava a finalização para sempre;
        // agora só avisa, para o jogador saber que está abrindo mão de algo.
        const _usedFromBase5 = Math.min(_pnUsed5, _pnBaseAvail5);
        const _restante5 = Math.max(0, _pnUsed5 - _usedFromBase5);
        const _pnBonusLeft5 = Math.max(0, _pnBonus5 - _restante5);
        if (_pnBonusLeft5 > 0) {
            const _ok = confirm('Sobram ' + _pnBonusLeft5 + ' P.N vindos das restrições.\n\n'
                + 'Esse P.N vale APENAS neste Hatsu e não pode ser usado em Princípios de Nen. '
                + 'Se você finalizar agora, ele é desperdiçado.\n\n'
                + 'Quer finalizar mesmo assim?');
            if (!_ok) return;
        }

        // Salva o hatsu
        const char = state.currentChar;
        if (!char.hatsus) char.hatsus = [];
        const catDB = window.HATSU_DB.categorias[char.class];
        let pnUsed = 0;
        hb.eg.forEach(id => { const e = window.HATSU_DB.efeitos_gerais.find(x=>x.id===id); if(e) pnUsed+=e.pn; });
        hb.ec.forEach(id => {
            for (const cat of Object.values(window.HATSU_DB.categorias||{})) {
                if (!cat || !cat.efeitos) continue;
                const e = cat.efeitos.find(x=>x.id===id);
                if (e) { pnUsed += e.pn; break; }
            }
        });
        const hatsuData = {
            id: (hb.editingIdx !== undefined ? char.hatsus[hb.editingIdx].id : null) || ('hatsu_' + Date.now()),
            nome: hb.nome,
            descricao: hb.descricao,
            tipo: (hb.tipoA||'')+(hb.tipoB?'+'+hb.tipoB:''),
            // Tag P/M/E/B: P (padrão) é o valor de quem não escolheu nada.
            tag: hb.tag || 'P',
            // Dados exclusivos da tag M (Maldição).
            efeitosMaldicao: [].concat(hb.em || []),
            temporizador: hb.temporizador || '',
            maldicaoPositiva: !!hb.maldicaoPositiva,
            reqMaldicao: Object.assign({}, hb.reqMaldicao || {}),
            // Dados exclusivos das tags E (Exorcismo) e B (Besta).
            efeitosExorcismo: [].concat(hb.ex || []),
            bestaCategoria: hb.bestaCategoria || '',
            bestaManifestacao: hb.bestaManifestacao || '',
            efeitosBesta: [].concat(hb.be || []),
            bestaLendario: hb.bestaLendario || '',
            restricoes: [...hb.rg, ...hb.rc],
            beneficioChoices: {...(hb.beneficioChoices||{})},
            pureRestrictions: {...(hb.pureRestrictions||{})},
            specialChoices: {...(hb.specialChoices||{})},
            juramentoImutavelNivelBase: hb.juramentoImutavelNivelBase != null ? hb.juramentoImutavelNivelBase : null,
            efeitos: [...hb.eg, ...hb.ec],
            efeitoNiveis: {...(hb.efeitoNiveis||{})},
            // Só o P.N BASE consumido sai do pool do personagem. O P.N das restrições é
            // local a este Hatsu e, se sobrar, é desperdiçado — nunca volta para o pool.
            pnUsados: _usedFromBase5,
            nivel: char.level,
            classe: char.class,
            criadoEm: (hb.editingIdx !== undefined ? char.hatsus[hb.editingIdx].criadoEm : null) || new Date().toLocaleDateString('pt-BR')
        };
        if (hb.editingIdx !== undefined) {
            // rev. — o wizard só conhece os campos de "regras" do Hatsu (restrições/efeitos/etc.); campos
            // preenchidos fora dele (Ficha do Constructo, 5 Graus do 1º Hatsu, bônus de Talento) viviam
            // só no objeto antigo e eram apagados silenciosamente por essa substituição total. Preserva.
            const oldHatsu = char.hatsus[hb.editingIdx] || {};
            if (oldHatsu.constructo !== undefined) hatsuData.constructo = oldHatsu.constructo;
            // Preserva também as fichas das cópias extras ao editar o Hatsu.
            if (oldHatsu.constructos !== undefined) hatsuData.constructos = oldHatsu.constructos;
            if (oldHatsu.primeiroHatsuGraus !== undefined) hatsuData.primeiroHatsuGraus = oldHatsu.primeiroHatsuGraus;
            if (oldHatsu.bonusGraus !== undefined) hatsuData.bonusGraus = oldHatsu.bonusGraus;
            char.hatsus[hb.editingIdx] = hatsuData;
        } else {
            char.hatsus.push(hatsuData);
        }
        saveCharacter(char);
        state.hatsuBuilder = null;
        state.view = 'SHEET';
        state.activeTab = 'NEN';
        render();

        // Primeiro Hatsu — distribuição de 5 Graus de Potência
        const isFirstHatsu = hb.editingIdx === undefined && char.hatsus.length === 1;
        const genTier = char.genialidade;
        if (isFirstHatsu) {
            window._showPrimeiroHatsuModal(char, 0, hatsuData, genTier);
        }
        return;
    }
    hb.step++;
    // Sem a tag M, a etapa de Efeitos de Maldição não existe para este Hatsu.
    if (hb.step === 3 && (hb.tag || 'P') === 'P') hb.step++;
    hb.filterText = '';
    hb.filterStatus = 'todos';
    render();
};
window._hPrev = function() {
    const hb = state.hatsuBuilder; if (!hb || hb.step === 0) return;
    hb.step--;
    if (hb.step === 3 && (hb.tag || 'P') === 'P') hb.step--;
    render();
};
// Navegação direta entre as abas de efeitos (Maldição, Gerais, Categoria).
window._hIrParaEtapa = function (n) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (n === 3 && (hb.tag || 'P') === 'P') return;
    hb.step = n;
    hb.filterText = '';
    hb.filterStatus = 'todos';
    render();
};
// Re-render hatsu creator preserving scroll position of content area
function renderHatsuInPlace() {
    const app = document.getElementById('app');
    if (!app) return;
    if (state.view === 'HATSU_CREATOR') {
        const contentDiv = document.querySelector('.hatsu-creator-scroll');
        const scrollTop = contentDiv ? contentDiv.scrollTop : 0;
        renderHatsuCreator(app);
        if (scrollTop > 0) {
            requestAnimationFrame(() => {
                const newContentDiv = document.querySelector('.hatsu-creator-scroll');
                if (newContentDiv) newContentDiv.scrollTop = scrollTop;
            });
        }
    } else if (state.view === 'HATSU_DETAIL') {
        const container = document.querySelector('.hatsu-scroll-area') || app;
        const scrollTop = container ? container.scrollTop : 0;
        renderHatsuDetail(app);
        if (scrollTop > 0) {
            requestAnimationFrame(() => {
                const c = document.querySelector('.hatsu-scroll-area') || app;
                if (c) c.scrollTop = scrollTop;
            });
        }
    }
}

window._hToggleAccordion = function(key) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.openAccordions) hb.openAccordions = [];
    const idx = hb.openAccordions.indexOf(key);
    if (idx > -1) hb.openAccordions.splice(idx, 1);
    else hb.openAccordions.push(key);
    renderHatsuInPlace();
};
window._hRemoveDuplicateE = function(id, tipo) {
    const hb = state.hatsuBuilder; if (!hb) return;
    const arr = tipo === 'eg' ? hb.eg : hb.ec;
    const item = _hFindEfeitoDB(id);
    // Efeitos repetíveis: nunca remove cópias já rastreadas em hb.efeitoNiveis (compradas com
    // P.N normal por nível) — só cópias "extra" além dessas (compradas via extrema pura).
    if (window.isEfeitoRepetivel(item)) {
        const tracked = ((hb.efeitoNiveis||{})[id] || []).length;
        const total = arr.filter(x => x === id).length;
        if (total <= tracked) return; // não há cópia extra pra remover
    }
    // Remove last occurrence of id
    const lastIdx = arr.lastIndexOf(id);
    if (lastIdx === -1) return;
    arr.splice(lastIdx, 1);
    _hClampSpecialArray(hb, id, tipo);
    renderHatsuInPlace();
};

window._hAddDuplicateE = function(id, tipo, pn) {
    const hb = state.hatsuBuilder; if (!hb) return;
    // Apenas restrições EXTREMAS puras permitem comprar o mesmo efeito mais de uma vez
    const _extremePN = window.calcPNFromExtremeRestr ? window.calcPNFromExtremeRestr(hb) : 0;
    const _dupUsed = window.calcDuplicatePNUsed ? window.calcDuplicatePNUsed(hb) : 0;
    if (_extremePN <= 0 || _extremePN - _dupUsed < pn) return;
    const _itemForCap = _hFindEfeitoDB(id);
    if (_itemForCap && _itemForCap.maxUsos) {
        const _arrForCap = tipo === 'eg' ? hb.eg : hb.ec;
        if (_arrForCap.filter(x => x === id).length >= _itemForCap.maxUsos) return;
    }
    let used = 0;
    hb.eg.forEach(eid => { const e = window.HATSU_DB.efeitos_gerais.find(x=>x.id===eid); if(e) used+=e.pn; });
    hb.ec.forEach(eid => {
        for (const cat of Object.values(window.HATSU_DB.categorias||{})) {
            if (!cat || !cat.efeitos) continue;
            const e = cat.efeitos.find(x=>x.id===eid);
            if (e) { used += e.pn; break; }
        }
    });
    const _pnBaseAvail = window.calcPNDisponivelParaHatsu(state.currentChar, hb.editingIdx); const _pnBonus = window.calcPNBonusFromRestr(hb); const _pnBaseUsed = Math.max(0, used - _pnBonus); if (_pnBaseUsed + pn > _pnBaseAvail && used + pn > _pnBaseAvail + _pnBonus) return;
    const arr = tipo === 'eg' ? hb.eg : hb.ec;
    // Guarda final: efeitos de ESPECIALIZAÇÃO só para ESPECIALIZAÇÃO, MANIPULAÇÃO e MATERIALIZAÇÃO
    if (tipo === 'ec') {
        const _espCatDB2 = window.HATSU_DB && window.HATSU_DB.categorias['ESPECIALIZAÇÃO'];
        const _espEfIds2 = new Set((_espCatDB2 && _espCatDB2.efeitos || []).map(e => e.id));
        if (_espEfIds2.has(id)) {
            const _charCls2 = state.currentChar && state.currentChar.class;
            if (_charCls2 !== 'ESPECIALIZAÇÃO' && _charCls2 !== 'MANIPULAÇÃO' && _charCls2 !== 'MATERIALIZAÇÃO') return;
        }
    }
    const _beforeDup = window._hSnapshotGrauTotals(hb);
    arr.push(id);
    // rev.: não bloqueia mais a cópia extra — apenas avisa se isso ultrapassar o limite de Grau de
    // Potência do nível. O excedente simplesmente não conta na mecânica até o teto subir de nível.
    window._hCheckGrauLimiteENotify(hb, _beforeDup);
    renderHatsuInPlace();
};

window._hSetFilter = function(key, val) {
    const hb = state.hatsuBuilder; if (!hb) return;
    hb[key] = val;
    renderHatsuInPlace();
};
window._hSetFilterText = function(val) {
    const hb = state.hatsuBuilder; if (!hb) return;
    hb.filterText = val;
    renderHatsuInPlace();
};

window._hSetSpecialChoice = function(id, val) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.specialChoices) hb.specialChoices = {};
    const _beforeSC = window._hSnapshotGrauTotals(hb);
    hb.specialChoices[id] = val;
    // rev.: não bloqueia mais — apenas avisa se ultrapassar o limite de Grau de Potência do nível
    // (afeta principalmente eg1/eg9, que aplicam bônus em Alcance/Área)
    window._hCheckGrauLimiteENotify(hb, _beforeSC);
    renderHatsuInPlace();
};
// Liga/desliga uma restrição herdada dentro de um modo alternativo.
// Guarda a lista de restrições DESLIGADAS naquele modo (por nome).
// ── Aviso de alvos: buff no usuário + dano no inimigo ────────────────────────
// Um Hatsu pode ter efeitos que melhoram o PRÓPRIO usuário e efeitos que ferem um
// ALVO. Sem o efeito "Poder é Intenção", o sistema entende que tudo cai no mesmo
// alvo — o inimigo receberia o buff, ou o usuário levaria o próprio dano. O aviso
// aparece uma vez por sessão de criação, quando os dois tipos estão selecionados.
window._hAvisoAlvos = function () {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (hb._avisoAlvosVisto) return;
    const ids = [].concat(hb.eg || [], hb.ec || []);
    if (ids.indexOf('eg6') >= 0) return;           // já resolveu com Poder é Intenção
    const DANO = ['eg15'].concat(Object.keys(window.DANO_PROPRIO_MAP || {}));
    const temDano = ids.some(function (id) { return DANO.indexOf(id) >= 0; });
    const temOutro = ids.some(function (id) { return DANO.indexOf(id) < 0 && id !== 'eg6'; });
    if (!temDano || !temOutro) return;
    hb._avisoAlvosVisto = true;

    const tc = getComputedStyle(document.documentElement).getPropertyValue('--theme-color-hex').trim() || '#00ff9d';
    const ov = document.createElement('div');
    ov.id = 'aviso-alvos-overlay';
    ov.style.cssText = 'position:fixed;inset:0;background:#000000ee;display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px;font-family:Rajdhani,sans-serif';
    ov.innerHTML = '<div style="background:#0d1117;border:2px solid ' + tc + ';border-radius:20px;padding:20px;width:100%;max-width:380px;box-shadow:0 0 60px ' + tc + '44">'
        + '<div style="font-family:Orbitron,sans-serif;font-weight:900;font-size:12px;color:' + tc + ';text-transform:uppercase;letter-spacing:2px;margin-bottom:10px">🎯 Quantos alvos tem este Hatsu?</div>'
        + '<div style="font-size:11px;color:#d1d5db;line-height:1.6;margin-bottom:14px">'
        + 'Seu Hatsu funciona com buff no usuário + dano em um alvo? Escolha o efeito '
        + '<b style="color:' + tc + '">Poder é Intenção</b> para detalhar isso de forma adequada, '
        + 'caso contrário o mesmo alvo recebe todos os efeitos.'
        + '</div>'
        + '<button id="aviso-alvos-ok" style="width:100%;padding:11px;border-radius:10px;background:' + tc + ';border:none;color:#000;font-family:Orbitron,sans-serif;font-weight:900;font-size:10px;text-transform:uppercase;cursor:pointer;letter-spacing:1px">Entendido</button>'
        + '</div>';
    document.body.appendChild(ov);
    document.getElementById('aviso-alvos-ok').onclick = function () { ov.remove(); };
};

// ── Tag do Hatsu (P/M/E/B) ───────────────────────────────────────────────────
// Trocar para M, E ou B verifica a trava de 2 Hatsus NO TOTAL antes de aceitar.
// A contagem considera os Hatsus já salvos no personagem; o que está sendo criado
// agora ainda não está na lista, então ele mesmo já ocupa a segunda vaga.
// P.N investido EM EFEITOS neste Hatsu — base do limiar dos efeitos de Maldição.
// Soma o custo dos efeitos escolhidos (gerais, de categoria e de maldição). P.N que vem
// de restrição NÃO entra: é justamente o que impede destravar maldição forte de graça.
// ── Validador dos requisitos da Maldição ─────────────────────────────────────
// Checa o que JÁ foi selecionado nas outras etapas; não cria pickers próprios.
// Requisitos 1 a 4 são detectados; 5 e 6 são declarados pelo jogador, porque
// "consequência" e "forma de sair" dependem da narrativa. Um mesmo item pode
// cumprir mais de um requisito: nada é consumido.
// Quando há mais de um candidato, o jogador escolhe qual cumpre aquele requisito.
window.calcRequisitosMaldicao = function (hb) {
    const M = (window.MALDICAO_DB || {});
    const mapa = M.mapa || {};
    const D = window.HATSU_DB || {};
    const rg = D.restricoes_gerais || {};

    // Catálogo achatado, para traduzir id em nome e peso.
    const todasR = [];
    ['leves','moderadas','pesadas','variaveis','extremas'].forEach(function (g) {
        (rg[g] || []).forEach(function (r) { todasR.push({ id: r.id, nome: r.nome, peso: g }); });
    });
    Object.keys(D.categorias || {}).forEach(function (k) {
        if (k === 'CONJURAÇÃO') return;
        (D.categorias[k].restricoes || []).forEach(function (r) {
            todasR.push({ id: r.id, nome: r.nome, peso: (r.peso || 'categoria') + 's' });
        });
    });
    const todosE = [].concat(D.efeitos_gerais || []);
    Object.keys(D.categorias || {}).forEach(function (k) {
        if (k === 'CONJURAÇÃO') return;
        (D.categorias[k].efeitos || []).forEach(function (e) { todosE.push(e); });
    });

    const selR = [].concat(hb.rg || [], hb.rc || []);
    const selE = [].concat(hb.eg || [], hb.ec || []);
    const nomeR = function (id) { const r = todasR.find(function (x) { return x.id === id; }); return r ? r.nome : id; };
    const nomeE = function (id) { const e = todosE.find(function (x) { return x.id === id; }); return e ? e.nome : id; };
    const pesoR = function (id) { const r = todasR.find(function (x) { return x.id === id; }); return r ? r.peso : ''; };

    const esc = hb.reqMaldicao || {};
    const out = [];

    // Req 1 — uma Pesada OU três inferiores (leve/moderada)
    const pesadas = selR.filter(function (id) { return pesoR(id) === 'pesadas'; });
    const inferiores = selR.filter(function (id) { return pesoR(id) === 'leves' || pesoR(id) === 'moderadas'; });
    out.push({
        n: 1,
        texto: 'Uma Restrição Pesada ou três de peso inferior',
        ok: pesadas.length >= 1 || inferiores.length >= 3,
        candidatos: pesadas.concat(inferiores).map(function (id) { return { id: id, nome: nomeR(id) }; }),
        detalhe: pesadas.length >= 1
            ? ('Pesada: ' + pesadas.map(nomeR).join(', '))
            : (inferiores.length + ' de 3 inferiores'),
        auto: true,
    });

    // Req 2 — restrição de gatilho
    const cand2 = selR.filter(function (id) { return (mapa.req2 || []).indexOf(id) >= 0; });
    out.push({
        n: 2, texto: 'Restrição de gatilho (toque, contrato, limitação de alvos ou explicar o Hatsu)',
        ok: cand2.length >= 1,
        candidatos: cand2.map(function (id) { return { id: id, nome: nomeR(id) }; }),
        escolhido: esc.req2 || (cand2.length === 1 ? cand2[0] : ''),
        precisaEscolher: cand2.length > 1,
    });

    // Req 3 — efeito da lista fechada
    const cand3 = selE.filter(function (id) { return (mapa.req3 || []).indexOf(id) >= 0; });
    out.push({
        n: 3, texto: 'Um efeito de Materialização, Emissão ou Manipulação da lista da Maldição',
        ok: cand3.length >= 1,
        candidatos: cand3.map(function (id) { return { id: id, nome: nomeE(id) }; }),
        escolhido: esc.req3 || (cand3.length === 1 ? cand3[0] : ''),
        precisaEscolher: cand3.length > 1,
    });

    // Req 4 — temporizador
    const tp = ((M.temporizadores) || []).find(function (x) { return x.id === hb.temporizador; });
    out.push({
        n: 4, texto: 'Definir um Temporizador',
        ok: !!tp, detalhe: tp ? tp.nome : 'nenhum escolhido', auto: true, candidatos: [],
    });

    // Req 5 e 6 — declarados pelo jogador entre tudo que está selecionado
    const todosSel = selR.map(function (id) { return { id: id, nome: nomeR(id) }; })
        .concat(selE.map(function (id) { return { id: id, nome: nomeE(id) }; }));
    out.push({
        n: 5, texto: 'Uma Restrição/Efeito como CONSEQUÊNCIA por cumprir ou descumprir a imposição',
        ok: !!esc.req5, candidatos: todosSel, escolhido: esc.req5 || '', precisaEscolher: true,
    });
    out.push({
        n: 6, texto: 'Uma forma de NÃO RECEBER ou SAIR da maldição sem ser por Exorcismo',
        ok: !!esc.req6, candidatos: todosSel, escolhido: esc.req6 || '', precisaEscolher: true,
    });

    // ── Requisitos extras da Maldição Positiva ──────────────────────────────────
    if (hb.maldicaoPositiva) {
        // Req 7 — teto de +3 Graus de Potência em qualquer característica. Dá para
        // conferir de verdade: somamos os graus por característica do Hatsu.
        let maiorGrau = 0, ondeGrau = '';
        if (window.calcGrausPotenciaPorCaracteristica) {
            const fake = {
                restricoes: selR, efeitos: selE,
                specialChoices: hb.specialChoices || {}, beneficioChoices: hb.beneficioChoices || {},
                pureRestrictions: hb.pureRestrictions || {}, classe: (state.currentChar || {}).class,
                nivel: (state.currentChar || {}).level || 1,
            };
            const tot = window.calcGrausPotenciaPorCaracteristica(fake, (state.currentChar || {}).level);
            Object.keys(tot).forEach(function (k) { if (tot[k] > maiorGrau) { maiorGrau = tot[k]; ondeGrau = k; } });
        }
        out.push({
            n: 7, texto: 'Bônus máximo de +3 Graus de Potência em qualquer característica',
            ok: maiorGrau <= 3, auto: true, candidatos: [],
            detalhe: maiorGrau > 3 ? ('Excedido: ' + maiorGrau + ' em ' + ondeGrau + ' (máximo 3)') : ('Maior valor atual: ' + maiorGrau + ' de 3'),
        });
        // Req 8 — regra de mesa, não dá para verificar no app: é um aceite do jogador.
        out.push({
            n: 8, texto: 'Desmaiar com o Hatsu ativo ou ser Selado bloqueia o efeito e exige novo ritual',
            ok: !!esc.req8, auto: true, candidatos: [],
            detalhe: esc.req8 ? 'Aceito' : 'Regra de mesa — marque para confirmar que está ciente',
            aceite: true,
        });
    }

    return { itens: out, cumpridos: out.filter(function (r) { return r.ok; }).length, total: out.length };
};

// ── Setters de Exorcismo e Besta ─────────────────────────────────────────────
window._hToggleExorcismo = function (id) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!Array.isArray(hb.ex)) hb.ex = [];
    const i = hb.ex.indexOf(id);
    if (i >= 0) hb.ex.splice(i, 1); else hb.ex.push(id);
    renderHatsuInPlace();
};

// Categoria da Besta: 1d6 entre as seis, com chance igual. É independente da
// categoria do usuário — a Besta pode ser de qualquer uma.
window._hRolarCategoriaBesta = function () {
    const hb = state.hatsuBuilder; if (!hb) return;
    const cats = ((window.BESTA_DB || {}).categorias) || [];
    if (!cats.length) return;
    const d6 = Math.floor(Math.random() * cats.length);
    hb.bestaCategoria = cats[d6];
    // Trocar de categoria invalida os efeitos favoráveis da categoria anterior.
    hb.be = (hb.be || []).filter(function (id) {
        const ef = ((window.BESTA_DB || {}).favoraveis || []).find(function (x) { return x.id === id; });
        return !ef || ef.cat === hb.bestaCategoria;
    });
    renderHatsuInPlace();
};

window._hSetManifestacao = function (m) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (hb.bestaManifestacao !== m) hb.be = []; // A e B têm listas diferentes
    hb.bestaManifestacao = m;
    renderHatsuInPlace();
};

window._hToggleBesta = function (id) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!Array.isArray(hb.be)) hb.be = [];
    const i = hb.be.indexOf(id);
    if (i >= 0) hb.be.splice(i, 1); else hb.be.push(id);
    renderHatsuInPlace();
};

// Só um Efeito Lendário por Besta. Clicar no já escolhido desmarca.
window._hSetLendario = function (id) {
    const hb = state.hatsuBuilder; if (!hb) return;
    hb.bestaLendario = (hb.bestaLendario === id) ? '' : id;
    renderHatsuInPlace();
};

window._hToggleMaldicaoPositiva = function () {
    const hb = state.hatsuBuilder; if (!hb) return;
    hb.maldicaoPositiva = !hb.maldicaoPositiva;
    if (!hb.maldicaoPositiva && hb.reqMaldicao) delete hb.reqMaldicao.req8;
    renderHatsuInPlace();
};

window._hExplicarPositiva = function () {
    alert('Maldição Positiva\n\n'
        + 'A maldição comum IMPÕE algo ruim ao alvo: condições, restrições no Hatsu dele, '
        + 'Zetsu forçado.\n\n'
        + 'A positiva usa a mesma estrutura para ABENÇOAR — o alvo recebe um benefício, e não '
        + 'uma punição. Continua precisando de gatilho, temporizador, consequência e forma de sair.\n\n'
        + 'Em troca, ganha dois limites:\n'
        + '• O bônus não passa de +3 Graus de Potência em nenhuma característica.\n'
        + '• Desmaiar com o Hatsu ativo ou ser Selado bloqueia o efeito, exigindo novo ritual.');
};

window._hSetReqMaldicao = function (n, id) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.reqMaldicao) hb.reqMaldicao = {};
    hb.reqMaldicao['req' + n] = id;
    document.getElementById('req-mal-overlay')?.remove();
    renderHatsuInPlace();
};

// Pop-up de desambiguação: aparece quando mais de um item elegível pode cumprir
// o requisito, ou quando o requisito é uma declaração (5 e 6).
window._hAbrirEscolhaReq = function (n) {
    const hb = state.hatsuBuilder; if (!hb) return;
    const r = (window.calcRequisitosMaldicao(hb).itens || []).find(function (x) { return x.n === n; });
    if (!r || !r.candidatos.length) {
        alert('Nenhum item elegível selecionado ainda para o requisito ' + n + '.\n\nEscolha restrições e efeitos nas etapas anteriores.');
        return;
    }
    const ov = document.createElement('div');
    ov.id = 'req-mal-overlay';
    ov.style.cssText = 'position:fixed;inset:0;background:#000000ee;display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px;font-family:Rajdhani,sans-serif';
    ov.innerHTML = '<div style="background:#0d1117;border:2px solid #a855f7;border-radius:20px;padding:18px;width:100%;max-width:400px;max-height:80vh;overflow-y:auto">'
        + '<div style="font-family:Orbitron,sans-serif;font-weight:900;font-size:11px;color:#c084fc;text-transform:uppercase;letter-spacing:2px;margin-bottom:6px">Requisito ' + n + '</div>'
        + '<div style="font-size:10px;color:#9ca3af;line-height:1.5;margin-bottom:12px">' + r.texto + '</div>'
        + '<div style="font-size:9px;color:#6b7280;margin-bottom:8px">Qual item cumpre este requisito? O mesmo item pode cumprir mais de um.</div>'
        + r.candidatos.map(function (c) {
            const sel = r.escolhido === c.id;
            return '<div onclick="window._hSetReqMaldicao(' + n + ',\'' + c.id + '\')" style="background:#111827;border:1px solid '
                + (sel ? '#a855f788' : '#1f2937') + ';border-radius:10px;padding:10px 12px;margin-bottom:6px;cursor:pointer;font-size:10px;color:'
                + (sel ? '#c084fc' : '#d1d5db') + ';font-weight:700">' + (sel ? '✓ ' : '') + c.nome + '</div>';
        }).join('')
        + '<button onclick="document.getElementById(\'req-mal-overlay\').remove()" style="width:100%;margin-top:8px;padding:10px;border-radius:10px;background:#1f2937;border:1px solid #374151;color:#9ca3af;font-family:Orbitron,sans-serif;font-weight:900;font-size:9px;text-transform:uppercase;cursor:pointer">Fechar</button>'
        + '</div>';
    document.body.appendChild(ov);
};

window.calcPNInvestidoEmEfeitos = function (hb) {
    if (!hb) return 0;
    const D = window.HATSU_DB || {};
    const todos = [].concat(D.efeitos_gerais || []);
    Object.keys(D.categorias || {}).forEach(function (k) {
        if (k === 'CONJURAÇÃO') return;
        (D.categorias[k].efeitos || []).forEach(function (e) { todos.push(e); });
    });
    let total = 0;
    [].concat(hb.eg || [], hb.ec || []).forEach(function (id) {
        const ef = todos.find(function (e) { return e.id === id; });
        total += ef ? (parseInt(ef.pn) || 0) : 0;
    });
    // Efeitos de maldição custam 1 P.N cada e também contam como investimento.
    total += (hb.em || []).length;
    return total;
};

window._hToggleMaldicao = function (id) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!Array.isArray(hb.em)) hb.em = [];
    const i = hb.em.indexOf(id);
    if (i >= 0) hb.em.splice(i, 1);
    else {
        const ef = ((window.MALDICAO_DB || {}).efeitos || []).find(function (x) { return x.id === id; });
        if (!ef) return;
        if (window.calcPNInvestidoEmEfeitos(hb) < ef.limiar) return;
        hb.em.push(id);
    }
    renderHatsuInPlace();
};

window._hSetTemporizador = function (id) {
    const hb = state.hatsuBuilder; if (!hb) return;
    hb.temporizador = (hb.temporizador === id) ? '' : id;
    renderHatsuInPlace();
};

window._hSetTag = function (tagId) {
    const hb = state.hatsuBuilder; if (!hb) return;
    const def = (window.HATSU_TAGS || []).find(function (x) { return x.id === tagId; });
    if (!def) return;

    if (def.limite2) {
        const char = state.currentChar || {};
        const jaExistentes = (char.hatsus || []).length;
        // Editando um Hatsu existente, ele não conta duas vezes.
        // O builder grava o índice em editingIdx (ver openHatsuEdit em js/init.js).
        // Eu havia escrito editIdx, então ao EDITAR o próprio Hatsu era contado duas vezes
        // e a trava disparava com só um Hatsu existente.
        const editando = hb.editingIdx != null && hb.editingIdx >= 0;
        const totalComEste = editando ? jaExistentes : jaExistentes + 1;
        if (totalComEste > 2) {
            alert('🏷 ' + def.nome + '\n\n' + (window.HATSU_TAG_AVISO || ''));
            return;
        }
    }
    hb.tag = tagId;
    // A aba de efeitos de Maldição só existe com a tag M; sair dela volta para Gerais.
    if (tagId !== 'M' && hb.efTab === 'maldicao') hb.efTab = 'gerais';
    renderHatsuInPlace();
};

// ── ri_e30: escolhe uma opção de Potencial Liberado para um P.N ──────────────
// Avisa quando a opção escolhida já foi comprada E não melhora com recompra —
// o jogador estaria gastando um P.N em nada. O aviso não bloqueia: pode ser
// escolha deliberada (um mestre liberando, ou um ajuste em andamento).
window._hEscolherPotencialLiberado = function (chave, id) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.specialChoices) hb.specialChoices = {};
    if (id) {
        const obj = window.potencialLiberadoPorId ? window.potencialLiberadoPorId(id) : null;
        if (obj && !window.potencialLiberadoMelhora(obj)) {
            // Conta as OUTRAS compras que já apontam para esta mesma opção.
            const total = [].concat(hb.eg || [], hb.ec || []).filter(function (x) { return x === 'ri_e30'; }).length;
            let jaTem = 0;
            for (let i = 0; i < total; i++) {
                const k = window.chavePotencialLiberado(i);
                if (k !== chave && hb.specialChoices[k] === id) jaTem++;
            }
            if (jaTem > 0) {
                alert('Potencial Liberado — sem melhoria\n\n"' + window.rotuloPotencialLiberado(obj)
                    + '" não tem valor numérico, então comprar de novo NÃO aumenta nada.\n\n'
                    + obj.efeito + '\n\nEste P.N seria gasto sem efeito. Considere outra opção da tabela.');
            }
        }
    }
    hb.specialChoices[chave] = id;
    renderHatsuInPlace();
};

window._hToggleModoRestricao = function(chave, nomeRestricao) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.specialChoices) hb.specialChoices = {};
    const atual = Array.isArray(hb.specialChoices[chave]) ? hb.specialChoices[chave].slice() : [];
    const i = atual.indexOf(nomeRestricao);
    if (i >= 0) atual.splice(i, 1); else atual.push(nomeRestricao);
    hb.specialChoices[chave] = atual;
    renderHatsuInPlace();
};
/* ─────────── Local/Condição Específica (rg_p8): cópias e o "@" ───────────
   A restrição é a única repetível, uma compra por condição. As cópias são entradas
   DUPLICADAS em hb.rg, e não `rg_p8#1`: 89 pontos do projeto leem essas listas e
   procuram o id no banco de restrições, e um `rg_p8#1` não seria encontrado em
   nenhum deles — o P.N e o peso da cópia sumiriam da conta. Duplicata simples é
   invisível para todos eles. É o mesmo desenho que o `re_e2` já usa para efeitos.
   `rg_p8` não tem campo `peso`, então cai no default 'leve': duplicar não mexe em
   numPesadas nem em hasExtrema. Conferido antes de escolher este caminho. */
window._hNomesDoHatsu = function (hb) {
    if (!hb) return [];
    const db = [];
    const g = window.HATSU_DB || {};
    (((g.geral || {}).efeitos) || []).forEach(function (e) { db.push(e); });
    (((g.geral || {}).restricoes) || []).forEach(function (r) { db.push(r); });
    Object.values(g.categorias || {}).forEach(function (c) {
        ((c || {}).efeitos || []).forEach(function (e) { db.push(e); });
        ((c || {}).restricoes || []).forEach(function (r) { db.push(r); });
    });
    const ids = [].concat(hb.eg || [], hb.ec || [], hb.rg || [], hb.rc || []);
    const out = [];
    ids.forEach(function (id) {
        if (id === 'rg_p8') return;                  // não se vincula a si mesma
        const it = db.filter(function (x) { return x.id === id; })[0];
        if (it && it.nome && out.indexOf(it.nome) < 0) out.push(it.nome);
    });
    return out;
};
window._hRgP8Add = function () {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!Array.isArray(hb.rg)) hb.rg = [];
    if (hb.rg.indexOf('rg_p8') < 0) return;          // só repete o que já foi comprado
    hb.rg.push('rg_p8');
    renderHatsuInPlace();
};
window._hRgP8Del = function () {
    const hb = state.hatsuBuilder; if (!hb) return;
    const n = (hb.rg || []).filter(function (x) { return x === 'rg_p8'; }).length;
    if (n <= 1) return;                              // a última sai pelo toggle da restrição
    hb.rg.splice(hb.rg.lastIndexOf('rg_p8'), 1);
    // O texto da cópia removida vai junto: deixá-lo ressuscitaria numa recompra.
    if (hb.specialChoices) delete hb.specialChoices[window.chaveCopia('rg_p8', n - 1)];
    renderHatsuInPlace();
};
window._hRgP8Mencao = function (i, nome) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.specialChoices) hb.specialChoices = {};
    const k = window.chaveCopia('rg_p8', i);
    const atual = String(hb.specialChoices[k] || '');
    const marca = '@' + nome;
    if (atual.indexOf(marca) >= 0) return;           // não duplica o mesmo vínculo
    hb.specialChoices[k] = (atual ? atual.replace(/\s*$/, '') + ' ' : '') + marca;
    renderHatsuInPlace();
};
window._hSetSpecialText = function(id, val) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.specialChoices) hb.specialChoices = {};
    hb.specialChoices[id] = val;
    // Don't re-render on every keystroke — just store
};

// eg3 (Condição Perigosa): cada cópia comprada do efeito é 1 "ponto" — usado pra uma condição
// nova (1ª rodada) ou +1 rodada numa condição já escolhida. hb.specialChoices['eg3'] guarda a
// lista flat de condições, na ordem em que os pontos foram gastos.
window._hEg3AddPonto = function(condicao) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.specialChoices) hb.specialChoices = {};
    let arr = hb.specialChoices['eg3'];
    if (!Array.isArray(arr)) arr = arr ? [arr] : [];
    const totalCopiasEg3 = (hb.eg||[]).filter(x => x === 'eg3').length;
    if (arr.length >= totalCopiasEg3) return; // sem rodadas livres pra gastar
    arr.push(condicao);
    hb.specialChoices['eg3'] = arr;
    renderHatsuInPlace();
};
window._hEg3RemovePonto = function(condicao) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.specialChoices) hb.specialChoices = {};
    let arr = hb.specialChoices['eg3'];
    if (!Array.isArray(arr)) arr = arr ? [arr] : [];
    const idx = arr.lastIndexOf(condicao);
    if (idx === -1) return;
    arr.splice(idx, 1);
    hb.specialChoices['eg3'] = arr;
    renderHatsuInPlace();
};

// rt_e4/rt_e5: escolhe até TRANSMUTACAO_MAX_ELEMENTOS elementos/propriedades (gratuito) + 1
// sub-efeito da progressão (de qualquer elemento escolhido) por cópia comprada do efeito.
// hb.specialChoices[itemId+'_elementos'] guarda os elementos escolhidos (array, máx. 2);
// hb.specialChoices[itemId] guarda a lista flat de escolhas {elemento, nome}, 1 por cópia.
const TRANSMUTACAO_MAX_ELEMENTOS = 2;

// Lê os elementos/propriedades escolhidos para rt_e4/rt_e5, migrando formatos antigos:
// - specialChoices[itemId+'_elemento'] (string única, versão anterior) → elementos: [essa string]
// - specialChoices[itemId] como array de strings simples (nome do sub-efeito, sem saber o elemento)
//   → assume que pertencem ao 1º (e único, na época) elemento escolhido
function _hGetTransmutacaoElementos(hb, itemId) {
    const specialChoices = hb.specialChoices || {};
    const elementosKey = itemId + '_elementos';
    let elementos = specialChoices[elementosKey];
    if (!Array.isArray(elementos)) {
        const legacyElemento = specialChoices[itemId + '_elemento'];
        elementos = legacyElemento ? [legacyElemento] : [];
        specialChoices[elementosKey] = elementos;
    }
    let escolhas = specialChoices[itemId];
    if (!Array.isArray(escolhas)) escolhas = [];
    // Migra escolhas antigas (strings simples) para o formato {elemento, nome}
    escolhas = escolhas.map(e => {
        if (typeof e === 'string') return { elemento: elementos[0] || '', nome: e };
        return e;
    });
    specialChoices[itemId] = escolhas;
    return { elementos, escolhas };
}

function _hBuildTransmutacaoProgressaoHtml(itemId, dbList, color, totalCopies, charLevel, hb, tituloElemento) {
    if (!hb.specialChoices) hb.specialChoices = {};
    const { elementos, escolhas } = _hGetTransmutacaoElementos(hb, itemId);
    const pontosUsados = escolhas.length;
    const pontosRestantes = Math.max(0, totalCopies - pontosUsados);

    const elementButtons = dbList.map(o => {
        const active = elementos.includes(o.id);
        const cheio = !active && elementos.length >= TRANSMUTACAO_MAX_ELEMENTOS;
        return `<button onclick="event.stopPropagation();${cheio ? 'void(0)' : `window._hToggleTransmutacaoElemento('${itemId}','${o.id}')`}"
            style="padding:5px 8px;border-radius:7px;font-size:8px;font-weight:900;cursor:${cheio ? 'not-allowed' : 'pointer'};opacity:${cheio ? 0.4 : 1};border:1.5px solid ${active?o.cor:color+'33'};background:${active?o.cor+'22':'transparent'};color:${active?o.cor:'#9ca3af'};transition:all .15s">
            ${o.icon} ${o.nome}</button>`;
    }).join('');

    const blocosHtml = elementos.map(elId => {
        const sel = dbList.find(o => o.id === elId);
        if (!sel) return '';
        const escolhidos = sel.progressao.filter(p => escolhas.some(e => e.elemento === elId && e.nome === p.nome));
        const disponiveis = sel.progressao.filter(p => !escolhas.some(e => e.elemento === elId && e.nome === p.nome));

        const escolhidosHtml = escolhidos.map(p => `<div style="display:flex;align-items:center;gap:6px;margin-bottom:5px;padding:6px 8px;background:${sel.cor}18;border-radius:7px">
            <div style="flex:1"><span style="font-size:8px;font-weight:900;color:${sel.cor}">Nv${p.nivel} · ${p.nome}</span>${window.notaIconeProgressao ? window.notaIconeProgressao(elId, p.nome) : ''}
            <div style="font-size:7px;color:#9ca3af">${p.desc}</div></div>
            <button onclick="event.stopPropagation();window._hRemoveTransmutacaoEscolha('${itemId}','${elId}','${p.nome.replace(/'/g,"\\'")}')"
                style="width:20px;height:20px;border-radius:5px;background:#1f2937;border:1px solid #374151;color:#f87171;font-size:12px;font-weight:900;cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center;line-height:1">×</button>
        </div>`).join('');

        const disponiveisHtml = disponiveis.map(p => {
            const bloqueado = charLevel < p.nivel;
            const canPick = !bloqueado && pontosRestantes > 0;
            const onclick = bloqueado
                ? `event.stopPropagation();alert('❌ Requisito não atendido\\n\\nNível ${p.nivel} (você está no Nível ${charLevel})')`
                : (canPick ? `event.stopPropagation();window._hAddTransmutacaoEscolha('${itemId}','${elId}','${p.nome.replace(/'/g,"\\'")}')` : 'event.stopPropagation()');
            return `<div onclick="${onclick}" style="display:flex;align-items:center;gap:6px;margin-bottom:5px;padding:6px 8px;background:#0f1117;border:1px solid ${bloqueado?'#ef444433':'#1f2937'};border-radius:7px;cursor:${bloqueado?'pointer':(canPick?'pointer':'not-allowed')};opacity:${bloqueado?0.5:(canPick?1:0.4)}">
                <div style="flex:1"><span style="font-size:8px;font-weight:900;color:${bloqueado?'#f87171':'#d1d5db'}">Nv${p.nivel} · ${p.nome}</span>${window.notaIconeProgressao ? window.notaIconeProgressao(elId, p.nome) : ''}
                <div style="font-size:7px;color:#6b7280">${p.desc}</div></div>
                ${bloqueado ? `<span style="font-size:7px;font-weight:900;padding:1px 5px;border-radius:4px;background:#ef444422;color:#f87171;flex-shrink:0">❌ REQ</span>` : ''}
            </div>`;
        }).join('');

        return `<div style="background:#060d1a;border:1px solid ${sel.cor}44;border-radius:8px;padding:10px;margin-bottom:8px">
            <div style="font-size:9px;font-weight:900;color:${sel.cor};margin-bottom:4px">${sel.icon} ${sel.nome}</div>
            <div style="font-size:8px;color:#9ca3af;margin-bottom:8px">${sel.efeito}</div>
            ${escolhidosHtml || '<div style="font-size:8px;color:#f87171;margin-bottom:6px">⚠ Nenhum sub-efeito escolhido ainda</div>'}
            <div style="font-size:7px;font-weight:700;color:#4b5563;text-transform:uppercase;letter-spacing:1px;margin:8px 0 4px">
                ${pontosRestantes>0 ? 'Escolha um sub-efeito disponível:' : 'Sem vagas — compre o efeito de novo em outro nível'}
            </div>
            ${disponiveisHtml}
        </div>`;
    }).join('');

    return `<div style="margin-top:8px;background:#0a0f1a;border:1px solid ${color}33;border-radius:10px;padding:10px" onclick="event.stopPropagation()">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px">
            <div style="font-size:8px;font-weight:900;color:${color};text-transform:uppercase;letter-spacing:1px">${tituloElemento}</div>
            <span style="margin-left:auto;font-size:8px;font-weight:700;color:#6b7280">${elementos.length}/${TRANSMUTACAO_MAX_ELEMENTOS} elementos</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px">${elementButtons}</div>
        ${elementos.length === 0 ? '<div style="font-size:8px;color:#f87171">⚠ Escolha uma opção para continuar</div>' : ''}
        ${blocosHtml}
        ${elementos.length > 0 ? `<div style="font-size:8px;color:#6b7280;text-align:right">Sub-efeitos: ${pontosUsados}/${totalCopies}</div>` : ''}
    </div>`;
}
window._hBuildTransmutacaoProgressaoHtml = _hBuildTransmutacaoProgressaoHtml;

window._hToggleTransmutacaoElemento = function(itemId, elementoId) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.specialChoices) hb.specialChoices = {};
    const { elementos, escolhas } = _hGetTransmutacaoElementos(hb, itemId);
    const idx = elementos.indexOf(elementoId);
    if (idx > -1) {
        // Desmarcar remove o elemento E todas as escolhas de sub-efeito feitas nele
        elementos.splice(idx, 1);
        hb.specialChoices[itemId] = escolhas.filter(e => e.elemento !== elementoId);
    } else {
        if (elementos.length >= TRANSMUTACAO_MAX_ELEMENTOS) return;
        elementos.push(elementoId);
        if (elementos.length === TRANSMUTACAO_MAX_ELEMENTOS && window._showXpToast) {
            window._showXpToast(`⚡ Seu Hatsu agora possui ${TRANSMUTACAO_MAX_ELEMENTOS} elementos. Esse é o limite máximo de transmutação.`);
        }
    }
    hb.specialChoices[itemId + '_elementos'] = elementos;
    renderHatsuInPlace();
};
window._hAddTransmutacaoEscolha = function(itemId, elementoId, nome) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.specialChoices) hb.specialChoices = {};
    const { escolhas } = _hGetTransmutacaoElementos(hb, itemId);
    const tipo = itemId.startsWith('eg') ? 'eg' : 'ec';
    const totalCopias = ((tipo === 'eg' ? hb.eg : hb.ec) || []).filter(x => x === itemId).length;
    if (escolhas.length >= totalCopias || escolhas.some(e => e.elemento === elementoId && e.nome === nome)) return;
    escolhas.push({ elemento: elementoId, nome });
    hb.specialChoices[itemId] = escolhas;
    renderHatsuInPlace();
};
window._hRemoveTransmutacaoEscolha = function(itemId, elementoId, nome) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.specialChoices) hb.specialChoices = {};
    const { escolhas } = _hGetTransmutacaoElementos(hb, itemId);
    const idx = escolhas.findIndex(e => e.elemento === elementoId && e.nome === nome);
    if (idx === -1) return;
    escolhas.splice(idx, 1);
    hb.specialChoices[itemId] = escolhas;
    renderHatsuInPlace();
};

window._hShowDanoInfo = function(idx, btn) {
    var popId = '_dano_info_popup';
    var existing = document.getElementById(popId);
    if (existing) { if (existing.dataset.for == idx) { existing.remove(); return; } existing.remove(); }
    var lines = (window._HATSU_DANO_INFO || {})[idx];
    if (!lines || !lines.length) return;
    var pop = document.createElement('div');
    pop.id = popId;
    pop.dataset.for = String(idx);
    pop.style.cssText = 'position:fixed;z-index:99999;background:#0f172a;border:1px solid #1f2937;border-radius:12px;padding:14px 16px;min-width:230px;box-shadow:0 8px 32px #000c;font-size:11px;pointer-events:auto';
    pop.innerHTML = '<div style="font-weight:900;color:#e5e7eb;margin-bottom:10px;font-size:9px;letter-spacing:1.5px;text-transform:uppercase">📍 Cálculo do Dano</div>'
        + lines.map(function(l){
            if (l.type === 'diceTable') {
                var tbl = l.table;
                var showUntil = Math.min(tbl.length - 1, l.tblFinal + 3);
                var chips = '';
                for (var i = 0; i <= showUntil; i++) {
                    var isFinal = i === l.tblFinal;
                    var isAfterDado = i === l.tblAfterDado && l.tblAfterDado !== l.tblStart;
                    var isStart = i === l.tblStart;
                    var isPath = i > l.tblStart && i < l.tblFinal && i !== l.tblAfterDado;
                    var bg, color, border, fw, extraStyle = '';
                    if (isFinal)         { bg='#ef4444';    color='#000';    border='#ef4444'; fw='900'; extraStyle='box-shadow:0 0 8px #ef444488;'; }
                    else if (isAfterDado){ bg='#fbbf2418';  color='#fbbf24'; border='#fbbf24'; fw='700'; }
                    else if (isStart)    { bg='#1f2937';    color='#9ca3af'; border='#374151'; fw='700'; }
                    else if (isPath)     { bg='#ef444412';  color='#f87171'; border='#ef444430'; fw='600'; }
                    else                 { bg='transparent';color='#2d3748'; border='transparent'; fw='400'; }
                    chips += '<div style="padding:3px 6px;border-radius:4px;background:'+bg+';border:1px solid '+border+';font-family:\'Orbitron\',sans-serif;font-weight:'+fw+';font-size:8px;color:'+color+';white-space:nowrap;'+extraStyle+'">'+tbl[i]+'</div>';
                }
                var moreCount = tbl.length - 1 - showUntil;
                var moreHtml = moreCount > 0 ? '<div style="font-size:8px;color:#374151;align-self:center;white-space:nowrap">+'+moreCount+' …</div>' : '';
                return '<div style="margin-top:10px;padding-top:10px;border-top:1px solid #1f2937">'
                    + '<div style="font-size:8px;color:#6b7280;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">📊 Progressão dos dados</div>'
                    + '<div style="display:flex;flex-wrap:wrap;gap:3px;align-items:center">'+chips+moreHtml+'</div>'
                    + '<div style="display:flex;gap:10px;margin-top:7px;flex-wrap:wrap">'
                    + '<span style="font-size:8px;color:#9ca3af">■ base</span>'
                    + (l.tblAfterDado !== l.tblStart ? '<span style="font-size:8px;color:#fbbf24">■ após dado</span>' : '')
                    + (l.tblFinal > l.tblAfterDado ? '<span style="font-size:8px;color:#f87171">■ graus</span>' : '')
                    + '<span style="font-size:8px;color:#ef4444">■ final</span>'
                    + '</div>'
                    + '</div>';
            }
            return '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:14px;margin-bottom:5px'+(l.i?';opacity:.75':'')+'">'
                + '<span style="color:#6b7280;white-space:nowrap">'+l.l+'</span>'
                + '<span style="color:'+l.c+';font-weight:'+(l.b?'900':'600')+';font-family:'+(l.b?"'Orbitron',sans-serif":'inherit')+'">'+l.v+'</span>'
                + '</div>';
        }).join('')
        + '<div onclick="document.getElementById(\''+popId+'\').remove()" style="margin-top:10px;font-size:8px;color:#4b5563;cursor:pointer;text-align:right;padding-top:6px;border-top:1px solid #1f2937">✕ fechar</div>';
    var r = btn.getBoundingClientRect();
    pop.style.top = Math.min(r.bottom + 6, window.innerHeight - 250) + 'px';
    pop.style.left = Math.max(8, r.left - 110) + 'px';
    document.body.appendChild(pop);
    setTimeout(function(){
        document.addEventListener('click', function _cl(e){
            if (!pop.contains(e.target) && e.target !== btn){ pop.remove(); document.removeEventListener('click', _cl); }
        });
    }, 50);
};

window._hShowStatInfo = function(idx, type, btn) {
    var popId = '_stat_info_popup';
    var existing = document.getElementById(popId);
    if (existing) { if (existing.dataset.for == idx+'_'+type) { existing.remove(); return; } existing.remove(); }
    var lines = ((window._HATSU_STAT_INFO || {})[idx] || {})[type];
    if (!lines || !lines.length) return;
    var titles = { cd:'🎯 Cálculo do CD', ataque:'⚔️ Cálculo do Ataque', alcance:'📐 Cálculo do Alcance', area:'🔵 Cálculo da Área', duracao:'⏱ Cálculo da Duração', constructoPv:'❤️ Cálculo do PV do Constructo', constructoCa:'🛡️ Cálculo da CA do Constructo' };
    var pop = document.createElement('div');
    pop.id = popId;
    pop.dataset.for = idx+'_'+type;
    pop.style.cssText = 'position:fixed;z-index:99999;background:#0f172a;border:1px solid #1f2937;border-radius:12px;padding:14px 16px;min-width:220px;box-shadow:0 8px 32px #000c;font-size:11px;pointer-events:auto';
    pop.innerHTML = '<div style="font-weight:900;color:#e5e7eb;margin-bottom:10px;font-size:9px;letter-spacing:1.5px;text-transform:uppercase">'+(titles[type]||'📍 Detalhes')+'</div>'
        + lines.map(function(l){
            return '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:14px;margin-bottom:5px">'
                + '<span style="color:#6b7280;white-space:nowrap">'+l.l+'</span>'
                + '<span style="color:'+l.c+';font-weight:'+(l.b?'900':'600')+';font-family:'+(l.b?"'Orbitron',sans-serif":'inherit')+'">'+l.v+'</span>'
                + '</div>';
        }).join('')
        + '<div onclick="document.getElementById(\''+popId+'\').remove()" style="margin-top:10px;font-size:8px;color:#4b5563;cursor:pointer;text-align:right;padding-top:6px;border-top:1px solid #1f2937">✕ fechar</div>';
    var r = btn.getBoundingClientRect();
    pop.style.top = Math.min(r.bottom + 6, window.innerHeight - 200) + 'px';
    pop.style.left = Math.max(8, r.left - 110) + 'px';
    document.body.appendChild(pop);
    setTimeout(function(){
        document.addEventListener('click', function _cl(e){
            if (!pop.contains(e.target) && e.target !== btn){ pop.remove(); document.removeEventListener('click', _cl); }
        });
    }, 50);
};

window._hShowVariavelInfo = function(btn) {
    var popId = '_variavel_info_popup';
    var existing = document.getElementById(popId);
    if (existing) { existing.remove(); return; }
    var pop = document.createElement('div');
    pop.id = popId;
    pop.style.cssText = 'position:fixed;z-index:99999;background:#0f172a;border:1px solid #a855f755;border-radius:12px;padding:14px 16px;min-width:220px;max-width:280px;box-shadow:0 8px 32px #000c;font-size:11px;pointer-events:auto';
    pop.innerHTML = '<div style="font-weight:900;color:#c084fc;margin-bottom:8px;font-size:9px;letter-spacing:1.5px;text-transform:uppercase">🔮 Restrição Variável</div>'
        + '<div style="color:#d1d5db;font-size:10px;line-height:1.5">Ao selecionar essa restrição, você varia no cumprimento dela em troca de receber também um benefício variável e correspondente.</div>'
        + '<div onclick="document.getElementById(\''+popId+'\').remove()" style="margin-top:10px;font-size:8px;color:#4b5563;cursor:pointer;text-align:right;padding-top:6px;border-top:1px solid #1f2937">✕ fechar</div>';
    var r = btn.getBoundingClientRect();
    pop.style.top = Math.min(r.bottom + 6, window.innerHeight - 160) + 'px';
    pop.style.left = Math.max(8, Math.min(r.left - 100, window.innerWidth - 300)) + 'px';
    document.body.appendChild(pop);
    setTimeout(function(){
        document.addEventListener('click', function _cl(e){
            if (!pop.contains(e.target) && e.target !== btn){ pop.remove(); document.removeEventListener('click', _cl); }
        });
    }, 50);
};

window._hToggleLore = function(id) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.openLore) hb.openLore = {};
    if (hb.openLore[id]) delete hb.openLore[id];
    else hb.openLore[id] = true;
    renderHatsuInPlace();
};

window._hTogglePure = function(id) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.pureRestrictions) hb.pureRestrictions = {};
    if (hb.pureRestrictions[id]) {
        // Deixando de ser Pura = passa a valer o benefício mecânico real. Não bloqueia mais —
        // apenas avisa se isso ultrapassar o limite de Grau de Potência (o excedente só entra em
        // vigor mecanicamente quando o teto do nível crescer).
        const _before = window._hSnapshotGrauTotals(hb);
        delete hb.pureRestrictions[id];
        window._hCheckGrauLimiteENotify(hb, _before);
        // Se era restrição extrema, limpa duplicatas que excedam o P.N extremo restante
        window._hCleanDuplicatesIfNeeded && window._hCleanDuplicatesIfNeeded(hb);
    } else {
        hb.pureRestrictions[id] = true;
        // Pura não usa benefício escolhido
        if (hb.beneficioChoices) delete hb.beneficioChoices[id];
    }
    renderHatsuInPlace();
};

// rev. Manual 2.0 — snapshot dos totais de Grau de Potência por característica (chame ANTES de
// mutar hb, para poder comparar depois e só bloquear quando a ação atual causar o estouro).
window._hSnapshotGrauTotals = function(hb) {
    if (!window.calcGrausPotenciaPorCaracteristica) return {};
    const char = state.currentChar; if (!char) return {};
    const shim = { restricoes: [...(hb.rg||[]), ...(hb.rc||[])], efeitos: [...(hb.eg||[]), ...(hb.ec||[])], beneficioChoices: hb.beneficioChoices || {}, specialChoices: hb.specialChoices || {}, pureRestrictions: hb.pureRestrictions || {}, classe: char.class, juramentoImutavelNivelBase: hb.juramentoImutavelNivelBase };
    return window.calcGrausPotenciaPorCaracteristica(shim, char.level);
};

// rev.: Limite de Grau de Potência por nível. NÃO bloqueia mais nenhuma seleção — o jogador pode
// pegar restrições/efeitos que somem mais graus do que o teto do nível permite. Apenas avisa
// (toast informativo) quando a característica ultrapassa o limite E a ação atual piorou esse
// total. Mecanicamente, apenas o valor até o teto é aplicado (ver clamp em hatsu-detail.js); o
// excedente passa a contar automaticamente quando o personagem subir de nível e o teto crescer.
window._hCheckGrauLimiteENotify = function(hb, beforeTotals) {
    if (!window.calcGrausPotenciaPorCaracteristica || !window.calcMaxGrauPorNivel) return true;
    const char = state.currentChar; if (!char) return true;
    const grauMaxBase = window.calcMaxGrauPorNivel(char.level);
    if (grauMaxBase === Infinity) return true; // nível 11-12: ilimitado
    const totals = window._hSnapshotGrauTotals(hb);
    const LABELS = { dano:'🔥 Dano/Cura', alcance:'📏 Alcance', area:'🔵 Área', duracao:'⏱️ Duração',
                     acerto:'⚔️ Acerto', cd:'🎯 CD do TR', atributos:'🧠 Atributos' };
    for (const k in totals) {
        const before = beforeTotals ? (beforeTotals[k] || 0) : 0;
        if (totals[k] <= before) continue; // não piorou nesta ação — não é essa ação que estourou
        const grauMax = window.calcMaxGrauPorCaracteristica ? window.calcMaxGrauPorCaracteristica(char.level, char.class, k) : grauMaxBase;
        if (totals[k] > grauMax) {
            window._hShowGrauLimiteToast(LABELS[k], totals[k], grauMax, char.level || 1);
        }
    }
    return true;
};

// Toast estilizado (substitui o alert() nativo) — aviso informativo de excedente de Grau de
// Potência. Não bloqueia nada; só explica que o excedente aguarda o teto do nível crescer.
window._hShowGrauLimiteToast = function(label, atual, max, nivel) {
    const existing = document.getElementById('grau-limite-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'grau-limite-toast';
    toast.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);background:#0d1117;border:2px solid #fbbf24;border-radius:14px;padding:14px 18px;z-index:99999;font-family:Rajdhani,sans-serif;max-width:340px;width:calc(100% - 32px);box-shadow:0 8px 32px #000c,0 0 24px #fbbf2444;animation:fadeIn .2s;cursor:pointer';
    toast.innerHTML = '<div style="display:flex;align-items:flex-start;gap:10px">'
        + '<span style="font-size:20px;flex-shrink:0;line-height:1">⭐</span>'
        + '<div style="min-width:0">'
        + '<div style="font-family:\'Orbitron\',sans-serif;font-weight:900;font-size:11px;color:#fbbf24;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">Excedente de Grau de Potência</div>'
        + '<div style="font-size:12px;color:#e5e7eb;font-weight:700;margin-bottom:4px">' + label + ': <span style="color:#fbbf24">' + atual + '/' + max + '</span> <span style="color:#6b7280;font-weight:400">(nível ' + nivel + ')</span></div>'
        + '<div style="font-size:10px;color:#9ca3af;line-height:1.4">A seleção foi mantida, mas só ' + max + ' grau(s) serão aplicados nesta característica por enquanto. O restante passa a valer automaticamente quando o teto do seu nível aumentar.</div>'
        + '</div>'
        + '</div>';
    toast.onclick = function() { toast.style.opacity = '0'; toast.style.transition = 'opacity .2s'; setTimeout(() => toast.remove(), 200); };
    document.body.appendChild(toast);
    setTimeout(() => {
        if (!document.getElementById('grau-limite-toast')) return;
        toast.style.opacity = '0'; toast.style.transition = 'opacity .4s';
        setTimeout(() => toast.remove(), 400);
    }, 5000);
};

// rev. — fora da categoria EMISSÃO, um Hatsu só pode ter até 3 restrições/efeitos que concedam
// Grau de Potência de Alcance e/ou Área (soma de rg+rc+eg+ec, contando repetições de um mesmo ID
// separadamente). Emissão fica de fora do limite por ser a categoria de longo alcance por natureza.
function _hAlcanceAreaIds() {
    const s = new Set();
    Object.keys(window.ALCANCE_GRAU_MAP || {}).forEach(k => s.add(k));
    Object.keys(window.AREA_GRAU_MAP || {}).forEach(k => s.add(k));
    s.add('eg1'); s.add('eg9'); // Efeitos Gerais de Alcance/Área — usam taxa própria, fora dos maps
    return s;
}
function _hCountAlcanceAreaCompras(hb) {
    const ids = _hAlcanceAreaIds();
    let count = 0;
    [...(hb.rg||[]), ...(hb.rc||[]), ...(hb.eg||[]), ...(hb.ec||[])].forEach(id => { if (ids.has(id)) count++; });
    return count;
}
function _hBlockedByAlcanceAreaLimit(hb, id) {
    if (!_hAlcanceAreaIds().has(id)) return false;
    const cls = state.currentChar && state.currentChar.class;
    if (cls === 'EMISSÃO') return false;
    if (_hCountAlcanceAreaCompras(hb) >= 3) {
        alert('Fora da categoria Emissão, você só pode ter até 3 restrições/efeitos que concedam Alcance e/ou Área.');
        return true;
    }
    return false;
}

window._hToggleR = function(id, tipo) {
    const hb = state.hatsuBuilder; if (!hb) return;
    const arr = tipo === 'rg' ? hb.rg : hb.rc;
    // Mesma regra pelo outro lado: a restrição também não entra se o efeito já estiver lá.
    const _cx = window.conflitoExaustaoAoIncluir && window.conflitoExaustaoAoIncluir(hb, id, tipo);
    if (_cx) {
        alert('\u274c Combinação não permitida\n\n' + _cx.nomesRestricoes.join(' e ') +
              ' impõe Exaustão, que ' + _cx.nomesEfeitos.join(' e ') + ' anula.\n\n' +
              'Não faria sentido receber o benefício da restrição e ficar imune ao ônus dela.');
        return;
    }
    const idx = arr.indexOf(id);
    if (idx > -1) {
        arr.splice(idx, 1);
        // Remove benefício escolhido ao desselecionar
        if (hb.beneficioChoices) delete hb.beneficioChoices[id];
        // Se a restrição removida era pura extrema, limpa duplicatas que excedam o P.N restante
        if (hb.pureRestrictions && hb.pureRestrictions[id]) {
            delete hb.pureRestrictions[id];
            window._hCleanDuplicatesIfNeeded && window._hCleanDuplicatesIfNeeded(hb);
        }
        // Juramento Imutável: ao desmarcar, esquece o nível em que foi adquirida
        if (id === 'rg_e5') delete hb.juramentoImutavelNivelBase;
    } else {
        // Guarda final: restrições de ESPECIALIZAÇÃO só para ESPECIALIZAÇÃO, MANIPULAÇÃO e MATERIALIZAÇÃO
        if (tipo === 'rc') {
            const _espCatR = window.HATSU_DB && window.HATSU_DB.categorias['ESPECIALIZAÇÃO'];
            const _espRIds = new Set((_espCatR && _espCatR.restricoes || []).map(r => r.id));
            if (_espRIds.has(id)) {
                const _charClsR = state.currentChar && state.currentChar.class;
                if (_charClsR !== 'ESPECIALIZAÇÃO' && _charClsR !== 'MANIPULAÇÃO' && _charClsR !== 'MATERIALIZAÇÃO') return;
            }
        }
        if (_hBlockedByAlcanceAreaLimit(hb, id)) return;
        arr.push(id);
        // Juramento Imutável: grava o nível em que foi adquirida (o bônus só ativa 3 níveis depois)
        if (id === 'rg_e5' && hb.juramentoImutavelNivelBase == null) {
            hb.juramentoImutavelNivelBase = (state.currentChar && state.currentChar.level) || 1;
        }
        // Verifica se tem benefício alternativo (bnf com " OU ")
        const allRDB = [];
        const rg = window.HATSU_DB.restricoes_gerais;
        ['leves','moderadas','pesadas','variaveis','extremas'].forEach(k => (rg[k]||[]).forEach(r => allRDB.push(r)));
        const char = state.currentChar;
        const catDB = window.HATSU_DB.categorias[char.class];
        if (catDB && catDB.restricoes) catDB.restricoes.forEach(r => allRDB.push(r));
        const item = allRDB.find(r => r.id === id);
        if (item && item.bnf && /\s[Oo][Uu]\s/.test(item.bnf)) {
            // Has alternatives — will show inline choice, mark as needs-choice
            if (hb.beneficioChoices[id] === undefined) hb.beneficioChoices[id] = null; // null = not yet chosen
        }
        // rev. Manual 2.0: NÃO bloqueia a seleção aqui — o jogador ainda pode marcar como "Pura"
        // (converte o benefício em P.N e não conta para o limite de grau). O bloqueio real acontece
        // em _hTogglePure, quando ele efetivamente opta por usar o benefício mecânico (não-pura).
    }
    renderHatsuInPlace();
};

window._hSetBeneficioChoice = function(id, choice) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.beneficioChoices) hb.beneficioChoices = {};
    const _beforeBC = window._hSnapshotGrauTotals(hb);
    hb.beneficioChoices[id] = choice;
    // rev.: não bloqueia mais — apenas avisa se ultrapassar o limite de Grau de Potência do nível
    window._hCheckGrauLimiteENotify(hb, _beforeBC);
    renderHatsuInPlace();
};
window._hSetBeneficioChoiceIdx = function(id, idx) {
    const opts = window._hBnfOpts && window._hBnfOpts[id];
    if (!opts || idx >= opts.length) return;
    window._hSetBeneficioChoice(id, opts[idx]);
};
window._hToggleRe2Effect = function(effId) {
    var hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.specialChoices) hb.specialChoices = {};
    var current = Array.isArray(hb.specialChoices['re_e2']) ? hb.specialChoices['re_e2'].slice() : [];
    var re2count = (hb.ec || []).filter(function(id){ return id === 're_e2'; }).length;
    var re2max = 3 + (re2count - 1);
    var idx = current.indexOf(effId);
    if (idx > -1) {
        current.splice(idx, 1);
    } else {
        if (current.length >= re2max) return;
        current.push(effId);
    }
    hb.specialChoices['re_e2'] = current;
    renderHatsuInPlace();
};
window._hToggleReP1Effect = function(effId) {
    const hb = state.hatsuBuilder; if (!hb) return;
    if (!hb.specialChoices) hb.specialChoices = {};
    const current = Array.isArray(hb.specialChoices['re_p1']) ? hb.specialChoices['re_p1'].slice() : [];
    const idx = current.indexOf(effId);
    if (idx > -1) {
        current.splice(idx, 1);
    } else {
        if (current.length >= 2) return;
        current.push(effId);
    }
    hb.specialChoices['re_p1'] = current;
    renderHatsuInPlace();
};
// Busca um efeito (geral ou de qualquer categoria) pelo id
function _hFindEfeitoDB(id) {
    const allEDB = [];
    (window.HATSU_DB.efeitos_gerais||[]).forEach(e => allEDB.push(e));
    // Inclui efeitos de TODAS as categorias (para suporte cross-category)
    Object.values(window.HATSU_DB.categorias||{}).forEach(cat => {
        if (cat && cat.efeitos) cat.efeitos.forEach(e => { if (!allEDB.find(x=>x.id===e.id)) allEDB.push(e); });
    });
    return allEDB.find(e => e.id === id);
}

// Tenta comprar uma cópia do efeito `id` (valida req/PN/guardas) e a adiciona ao array.
// Se `isRepetivel`, também registra em hb.efeitoNiveis o nível em que a cópia foi comprada.
// Retorna true se a compra foi efetivada.
function _hTryComprarEfeito(hb, item, id, tipo, pn, isRepetivel) {
    const arr = tipo === 'eg' ? hb.eg : hb.ec;
    const char = state.currentChar;
    // Verifica requisito de nível/atributo
    if (item && item.req) {
        const kamikazeActive = (hb.rg||[]).includes('rg_e6');
        const req = item.req;
        const charLevel = parseInt(char.level) || 0;
        const getMod = v => Math.floor(((v||10) - 10) / 2);
        const attrMod = k => getMod(char.attributes && char.attributes[k] ? char.attributes[k].value : 10);

        // "Acesso a Reforço" bypass — skip level check entirely
        let bypassedByReforco = false;
        if (/acesso\s+a\s+refor[çc]o/i.test(req)) {
            const REFORCO_CLASSES = ['REFORÇO','INTENSIFICAÇÃO'];
            bypassedByReforco = REFORCO_CLASSES.includes(char.class) ||
                (window.CATEGORY_AFFINITY && window.CATEGORY_AFFINITY[char.class] &&
                 (window.CATEGORY_AFFINITY[char.class]['REFORÇO'] || window.CATEGORY_AFFINITY[char.class]['INTENSIFICAÇÃO']));
        }

        // Nível sempre verificado (mesmo com Kamikaze).
        //
        // Esta é a SEGUNDA validação de nível do criador: a primeira (checkReq) decide se
        // o card aparece desbloqueado, e esta decide se a compra é efetivada. Elas estavam
        // divergindo — o card já usava o nível efetivo com Restrição Extrema, e aqui ainda
        // era o nível cru. O efeito aparecia liberado, aceitava o clique e a compra era
        // recusada EM SILÊNCIO, sem nenhuma mensagem.
        if (!bypassedByReforco) {
            const lvlMatch = req.match(/N[ií]vel\s+(\d+)/i);
            if (lvlMatch) {
                const extremas = window.contarRestricoesExtremas ? window.contarRestricoesExtremas(hb) : 0;
                const nivelEfetivo = window.nivelAcessoComExtremas(charLevel, extremas);
                const needed = parseInt(lvlMatch[1]);
                if (nivelEfetivo < needed) {
                    alert('❌ Nível insuficiente\n\nEste efeito exige Nível ' + needed + '.\n'
                        + 'Seu acesso é ' + nivelEfetivo
                        + (extremas > 0 ? ' (nível ' + charLevel + ' + 2 por Restrição Extrema; várias extremas não acumulam acesso).' : '.'));
                    return false;
                }
            }
        }

        // Kamikaze ignora atributos e pré-requisitos de efeitos, mas não o nível (já verificado acima)
        if (!kamikazeActive) {
            // "ATTR ou ATTR X+"
            const orAttrPat = /\b(FOR|DES|CON|INT|SAB|PRE)\s+ou\s+(FOR|DES|CON|INT|SAB|PRE)\s+(\d+)\+/gi;
            let om; const handledByOr = new Set();
            while ((om = orAttrPat.exec(req)) !== null) {
                const a1 = om[1].toUpperCase(), a2 = om[2].toUpperCase(), min = parseInt(om[3]);
                handledByOr.add(a1); handledByOr.add(a2);
                if (attrMod(a1) < min && attrMod(a2) < min) return false;
            }
            // single "ATTR X+"
            const singlePat = /\b(FOR|DES|CON|INT|SAB|PRE)\s+(\d+)\+/gi;
            let sm;
            while ((sm = singlePat.exec(req)) !== null) {
                const attr = sm[1].toUpperCase(), min = parseInt(sm[2]);
                if (handledByOr.has(attr)) continue;
                const orCtx = new RegExp(`(${attr})\\s+ou\\s+\\w+\\s+${min}\\+|\\w+\\s+ou\\s+(${attr})\\s+${min}\\+`, 'i');
                if (orCtx.test(req)) continue;
                if (attrMod(attr) < min) return false;
            }
        }
    }
    // Verifica P.N — busca em efeitos gerais + todas as categorias
    let used = 0;
    hb.eg.forEach(eid => { const e = window.HATSU_DB.efeitos_gerais.find(x=>x.id===eid); if(e) used+=e.pn; });
    hb.ec.forEach(eid => {
        // Procura o efeito em todas as categorias
        for (const cat of Object.values(window.HATSU_DB.categorias||{})) {
            if (!cat || !cat.efeitos) continue;
            const e = cat.efeitos.find(x=>x.id===eid);
            if (e) { used += e.pn; break; }
        }
    });
    const _pnBaseAvail = window.calcPNDisponivelParaHatsu(state.currentChar, hb.editingIdx); const _pnBonus = window.calcPNBonusFromRestr(hb); const _pnBaseUsed = Math.max(0, used - _pnBonus); if (_pnBaseUsed + pn > _pnBaseAvail && used + pn > _pnBaseAvail + _pnBonus) return false;
    // Guarda final: efeitos de ESPECIALIZAÇÃO só para ESPECIALIZAÇÃO, MANIPULAÇÃO e MATERIALIZAÇÃO
    if (tipo === 'ec') {
        const _espCatDB = window.HATSU_DB && window.HATSU_DB.categorias['ESPECIALIZAÇÃO'];
        const _espEfIds = new Set((_espCatDB && _espCatDB.efeitos || []).map(e => e.id));
        if (_espEfIds.has(id)) {
            const _charCls = state.currentChar && state.currentChar.class;
            if (_charCls !== 'ESPECIALIZAÇÃO' && _charCls !== 'MANIPULAÇÃO' && _charCls !== 'MATERIALIZAÇÃO') return false;
        }
    }
    if (_hBlockedByAlcanceAreaLimit(hb, id)) return false;
    const charLevelNow = parseInt(char.level) || 0;
    const _beforeE = window._hSnapshotGrauTotals(hb);
    arr.push(id);
    if (isRepetivel) {
        hb.efeitoNiveis = hb.efeitoNiveis || {};
        hb.efeitoNiveis[id] = (hb.efeitoNiveis[id] || []).concat([charLevelNow]);
    }
    // rev.: não bloqueia mais a seleção — apenas avisa se ultrapassar o limite de Grau de Potência
    // do nível. O excedente fica sem efeito mecânico até o teto subir de nível.
    window._hCheckGrauLimiteENotify(hb, _beforeE);
    return true;
}

window._hToggleE = function(id, tipo, pn) {
    const hb = state.hatsuBuilder; if (!hb) return;
    const arr = tipo === 'eg' ? hb.eg : hb.ec;
    // Exaustão: barra a combinação que o livro proíbe, ANTES de entrar no Hatsu.
    const _cx = window.conflitoExaustaoAoIncluir && window.conflitoExaustaoAoIncluir(hb, id, tipo);
    if (_cx) {
        alert('\u274c Combinação não permitida\n\n' + _cx.nomesEfeitos.join(' e ') +
              ' anula a Exaustão que ' + _cx.nomesRestricoes.join(' e ') + ' impõe.\n\n' +
              'Não faria sentido receber o benefício da restrição e ficar imune ao ônus dela.');
        return;
    }
    const item = _hFindEfeitoDB(id);
    const isRepetivel = window.isEfeitoRepetivel(item);

    const idx = arr.indexOf(id);
    if (idx > -1) {
        // Efeitos repetíveis já selecionados são geridos pelos controles de cópias (+/−), não pelo clique no card
        if (isRepetivel) return;
        arr.splice(idx, 1);
    } else {
        _hTryComprarEfeito(hb, item, id, tipo, pn, isRepetivel);
    }
    renderHatsuInPlace();
    // Buff no usuário + dano no alvo no mesmo Hatsu: avisa uma vez.
    if (window._hAvisoAlvos) window._hAvisoAlvos();
};

// Compra uma nova cópia de um efeito repetível (evolução no nível atual)
window._hAddRepetivelE = function(id, tipo, pn) {
    const hb = state.hatsuBuilder; if (!hb) return;
    const arr = tipo === 'eg' ? hb.eg : hb.ec;
    // Mesma guarda de Exaustão do _hToggleE: esta é a OUTRA porta de compra (os controles
    // de cópia +/−), e sem a guarda aqui dava para entrar por ela.
    const _cx = window.conflitoExaustaoAoIncluir && window.conflitoExaustaoAoIncluir(hb, id, tipo);
    if (_cx) {
        alert('\u274c Combinação não permitida\n\n' + _cx.nomesEfeitos.join(' e ') +
              ' anula a Exaustão que ' + _cx.nomesRestricoes.join(' e ') + ' impõe.');
        return;
    }
    const item = _hFindEfeitoDB(id);
    if (!window.isEfeitoRepetivel(item)) return;
    const char = state.currentChar;
    const charLevelNow = parseInt(char.level) || 0;
    hb.efeitoNiveis = hb.efeitoNiveis || {};
    const niveisComprados = hb.efeitoNiveis[id] || [];

    // Uma cópia por nível. Mestres e admins passam por cima, para montar NPC já em nível
    // alto sem precisar subir de nível dez vezes (ver podeRepetirEfeitoNoNivel).
    if (!(window.podeRepetirEfeitoNoNivel ? window.podeRepetirEfeitoNoNivel(char) : char.isNPC)
        && niveisComprados.some(lv => lv === charLevelNow)) return;
    // Respeita o teto de usos do efeito, se houver
    if (item.maxUsos) {
        const totalAtual = arr.filter(x => x === id).length;
        if (totalAtual >= item.maxUsos) {
            if (window._showXpToast) window._showXpToast(`⚠️ ${item.nome}: máximo de ${item.maxUsos} usos atingido`);
            return;
        }
    }
    _hTryComprarEfeito(hb, item, id, tipo, pn, true);
    renderHatsuInPlace();
};

// Corta hb.specialChoices[id] (quando é uma lista de "pontos" alocados, ex: eg3) de volta ao
// tamanho do total de cópias do efeito, removendo do FIM (pontos mais recentemente adicionados) —
// chamado sempre que uma cópia do efeito é removida, pra nunca deixar mais pontos alocados do que
// cópias compradas.
function _hClampSpecialArray(hb, id, tipo) {
    const sc = hb.specialChoices && hb.specialChoices[id];
    if (!Array.isArray(sc)) return;
    const arr = tipo === 'eg' ? hb.eg : hb.ec;
    const total = arr.filter(x => x === id).length;
    if (sc.length > total) sc.length = total;
}

// Desfaz a cópia de um efeito repetível comprada NESTE nível (não mexe em cópias de níveis anteriores).
// Personagens marcados como NPC não seguem a progressão por nível (ficha montada livremente pelo
// mestre), então pra eles desfaz a ÚLTIMA cópia comprada, não importa em qual nível foi registrada.
window._hRemoveRepetivelE = function(id, tipo) {
    const hb = state.hatsuBuilder; if (!hb) return;
    const arr = tipo === 'eg' ? hb.eg : hb.ec;
    const char = state.currentChar;
    const charLevelNow = parseInt(char.level) || 0;
    hb.efeitoNiveis = hb.efeitoNiveis || {};
    const niveisComprados = hb.efeitoNiveis[id] || [];
    const lastIdx = (window.podeRepetirEfeitoNoNivel ? window.podeRepetirEfeitoNoNivel(char) : char.isNPC)
        ? niveisComprados.length - 1 : niveisComprados.lastIndexOf(charLevelNow);
    if (lastIdx === -1) return; // nada comprado neste nível para desfazer
    niveisComprados.splice(lastIdx, 1);
    const removeIdx = arr.lastIndexOf(id);
    if (removeIdx > -1) arr.splice(removeIdx, 1);
    _hClampSpecialArray(hb, id, tipo);
    renderHatsuInPlace();
};

// ── renderCard (legado — mantido para compatibilidade) ──
function renderCard(item, color) {
    return `<div style="padding:8px;border-radius:8px;border:1px solid #1f2937;background:#0f1117">
        <div style="font-size:9px;font-weight:700;color:#d1d5db;text-transform:uppercase;margin-bottom:4px">${item.nome}</div>
        <div style="font-size:8px;color:#6b7280;font-style:italic;margin-bottom:4px">${item.desc}</div>
        ${item.bnf?`<div style="font-size:8px;font-weight:700;color:#9ca3af">⚡ ${item.bnf}</div>`:''}
    </div>`;
}
