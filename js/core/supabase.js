// ══════════════════════════════════════════════════════════
//  SUPABASE — armazenamento central
// ══════════════════════════════════════════════════════════
const SUPABASE_URL = 'https://qbppvrsevwucrbrtdonx.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFicHB2cnNldnd1Y3JicnRkb254Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU3MjA3OTgsImV4cCI6MjA5MTI5Njc5OH0.HCLqFi7jTrRpNZymWjGs-O2L3uPjWHGzD2Z2k2Dce-M';

function sbH(extra) {
    return Object.assign({ 'Content-Type': 'application/json', 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY }, extra || {});
}
async function sbSelect(table, query) {
    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query || ''}`, { headers: sbH() });
        return res.ok ? res.json() : null;
    } catch { return null; }
}
async function sbUpsert(table, data) {
    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
            method: 'POST',
            headers: sbH({ 'Prefer': 'resolution=merge-duplicates' }),
            body: JSON.stringify(data)
        });
        return res.ok;
    } catch { return false; }
}
async function sbDelete(table, query) {
    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, { method: 'DELETE', headers: sbH() });
        return res.ok;
    } catch { return false; }
}

// Sincroniza fichas do Supabase para o localStorage.
//
// O localStorage tem poucos megabytes e as imagens de personagem e de constructo são
// guardadas DENTRO da ficha, em base64 — uma foto sozinha passa de centenas de KB.
// Antes, quando o limite estourava, o setItem lançava QuotaExceededError, o forEach
// morria no meio e o loadCharacters que vinha depois NUNCA rodava: a lista ficava
// vazia sem nenhum aviso, enquanto o painel de admin (que lê direto do Supabase)
// mostrava tudo normalmente.
//
// Agora: (1) cada gravação é protegida, então uma ficha grande não derruba as outras;
// (2) as fichas da nuvem ficam guardadas em memória e a lista usa isso como fonte,
// então o app funciona mesmo com o armazenamento local cheio.
async function syncFromCloud() {
    if (!state.user) return;
    const data = await sbSelect('characters', `user_id=eq.${state.user.id}&select=data,last_mod`);
    if (!data || !data.length) return;
    state._cloudChars = [];
    state._quotaCheia = false;
    data.forEach(row => {
        const rc = row.data;
        if (!rc || !rc.id) return;
        rc.userId = state.user.id;
        state._cloudChars.push(rc);
        const localKey = 'hxhrpg_' + rc.id;
        const localRaw = localStorage.getItem(localKey);
        // Grava o cache local sem deixar o erro escapar: se não couber, seguimos em frente.
        const gravar = (obj) => {
            try { localStorage.setItem(localKey, JSON.stringify(obj)); }
            catch (e) { state._quotaCheia = true; console.warn('Cache local cheio; usando a nuvem para', rc.id); }
        };
        if (!localRaw) {
            gravar(rc);
        } else {
            try {
                const lc = JSON.parse(localRaw);
                if (new Date(rc.lastMod || 0) > new Date(lc.lastMod || 0)) {
                    gravar(rc);
                } else if (lc.userId !== state.user.id) {
                    // A cópia local é mais recente, então não sobrescrevemos o conteúdo —
                    // mas corrigimos o dono. Sem isso, uma ficha com userId errado (ou
                    // vazio) fica invisível para sempre na lista, mesmo estando na nuvem.
                    lc.userId = state.user.id;
                    gravar(lc);
                }
            } catch { gravar(rc); }
        }
    });
}

// Salva imediatamente no Supabase (sem debounce)
async function saveToCloudNow() {
    if (!state.user) return;
    const chars = state.characters || [];
    for (const char of chars) {
        if (!char || !char.id) continue;
        await sbUpsert('characters', { id: char.id, user_id: state.user.id, data: char, last_mod: char.lastMod || new Date().toISOString() });
    }
}

// Salva no Supabase (debounced 2s)
let _cloudSaveTimer = null;
async function saveToCloud() {
    if (!state.user) return;
    clearTimeout(_cloudSaveTimer);
    _cloudSaveTimer = setTimeout(saveToCloudNow, 2000);
}

function loadCharacters() {
    const chars = [];
    const currentUserId = state.user ? state.user.id : '000000';
    for(let i=0; i<localStorage.length; i++) {
        const key = localStorage.key(i);
        if(key && key.startsWith('hxhrpg_') && !key.startsWith('hxhrpg_cloud')) {
            try {
                const char = JSON.parse(localStorage.getItem(key));
                // O prefixo hxhrpg_ é o espaço do app no localStorage e guarda outras
                // coisas além de fichas (hxhrpg_webhooks, hxhrpg_webhook_escolhido...).
                // Antes o laço tentava interpretar tudo como personagem e engolia o erro
                // em silêncio. Agora exige a cara de uma ficha: id e bloco de atributos.
                if (!char || typeof char !== 'object' || !char.id || !char.attributes) continue;
                if ((char.userId || '000000') !== currentUserId) continue;
                // Migrate TRANSFORMAÇÃO → TRANSMUTAÇÃO (typo fix)
                if (char.class === 'TRANSFORMAÇÃO') {
                    char.class = 'TRANSMUTAÇÃO';
                    localStorage.setItem(key, JSON.stringify(char));
                }
                if (char.attributes && char.attributes.CAR !== undefined && char.attributes.PRE === undefined) {
                    char.attributes.PRE = char.attributes.CAR;
                    delete char.attributes.CAR;
                    if (char.skills) char.skills = char.skills.map(s => s === 'TR de CAR' ? 'TR de PRE' : s);
                    if (char.expertise) char.expertise = char.expertise.map(s => s === 'TR de CAR' ? 'TR de PRE' : s);
                    localStorage.setItem(key, JSON.stringify(char));
                }
                chars.push(char);
            } catch(e) {}
        }
    }
    // Completa com as fichas da nuvem que não estão no cache local — caso típico quando
    // o localStorage encheu. Sem isso a lista apareceria vazia mesmo com tudo salvo no
    // Supabase, que era exatamente o sintoma relatado.
    (state._cloudChars || []).forEach(function (rc) {
        if (!rc || !rc.id) return;
        if ((rc.userId || '000000') !== currentUserId) return;
        if (chars.some(function (c) { return c.id === rc.id; })) return;
        chars.push(rc);
    });
    // Migração dos nomes de sub-efeitos elementais, gravados na ficha como texto.
    // Ao alinhar os nomes ao livro, uma escolha salva como "Diabo Verde" deixaria de
    // casar com "Diabo verde" e sumiria da ficha em silêncio. Isto roda uma vez no
    // carregamento, é idempotente, e só grava de volta o que realmente mudou — para
    // não disparar escrita no Supabase para quem não tinha nada a migrar.
    if (window.migrarEscolhasElementais) {
        chars.forEach(function (c) {
            let mudou = false;
            (c.hatsus || []).forEach(function (h) {
                if (window.migrarEscolhasElementais(h)) mudou = true;
                if (window.migrarBeneficioForaDeFaixa && window.migrarBeneficioForaDeFaixa(h)) mudou = true;
                if (window.migrarEfeitosAposentados && window.migrarEfeitosAposentados(h)) mudou = true;
                if (window.migrarEscolhaCorpoDeAco && window.migrarEscolhaCorpoDeAco(h)) mudou = true;
            });
            if (mudou) saveCharacter(c);
        });
    }
    state.characters = chars.sort((a,b) => new Date(b.lastMod) - new Date(a.lastMod));
}

function saveCharacter(char) {
    char.lastMod = new Date().toISOString();
    if (state._viewingMode && state.viewingUser) {
        saveViewingChar(char);
        return;
    }
    char.userId = state.user ? state.user.id : '000000';
    // O cache local pode estar cheio (imagens grandes dentro da ficha). O Supabase logo
    // abaixo é a fonte de verdade, então uma falha aqui não pode interromper o salvamento.
    try {
        localStorage.setItem('hxhrpg_' + char.id, JSON.stringify(char));
    } catch (e) {
        state._quotaCheia = true;
        console.warn('Cache local cheio; ficha salva apenas na nuvem:', char.id);
    }
    // Mantém a cópia em memória em dia, para a lista refletir a edição na hora.
    if (!Array.isArray(state._cloudChars)) state._cloudChars = [];
    const _iMem = state._cloudChars.findIndex(function (c) { return c && c.id === char.id; });
    if (_iMem >= 0) state._cloudChars[_iMem] = char; else state._cloudChars.push(char);
    loadCharacters();
    if (state.user) sbUpsert('characters', { id: char.id, user_id: state.user.id, data: char, last_mod: char.lastMod });
}

// viewing=true → apagar a ficha de OUTRO jogador (só permitido para admin, ver state.viewingChars,
// aberto via "Jogadores"/Admin → Ver Fichas). viewing=false/omitido → apagar ficha própria (lista LIST).
// ── Simular Evolução: clona a ficha no MESMO nível ───────────────────────────
// Serve para testar caminhos de evolução sem perder a versão original: o jogador
// duplica, sobe a cópia e compara. O personagem é um JSONB inteiro no Supabase,
// então clonar é copiar o objeto com um id novo — nenhuma migração necessária.
// O clone nasce no mesmo nível, com o mesmo XP, e aparece na lista junto dos outros.
window._simularEvolucao = function (id) {
    const orig = (state.characters || []).find(function (c) { return c.id === id; });
    if (!orig) return;
    const nome = prompt('Nome da simulação:', (orig.name || 'Personagem') + ' (Simulação)');
    if (nome === null) return;
    const clone = JSON.parse(JSON.stringify(orig));
    clone.id = generateId();
    clone.name = String(nome).trim() || ((orig.name || 'Personagem') + ' (Simulação)');
    clone.isSimulacao = true;
    clone.simulacaoDe = orig.id;
    clone.simulacaoNivelOrigem = orig.level;
    clone.lastMod = new Date().toISOString();
    saveCharacter(clone);
    render(true);
};

function deleteCharacter(id, viewing) {
    const isViewing = !!viewing;
    if (isViewing && !state.isAdmin) return; // só admin apaga ficha de outro jogador
    if (state._viewingMode && !isViewing) return; // guarda defensiva do modo de leitura do Mestre
    const char = isViewing
        ? (state.viewingChars || []).find(c => c.id === id)
        : (state.characters || []).find(c => c.id === id);
    const nome = (char && char.name) || 'esta ficha';
    const dono = isViewing ? (state.viewingUser && state.viewingUser.username) : null;

    document.getElementById('delete-char-overlay')?.remove();
    const overlay = document.createElement('div');
    overlay.id = 'delete-char-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:#000000cc;display:flex;align-items:center;justify-content:center;z-index:9999;padding:24px;font-family:Rajdhani,sans-serif';

    if (isViewing) {
        // Admin apagando ficha de outro jogador: só confirmação simples (sem digitar o nome).
        overlay.innerHTML = `
            <div style="background:#0d1117;border:2px solid #ef4444;border-radius:16px;padding:24px;width:100%;max-width:380px;box-shadow:0 0 40px #ef444433">
                <div style="font-family:Orbitron,sans-serif;font-weight:900;font-size:13px;color:#ef4444;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px">⚠️ Apagar Ficha</div>
                <div style="font-size:12px;color:#9ca3af;margin-bottom:20px;line-height:1.5">
                    Tem certeza que deseja apagar <span style="color:#fbbf24;font-weight:700">${nome}</span>${dono ? ` (ficha de <span style="color:#fbbf24;font-weight:700">${dono}</span>)` : ''}? Esta ação é <span style="color:#ef4444;font-weight:700">irreversível</span>.
                </div>
                <div style="display:flex;gap:10px">
                    <button onclick="document.getElementById('delete-char-overlay').remove()"
                        style="flex:1;padding:11px;border-radius:10px;background:#1f2937;border:1px solid #374151;color:#9ca3af;font-family:Orbitron,sans-serif;font-weight:900;font-size:10px;text-transform:uppercase;cursor:pointer;letter-spacing:1px">
                        Cancelar
                    </button>
                    <button onclick="window._confirmDeleteCharacter('${id}','${nome.replace(/'/g,"\\'")}', true)"
                        style="flex:1;padding:11px;border-radius:10px;background:#7f1d1d;border:1px solid #ef4444;color:#f87171;font-family:Orbitron,sans-serif;font-weight:900;font-size:10px;text-transform:uppercase;letter-spacing:1px;cursor:pointer">
                        🗑️ Sim, apagar
                    </button>
                </div>
            </div>`;
        document.body.appendChild(overlay);
        return;
    }

    overlay.innerHTML = `
        <div style="background:#0d1117;border:2px solid #ef4444;border-radius:16px;padding:24px;width:100%;max-width:380px;box-shadow:0 0 40px #ef444433">
            <div style="font-family:Orbitron,sans-serif;font-weight:900;font-size:13px;color:#ef4444;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px">⚠️ Apagar Ficha</div>
            <div style="font-size:12px;color:#9ca3af;margin-bottom:16px;line-height:1.5">
                Esta ação é <span style="color:#ef4444;font-weight:700">irreversível</span>. Para confirmar, digite o nome do personagem abaixo:
            </div>
            <div style="font-size:11px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">Nome do Personagem</div>
            <div style="background:#111827;border:1px solid #374151;border-radius:8px;padding:8px 12px;margin-bottom:6px;font-family:Orbitron,sans-serif;font-size:13px;color:#fbbf24;letter-spacing:1px">${nome}</div>
            <input id="delete-char-confirm-input" type="text" placeholder="Digite o nome aqui..." autocomplete="off"
                style="width:100%;box-sizing:border-box;background:#0a0a0f;border:2px solid #374151;border-radius:8px;padding:10px 12px;color:#fff;font-size:13px;font-family:Rajdhani,sans-serif;outline:none;margin-bottom:16px;transition:border-color .2s"
                oninput="
                    const v = this.value;
                    const match = v.trim().toLowerCase() === '${nome.replace(/'/g, "\\'").toLowerCase()}';
                    this.style.borderColor = v.length === 0 ? '#374151' : match ? '#22c55e' : '#ef4444';
                    document.getElementById('delete-char-confirm-btn').disabled = !match;
                    document.getElementById('delete-char-confirm-btn').style.opacity = match ? '1' : '0.4';
                    document.getElementById('delete-char-confirm-btn').style.cursor = match ? 'pointer' : 'not-allowed';
                "
                onkeydown="if(event.key==='Escape') document.getElementById('delete-char-overlay').remove();"
            >
            <div style="display:flex;gap:10px">
                <button onclick="document.getElementById('delete-char-overlay').remove()"
                    style="flex:1;padding:11px;border-radius:10px;background:#1f2937;border:1px solid #374151;color:#9ca3af;font-family:Orbitron,sans-serif;font-weight:900;font-size:10px;text-transform:uppercase;cursor:pointer;letter-spacing:1px">
                    Cancelar
                </button>
                <button id="delete-char-confirm-btn" disabled onclick="window._confirmDeleteCharacter('${id}','${nome.replace(/'/g,"\\'")}', false)"
                    style="flex:1;padding:11px;border-radius:10px;background:#7f1d1d;border:1px solid #ef4444;color:#f87171;font-family:Orbitron,sans-serif;font-weight:900;font-size:10px;text-transform:uppercase;letter-spacing:1px;opacity:0.4;cursor:not-allowed">
                    🗑️ Apagar
                </button>
            </div>
        </div>`;
    document.body.appendChild(overlay);
    setTimeout(() => { const inp = document.getElementById('delete-char-confirm-input'); if (inp) inp.focus(); }, 50);
}

window._confirmDeleteCharacter = function(id, nome, viewing) {
    document.getElementById('delete-char-overlay')?.remove();
    if (viewing) {
        // Ficha de outro jogador: só existe no Supabase (não fica no localStorage deste dispositivo).
        sbDelete('characters', `id=eq.${id}`);
        state.viewingChars = (state.viewingChars || []).filter(c => c.id !== id);
        if (state.currentChar && state.currentChar.id === id) {
            state.currentChar = state._prevChar || null;
            state._viewingMode = false;
            state.readOnly = false;
            state.view = 'PLAYER_CHARS';
        }
        render(true);
    } else {
        localStorage.removeItem('hxhrpg_' + id);
        if (state.user) sbDelete('characters', `id=eq.${id}`);
        // O sbDelete acima é assíncrono; sem isto, loadCharacters() logo abaixo lia
        // state._cloudChars (ainda com a cópia antiga, só atualizada por syncFromCloud)
        // e reinseria a ficha recém-apagada na lista — parecia que apagar não fazia nada,
        // principalmente com o cache local cheio (quando a lista depende do cache da nuvem).
        if (Array.isArray(state._cloudChars)) state._cloudChars = state._cloudChars.filter(c => c && c.id !== id);
        loadCharacters();
        if (state.currentChar && state.currentChar.id === id) {
            state.view = 'LIST';
            state.currentChar = null;
        }
        render();
    }
    if (window._showXpToast) window._showXpToast(`🗑️ "${nome}" foi apagado.`);
};

// --- UTILITÁRIOS ---
function generateId() { return Date.now().toString(36) + Math.random().toString(36).substr(2); }
function getMod(val) { return val ? Math.floor((val - 10) / 2) : 0; }
function getModStr(val) { const m = getMod(val); return m >= 0 ? `+${m}` : `${m}`; }
function getPointBuyCost(val) { return SYSTEM_DB.pointBuyCosts[val] !== undefined ? SYSTEM_DB.pointBuyCosts[val] : 0; }
function getProficiencyBonus(level) { return Math.max(2, Math.floor((level - 1) / 4) + 2); }

function calculateTotalCost(attrs) {
    let total = 0;
    Object.values(attrs).forEach(val => { total += getPointBuyCost(val); });
    return total;
}

// Tema neutro para personagem sem categoria de Nen (criado no nível 0, Sem Nen).
// Cores amostradas da referência enviada: fundos #151515 / #111111 / #1a1a19,
// realce #343434, texto secundário #5a5957 e texto claro #eaecf0. Como o tema do app
// é um único acento, usamos o cinza claro — o resultado é a ficha em preto e branco.
window.TEMA_SEM_NEN = '#eaecf0';

function setThemeColor(hex) {
    document.documentElement.style.setProperty('--theme-color-hex', hex);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if(result) {
        const r = parseInt(result[1], 16);
        const g = parseInt(result[2], 16);
        const b = parseInt(result[3], 16);
        document.documentElement.style.setProperty('--theme-rgb', `${r}, ${g}, ${b}`);
    }
}

function getNenPercentages(selectedId) {
    const types = ['INTENSIFICAÇÃO', 'TRANSMUTAÇÃO', 'MATERIALIZAÇÃO', 'ESPECIALIZAÇÃO', 'MANIPULAÇÃO', 'EMISSÃO'];
    const selectedIndex = types.indexOf(selectedId);
    const matrix = {};
    types.forEach((type, index) => {
        let diff = Math.abs(index - selectedIndex);
        if (diff > 3) diff = 6 - diff;
        let pct = 0;
        if (diff === 0) pct = 100; else if (diff === 1) pct = 80; else if (diff === 2) pct = 60; else if (diff === 3) pct = 40;
        if (type === 'ESPECIALIZAÇÃO' && diff !== 0) {
            pct = 0;
            if (selectedId === 'MATERIALIZAÇÃO' || selectedId === 'MANIPULAÇÃO') pct = 1;
        }
        matrix[type] = pct;
    });
    return matrix;
}

// --- DRAG AND DROP HANDLERS ---
window.handleDragStart = (e, idx) => {
    state.draggedPoolIdx = idx;
    e.dataTransfer.effectAllowed = 'move';
    e.target.classList.add('dragging');
};

window.handleDragEnd = (e) => {
    e.target.classList.remove('dragging');
};

window.handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('drop-zone-active');
};

window.handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drop-zone-active');
};

window.handleDrop = (e, attr) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drop-zone-active');
    if (state.draggedPoolIdx !== null) {
        state.selectedPoolIdx = state.draggedPoolIdx;
        assignToSlot(attr);
        state.draggedPoolIdx = null;
    }
};

// --- HELPER DE BÔNUS RACIAL ---
function getBonusRequirements(raceName) {
    const r = SYSTEM_DB.racas.find(x => x.nome === raceName);
    if (!r) return null;

    if (r.aumento_atributo === "Distribua 3 pontos em qualquer atributo") {
        return { type: 'wildcard', amount: 3 };
    }
    if (r.aumento_atributo === "Escolha +2") {
        return { type: 'wildcard', amount: 2 };
    }
    if (typeof r.aumento_atributo === 'object') {
        if (r.aumento_atributo.INT_ou_SAB) {
            return { type: 'choice', keys: ['INT', 'SAB'], amount: r.aumento_atributo.INT_ou_SAB };
        }
        if (r.aumento_atributo.Físico) {
            return { type: 'choice', keys: ['FOR', 'DES', 'CON'], amount: r.aumento_atributo.Físico };
        }
    }
    return null;
}

function getAllocatedTotal() {
    return Object.values(state.allocations).reduce((a, b) => a + b, 0);
}

function updateAllocation(attr, delta, limit) {
    const current = state.allocations[attr] || 0;
    const total = getAllocatedTotal();
    if (delta > 0 && total >= limit) return;
    if (delta < 0 && current <= 0) return;
    state.allocations[attr] = current + delta;
    render(true);
}

function updateChoiceAllocation(attr, amount) {
    state.allocations = { [attr]: amount };
    render(true);
}

// --- HEXÁGONO DE NEN ---
function renderNenHexagon(selectedId, interactive) {
    const percentages = getNenPercentages(selectedId);
    const currentClass = SYSTEM_DB.classes.find(c => c.id === selectedId);
    const color = currentClass ? currentClass.color : '#00ff9d';

    const center = {x: 50, y: 50};
    const points = SYSTEM_DB.classes.map(c => {
        const rad = (c.angle * Math.PI) / 180;
        const r = 35;
        return {
            id: c.id,
            x: 50 + (r * Math.cos(rad)),
            y: 50 + (r * Math.sin(rad))
        };
    });

    const selPoint = points.find(p => p.id === selectedId);
    const polyPoints = points.map(p => `${p.x},${p.y}`).join(' ');

    const nodesHtml = SYSTEM_DB.classes.map(c => {
        const pct = percentages[c.id];
        const isSelected = c.id === selectedId;
        const rad = (c.angle * Math.PI) / 180;
        const top = 50 + (35 * Math.sin(rad));
        const left = 50 + (35 * Math.cos(rad));

        let nodeContent = '';
        let borderStyle = '';

        if (isSelected) {
            borderStyle = `border-color: ${c.color}; background-color: ${c.color}20; box-shadow: 0 0 15px ${c.color}; transform: scale(1.2);`;
            nodeContent = `<span class="font-display font-black text-xs text-white drop-shadow-md">${pct}%</span>`;
        } else {
            const opacity = pct === 0 ? 0.2 : (pct / 100);
            borderStyle = `border-color: ${c.color}; opacity: ${0.5 + (opacity/2)}; transform: scale(${0.8 + (opacity * 0.2)});`;
            nodeContent = `<span class="font-display font-bold text-[10px]" style="color:${c.color}">${pct}%</span>`;
        }

        const clickAttr = interactive ? `onclick="selectNenType('${c.id}')"` : '';
        const cursor = interactive ? 'cursor-pointer' : 'cursor-default';

        return `
            <div class="absolute w-12 h-12 flex items-center justify-center ${cursor} transition-all duration-500 ease-out z-10"
                 style="top: ${top}%; left: ${left}%; transform: translate(-50%, -50%);"
                 ${clickAttr}>
                <div class="w-full h-full rounded-full border-2 bg-gray-950 flex items-center justify-center transition-all duration-300"
                     style="${borderStyle}">
                    ${nodeContent}
                </div>
                ${isSelected ? `<div class="absolute -inset-2 rounded-full border border-${c.color} opacity-30 animate-pulse"></div>` : ''}
            </div>
        `;
    }).join('');

    return `
        <div class="relative w-full aspect-square max-w-[320px] mx-auto my-4">
            <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
                <polygon points="${polyPoints}" fill="none" stroke="#1f2937" stroke-width="1" />
                ${points.map(p => `<line x1="50" y1="50" x2="${p.x}" y2="${p.y}" stroke="#1f2937" stroke-width="0.5" />`).join('')}
                ${selPoint ? `<line x1="50" y1="50" x2="${selPoint.x}" y2="${selPoint.y}" stroke="${color}" stroke-width="1.5" stroke-dasharray="2" class="animate-pulse">
                    <animate attributeName="stroke-dashoffset" from="10" to="0" dur="1s" repeatCount="indefinite" />
                </line>` : ''}
                <polygon points="${polyPoints}" fill="none" stroke="${color}" stroke-width="0.5" stroke-opacity="0.3" />
            </svg>
            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gray-900/80 rounded-full border border-gray-700 flex items-center justify-center backdrop-blur-sm z-0">
                <div class="text-[${color}] opacity-20"><i data-lucide="hexagon" size="32"></i></div>
            </div>
            ${nodesHtml}
        </div>
        <div class="text-center mt-2">
             <h3 class="text-2xl font-display font-black tracking-widest uppercase drop-shadow-lg transition-all duration-300" style="color: ${color};">${selectedId}</h3>
             ${interactive ? `<p class="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">Selecione seu tipo de Aura</p>` : ''}
        </div>
    `;
}

// ── Transferência de posse de ficha ───────────────────────────────────────────
// Admin e Mestre podem PEGAR PARA SI uma ficha de outro jogador (para corrigir um
// erro) ou ENTREGAR uma ficha que criaram (para quem só quer jogar). A posse é o
// user_id da linha no Supabase mais o char.userId dentro do JSON — os dois precisam
// andar juntos, senão a ficha some da lista do dono (foi o que causou o problema
// das fichas invisíveis).
//
// Apagar continua com a regra de sempre: o dono ATUAL sempre pode; um terceiro só
// se for admin. Mestre que entregou a ficha deixa de poder apagá-la.
window.podeTransferirFicha = function () {
    return !!(state.isAdmin || state.isMestre);
};

window.transferirFicha = async function (charId, novoDonoId, novoDonoNome) {
    if (!window.podeTransferirFicha()) return false;
    if (!charId || !novoDonoId) return false;

    // A ficha pode estar na minha lista ou na do jogador que estou visualizando.
    const origem = (state.characters || []).find(c => c.id === charId)
        || (state.viewingChars || []).find(c => c.id === charId);
    if (!origem) { alert('Ficha não encontrada.'); return false; }

    const copia = JSON.parse(JSON.stringify(origem));
    copia.userId = novoDonoId;
    copia.lastMod = new Date().toISOString();
    // Histórico de quem passou a ficha para quem, para o mestre poder auditar depois.
    copia.transferencias = [].concat(copia.transferencias || [], [{
        de: origem.userId || null,
        para: novoDonoId,
        porUsuario: state.user ? state.user.id : null,
        quando: copia.lastMod,
    }]);

    const ok = await sbUpsert('characters', {
        id: copia.id, user_id: novoDonoId, data: copia, last_mod: copia.lastMod,
    });
    if (!ok) { alert('Não foi possível transferir. Tente de novo.'); return false; }

    const minha = state.user && novoDonoId === state.user.id;
    if (minha) {
        // Peguei para mim: entra no meu cache local e na minha lista.
        try { localStorage.setItem('hxhrpg_' + copia.id, JSON.stringify(copia)); }
        catch (e) { state._quotaCheia = true; }
        if (!Array.isArray(state._cloudChars)) state._cloudChars = [];
        const i = state._cloudChars.findIndex(c => c && c.id === copia.id);
        if (i >= 0) state._cloudChars[i] = copia; else state._cloudChars.push(copia);
    } else {
        // Entreguei: sai do meu cache, senão continuaria aparecendo para mim.
        localStorage.removeItem('hxhrpg_' + copia.id);
        state._cloudChars = (state._cloudChars || []).filter(c => !c || c.id !== copia.id);
    }
    loadCharacters();
    render(true);
    if (window._showXpToast) {
        window._showXpToast(minha
            ? ('📥 "' + (copia.name || 'Ficha') + '" agora é sua')
            : ('📤 "' + (copia.name || 'Ficha') + '" entregue para ' + (novoDonoNome || novoDonoId)));
    }
    return true;
};

// Pegar uma ficha do jogador visualizado para si (mestre/admin corrigindo um erro).
window._pegarFicha = function (charId) {
    if (!state.user) return;
    const c = (state.viewingChars || []).find(x => x.id === charId);
    const nome = (c && c.name) || 'esta ficha';
    const dono = (state.viewingUser && state.viewingUser.username) || 'o jogador';
    if (!confirm('Pegar "' + nome + '" para você?\n\n'
        + 'A ficha sai da conta de ' + dono + ' e passa a ser sua. '
        + 'Você pode devolvê-la depois pelo botão de entregar, na sua lista.')) return;
    window.transferirFicha(charId, state.user.id, state.user.username);
};

// Entregar uma ficha própria para outro jogador (mestre criou e passa ao dono).
// A lista de destinatários vem do registro de usuários, o mesmo do painel de admin.
window._entregarFicha = function (charId) {
    if (!window.podeTransferirFicha()) return;
    const c = (state.characters || []).find(x => x.id === charId);
    if (!c) return;
    const reg = state.adminRegistry || { users: [] };
    const outros = (reg.users || []).filter(u => !state.user || u.id !== state.user.id);
    if (!outros.length) { alert('Nenhum outro usuário registrado para receber a ficha.'); return; }

    const tc = getComputedStyle(document.documentElement).getPropertyValue('--theme-color-hex').trim() || '#00ff9d';
    const ov = document.createElement('div');
    ov.id = 'entregar-overlay';
    ov.style.cssText = 'position:fixed;inset:0;background:#000000ee;display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px;font-family:Rajdhani,sans-serif';
    ov.innerHTML = '<div style="background:#0d1117;border:2px solid ' + tc + ';border-radius:20px;padding:18px;width:100%;max-width:400px;max-height:82vh;display:flex;flex-direction:column">'
        + '<div style="font-family:Orbitron,sans-serif;font-weight:900;font-size:12px;color:' + tc + ';text-transform:uppercase;letter-spacing:2px;margin-bottom:4px">📤 Entregar ficha</div>'
        + '<div style="font-size:10px;color:#9ca3af;margin-bottom:10px">"' + (c.name || 'Ficha') + '" passa a ser de quem você escolher. Depois disso, só o novo dono (ou um admin) pode apagá-la.</div>'
        + '<input id="entregar-busca" type="text" placeholder="🔎 Buscar jogador..." oninput="window._entregarFiltrar(this.value)" style="width:100%;box-sizing:border-box;padding:9px 11px;background:#0a0a0f;border:1px solid #374151;border-radius:9px;color:#fff;font-size:12px;outline:none;margin-bottom:8px">'
        + '<div id="entregar-lista" style="flex:1;overflow-y:auto"></div>'
        + '<button onclick="document.getElementById(\'entregar-overlay\').remove()" style="width:100%;margin-top:8px;padding:10px;border-radius:10px;background:#1f2937;border:1px solid #374151;color:#9ca3af;font-family:Orbitron,sans-serif;font-weight:900;font-size:9px;text-transform:uppercase;cursor:pointer">Cancelar</button>'
        + '</div>';
    document.body.appendChild(ov);
    window._entregarCharId = charId;
    window._entregarFiltrar('');
};

window._entregarFiltrar = function (termo) {
    const el = document.getElementById('entregar-lista'); if (!el) return;
    const reg = state.adminRegistry || { users: [] };
    const t = String(termo || '').toLowerCase();
    const lista = (reg.users || [])
        .filter(u => !state.user || u.id !== state.user.id)
        .filter(u => !t || String(u.username || '').toLowerCase().includes(t) || String(u.id).toLowerCase().includes(t));
    el.innerHTML = lista.length ? lista.map(u => {
        const g = String(u.id).startsWith('google_');
        return '<div onclick="window._entregarPara(\'' + u.id + '\',\'' + String(u.username || u.id).replace(/'/g, "\\'") + '\')" '
            + 'style="display:flex;align-items:center;gap:8px;background:#111827;border:1px solid #1f2937;border-radius:10px;padding:9px 11px;margin-bottom:6px;cursor:pointer">'
            + '<div style="flex:1;min-width:0"><div style="font-size:11px;font-weight:700;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + (u.username || u.id) + (g ? ' <span style="font-size:8px;color:#9ca3af">Google</span>' : '') + '</div>'
            + '<div style="font-size:8px;color:#4b5563;font-family:monospace">' + u.id + '</div></div></div>';
    }).join('') : '<div style="font-size:10px;color:#4b5563;text-align:center;padding:20px 0;font-style:italic">Nenhum jogador encontrado.</div>';
};

window._entregarPara = function (userId, username) {
    if (!confirm('Entregar a ficha para ' + username + '?\n\nEla sai da sua lista e você deixa de poder apagá-la.')) return;
    document.getElementById('entregar-overlay')?.remove();
    window.transferirFicha(window._entregarCharId, userId, username);
};
