// --- AUTH & LOGIN ---

// Escreve a sessão da Torre Celestial no localStorage compartilhado.
// Como HxH5e e Torre rodam na mesma origem, a Torre lê essa chave e pula o login.
function writeTorreSession(user, roles) {
    const rawAvatar = user.avatar;
    // Google returns a full URL; Discord returns a hash
    const avatarUrl = !rawAvatar ? null
        : rawAvatar.startsWith('http') ? rawAvatar
        : `https://cdn.discordapp.com/avatars/${user.id}/${rawAvatar}.png`;

    const session = {
        id:            user.id,
        username:      user.global_name || user.username || user.name || '',
        discriminator: user.discriminator || '0',
        avatar:        avatarUrl,
        roles:         roles || [],
        email:         user.email || null,
    };
    localStorage.setItem('hxh_hunter_session', JSON.stringify(session));
    if (!localStorage.getItem('hxh_tc_token')) {
        localStorage.setItem('hxh_tc_token', 'hxh_bridge');
    }
}

// ── A tela de autorização do Discord ────────────────────────────────────────
// A URL era `https://discord.com/API/oauth2/authorize`. O caminho /api/ é o da
// API REST, e o Cloudflare do Discord trata esse caminho como tráfego de bot:
// navegador batendo em /api/ apanha regra de WAF e leva 403 com o corpo
//     {"message": "internal network error", "code": 40333}
// Como o navegador estava NAVEGANDO (não fazendo fetch), esse JSON aparecia
// cru na tela, em discord.com, no lugar da tela de "Autorizar". E, por ser
// decisão de borda, dependia do IP: quem entrava por 4G (IP compartilhado de
// operadora) apanhava, quem entrava pelo wi-fi de casa passava. Era por isso
// que o erro pegava um apoiador e não os outros.
// A URL que o Discord documenta para MANDAR O NAVEGADOR é sem /api/ — o
// prefixo /api/oauth2/ só existe para token e revoke, que são fetch de verdade.
const DISCORD_AUTORIZAR = 'https://discord.com/oauth2/authorize';

function loginDiscord() {
    const scope = 'identify guilds.members.read';
    const url = `${DISCORD_AUTORIZAR}?client_id=${DISCORD_CONFIG.clientId}&redirect_uri=${encodeURIComponent(DISCORD_CONFIG.redirectUri)}&response_type=token&scope=${encodeURIComponent(scope)}`;
    window.location.href = url;
}

// ── O mesmo bloqueio, agora nas chamadas de API ─────────────────────────────
// /users/@me e /users/@me/guilds/.../member são API de verdade e seguem em
// /api/. Mas o mesmo Cloudflare pode barrar o IP do jogador e devolver 403 com
// o código 40333. Antes, esse 403 caía nos ramos de "não autorizado": o app
// dizia "Você não é membro do servidor oficial" para quem É membro, e deslogava.
// Agora a resposta é lida antes de acusar o jogador.
async function erroDeRede(res) {
    if (res.status !== 403) return false;
    try { const j = await res.clone().json(); return j && j.code === 40333; } catch (e) { return false; }
}
const AVISO_CLOUDFLARE =
    'O Discord bloqueou o acesso a partir da sua conexão (erro 40333 — bloqueio do '
  + 'Cloudflare, não é falha do app nem da sua conta).\n\n'
  + 'O que costuma resolver:\n'
  + '• trocar de rede — sair do 4G e usar o wi-fi, ou o contrário;\n'
  + '• desligar VPN, proxy ou DNS privado, se estiver usando;\n'
  + '• abrir em outro navegador ou numa aba anônima;\n'
  + '• entrar pelo app do Discord uma vez e tentar de novo.';

function logoutDiscord() {
    localStorage.removeItem('discord_access_token');
    localStorage.removeItem('hxh_hunter_session');
    localStorage.removeItem('hxh_tc_token');
    state.user = null;
    state.authorized = false;
    state.view = 'LOGIN';
    render();
}

function bypassLogin() {
    state.user = { username: 'Tester', id: '000000', avatar: null };
    state.authorized = true;
    state.view = 'LIST';
    render();
}

function bypassLoginAdmin() {
    state.user = { username: 'Tester Admin', id: '000000', avatar: null };
    state.authorized = true;
    state.isAdmin = true;
    state.isMestre = false;
    state.assignedPlayers = [];
    state.view = 'LIST';
    render();
}

function loginGoogle() {
    if (typeof google === 'undefined') {
        alert('Biblioteca do Google ainda carregando. Tente novamente em instantes.');
        return;
    }
    const client = google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CONFIG.clientId,
        scope: 'openid profile email',
        callback: async (response) => {
            if (response.error) {
                alert('Erro ao autenticar com Google: ' + response.error);
                return;
            }
            try {
                const profileRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                    headers: { Authorization: `Bearer ${response.access_token}` }
                });
                if (!profileRes.ok) throw new Error('Falha ao buscar perfil');
                const profile = await profileRes.json();

                localStorage.setItem('google_access_token', response.access_token);
                localStorage.removeItem('discord_access_token');
                localStorage.setItem('last_auth_provider', 'google');
                state.user = {
                    id: 'google_' + profile.sub,
                    username: profile.name,
                    email: profile.email,
                    avatar: profile.picture,
                    loginProvider: 'google'
                };
                if (await verificarBloqueio(state.user.id)) { negarAcessoBloqueado(); return; }
                state.authorized = true;
                state.view = 'LIST';
                writeTorreSession(state.user, ["1100984179845505044", "1100415887971991572"]);
                loadAdminRegistry().then(registry => {
                    state.adminRegistry = registry;
                    const roles = checkUserRoles(state.user.id, registry);
                    state.isAdmin = roles.isAdmin;
                    state.isMestre = roles.isMestre;
                    state.assignedPlayers = roles.assignedPlayers;
                    render(true);
                });
                render();
                syncFromCloud().then(() => { loadCharacters(); saveToCloudNow(); registerUserInRegistry(); render(true); });
            } catch (e) {
                console.error('Google Auth Error', e);
                alert('Erro ao buscar perfil do Google. Tente novamente.');
            }
        }
    });
    client.requestAccessToken();
}

function logoutGoogle() {
    const token = localStorage.getItem('google_access_token');
    if (token && typeof google !== 'undefined') {
        google.accounts.oauth2.revoke(token, () => {});
    }
    localStorage.removeItem('google_access_token');
    localStorage.removeItem('hxh_hunter_session');
    localStorage.removeItem('hxh_tc_token');
    state.user = null;
    state.authorized = false;
    state.view = 'LOGIN';
    render();
}

function logout() {
    if (state.user && state.user.loginProvider === 'google') {
        logoutGoogle();
    } else {
        logoutDiscord();
    }
}

async function checkDiscordAuth() {
    const _fragment = new URLSearchParams(window.location.hash.slice(1));
    const _freshDiscordToken = _fragment.get('access_token');
    if (_freshDiscordToken) {
        localStorage.removeItem('google_access_token');
        localStorage.setItem('last_auth_provider', 'discord');
    }

    const lastProvider = localStorage.getItem('last_auth_provider');
    const hasDiscordStored = !!localStorage.getItem('discord_access_token');
    const googleToken = !_freshDiscordToken
        && lastProvider === 'google'
        && !hasDiscordStored
        && localStorage.getItem('google_access_token');
    if (googleToken) {
        try {
            const profileRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: { Authorization: `Bearer ${googleToken}` }
            });
            if (profileRes.ok) {
                const profile = await profileRes.json();
                state.user = {
                    id: 'google_' + profile.sub,
                    username: profile.name,
                    email: profile.email,
                    avatar: profile.picture,
                    loginProvider: 'google'
                };
                if (await verificarBloqueio(state.user.id)) { negarAcessoBloqueado(); return; }
                state.authorized = true;
                state.view = 'LIST';
                writeTorreSession(state.user, ["1100984179845505044", "1100415887971991572"]);
                loadAdminRegistry().then(registry => {
                    state.adminRegistry = registry;
                    const roles = checkUserRoles(state.user.id, registry);
                    state.isAdmin = roles.isAdmin;
                    state.isMestre = roles.isMestre;
                    state.assignedPlayers = roles.assignedPlayers;
                    render(true);
                });
                render();
                syncFromCloud().then(() => { loadCharacters(); render(true); });
                return;
            }
        } catch (e) { /* token expirado, continua para Discord */ }
        localStorage.removeItem('google_access_token');
    }

    let accessToken = _freshDiscordToken;

    if (accessToken) {
        window.history.replaceState(null, null, window.location.pathname);
        localStorage.setItem('discord_access_token', accessToken);
        localStorage.setItem('last_auth_provider', 'discord');
    } else {
        accessToken = localStorage.getItem('discord_access_token');
    }

    if (!accessToken) {
        state.authorized = false;
        state.view = 'LOGIN';
        render();
        return;
    }

    try {
        const userRes = await fetch('https://discord.com/api/users/@me', {
            headers: { Authorization: `Bearer ${accessToken}` }
        });

        // 403/40333 não é token inválido: é a conexão do jogador barrada.
        // Deslogar aqui apagaria um token que está bom.
        if (await erroDeRede(userRes)) { alert(AVISO_CLOUDFLARE); state.view = 'LOGIN'; render(); return; }
        if (!userRes.ok) throw new Error('Invalid Token');
        const user = await userRes.json();
        state.user = user;

        if (await verificarBloqueio(user.id)) { negarAcessoBloqueado(); return; }

        if (PAID_USERS.includes(user.id) || ADMIN_USERS.includes(user.id)) {
            state.authorized = true;
            state.view = 'LIST';
            writeTorreSession(user, ["1100984179845505044", "1100415887971991572"]);
            loadAdminRegistry().then(registry => {
                state.adminRegistry = registry;
                const roles = checkUserRoles(user.id, registry);
                state.isAdmin = roles.isAdmin;
                state.isMestre = roles.isMestre;
                state.assignedPlayers = roles.assignedPlayers;
                render(true);
            });
            render();
            syncFromCloud().then(() => { loadCharacters(); saveToCloudNow(); registerUserInRegistry(); render(true); });
            return;
        }

        const memberRes = await fetch(`https://discord.com/api/users/@me/guilds/${DISCORD_CONFIG.guildId}/member`, {
            headers: { Authorization: `Bearer ${accessToken}` }
        });

        // Mesmo caso: sem isto, quem É membro ouvia que não era.
        if (await erroDeRede(memberRes)) { alert(AVISO_CLOUDFLARE); state.view = 'LOGIN'; render(); return; }

        if (memberRes.ok) {
            const member = await memberRes.json();
            if (member.roles && member.roles.includes(DISCORD_CONFIG.roleId)) {
                state.authorized = true;
                state.view = 'LIST';
                writeTorreSession(user, member.roles || []);
                loadAdminRegistry().then(registry => {
                    state.adminRegistry = registry;
                    const roles = checkUserRoles(user.id, registry);
                    state.isAdmin = roles.isAdmin;
                    state.isMestre = roles.isMestre;
                    state.assignedPlayers = roles.assignedPlayers;
                    render(true);
                });
            } else {
                alert('Acesso Negado: Você não possui o cargo necessário no servidor.');
                logoutDiscord();
                return;
            }
        } else {
            alert('Acesso Negado: Você não é membro do servidor oficial.');
            logoutDiscord();
            return;
        }
        render();
        syncFromCloud().then(() => { loadCharacters(); saveToCloudNow(); registerUserInRegistry(); render(true); });

    } catch (e) {
        console.error("Auth Error", e);
        logoutDiscord();
    }
}

// ══════════════════════════════════════════════════════════
//  ADMIN REGISTRY — gerenciamento de admins e mestres
// ══════════════════════════════════════════════════════════

async function loadAdminRegistry() {
    const [usersData, adminsData, mestresData, bloqueadosData] = await Promise.all([
        sbSelect('users', 'select=*'),
        sbSelect('admins', 'select=*'),
        sbSelect('mestres', 'select=*'),
        sbSelect('bloqueados', 'select=*')
    ]);
    if (!usersData || !adminsData || !mestresData) return null;
    const mestreMap = {};
    mestresData.forEach(m => {
        if (!mestreMap[m.mestre_id]) mestreMap[m.mestre_id] = [];
        mestreMap[m.mestre_id].push(m.player_id);
    });
    // bloqueados é opcional: se a leitura falhar, o painel continua funcionando sem a marcação.
    const bloqueados = {};
    (bloqueadosData || []).forEach(b => { bloqueados[b.user_id] = b; });
    return { admins: adminsData.map(a => a.user_id), mestres: mestreMap, users: usersData, bloqueados };
}

// ══════════════════════════════════════════════════════════
//  BLOQUEIO — quem recebeu o link mas não faz parte do ciclo
//  de playtesters/apoiadores. Checado antes de liberar o acesso.
// ══════════════════════════════════════════════════════════

async function verificarBloqueio(userId) {
    if (!userId || ADMIN_USERS.includes(userId)) return false;
    const rows = await sbSelect('bloqueados', `user_id=eq.${encodeURIComponent(userId)}&select=user_id`);
    // Falha de rede/tabela não bloqueia ninguém — melhor deixar entrar do que trancar todo mundo.
    return !!(rows && rows.length);
}

function negarAcessoBloqueado() {
    alert('Acesso bloqueado: sua conta não tem permissão para usar este app. Se acha que é um engano, fale com a administração.');
    logout();
}

async function adminBlockUser(targetUserId, motivo) {
    if (ADMIN_USERS.includes(targetUserId) || targetUserId === (state.user && state.user.id)) return;
    const ok = await sbUpsert('bloqueados', {
        user_id: targetUserId,
        bloqueado_por: state.user ? state.user.id : null,
        motivo: motivo || null
    });
    if (!ok) alert('Não foi possível bloquear. Tente novamente.');
    state.adminRegistry = await loadAdminRegistry();
    render(true);
}

async function adminUnblockUser(targetUserId) {
    const ok = await sbDelete('bloqueados', `user_id=eq.${encodeURIComponent(targetUserId)}`);
    if (!ok) alert('Não foi possível desbloquear. Tente novamente.');
    state.adminRegistry = await loadAdminRegistry();
    render(true);
}

async function registerUserInRegistry() {
    if (!state.user) return;
    await sbUpsert('users', { id: state.user.id, username: state.user.username, avatar: state.user.avatar, last_seen: new Date().toISOString() });
    const registry = await loadAdminRegistry();
    if (registry) state.adminRegistry = registry;
}

function checkUserRoles(userId, registry) {
    if (!registry) return { isAdmin: false, isMestre: false, assignedPlayers: [] };
    const isAdmin = (registry.admins || []).includes(userId) || ADMIN_USERS.includes(userId);
    const mestreData = (registry.mestres || {})[userId];
    const isMestre = !!mestreData;
    const assignedPlayerIds = mestreData || [];
    const assignedPlayers = (registry.users || []).filter(u => assignedPlayerIds.includes(u.id));
    return { isAdmin, isMestre, assignedPlayers };
}

async function adminGrantAdmin(targetUserId) {
    await sbUpsert('admins', { user_id: targetUserId });
    const registry = await loadAdminRegistry();
    state.adminRegistry = registry;
    render(true);
}

async function adminRevokeAdmin(targetUserId) {
    await sbDelete('admins', `user_id=eq.${targetUserId}`);
    const registry = await loadAdminRegistry();
    state.adminRegistry = registry;
    render(true);
}

async function adminAssignMestre(mestreId, playerIds) {
    await sbDelete('mestres', `mestre_id=eq.${mestreId}`);
    if (playerIds.length > 0) {
        await sbUpsert('mestres', playerIds.map(pid => ({ mestre_id: mestreId, player_id: pid })));
    }
    const registry = await loadAdminRegistry();
    state.adminRegistry = registry;
    render(true);
}

async function adminRevokeMestre(mestreId) {
    await adminAssignMestre(mestreId, []);
}

async function fetchUserChars(userId) {
    if (!userId) return [];
    const data = await sbSelect('characters', `user_id=eq.${userId}&select=data&order=last_mod.desc`);
    if (!data) return [];
    return data.map(row => row.data).filter(Boolean);
}

async function viewUserChars(user) {
    state.viewingUser = user;
    state.viewingChars = [];
    state.view = 'PLAYER_CHARS';
    render();
    const chars = await fetchUserChars(user.id);
    state.viewingChars = chars;
    render(true);
}

async function saveViewingChar(char) {
    const user = state.viewingUser;
    if (!user) return;
    char.lastMod = new Date().toISOString();
    await sbUpsert('characters', { id: char.id, user_id: user.id, data: char, last_mod: char.lastMod });
    const chars = await fetchUserChars(user.id);
    state.viewingChars = chars;
    render(true);
}
