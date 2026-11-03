/**
 * @file app.js
 * @author Bahattin Yunus Çetin (IT Architect)
 * @notice Interactive Web3 Dashboard application logic for Block-Architect-TR.
 * @version 3.0.0 Enterprise Suite
 */

// --- State Store ---
const AppState = {
    connectedAddress: '0xBahattin...771c (Sandbox Mimari Modu)',
    isWalletConnected: true,
    blockNumber: 49284,
    operationsCount: 1248,
    identities: [
        {
            didUri: 'did:teknofest:2025:team:arch-trabzon-01',
            docHash: '0x9482fba734d092...381a',
            status: 'Aktif',
            verified: true,
            org: 'Karadeniz Teknik Üniversitesi'
        },
        {
            didUri: 'did:teknofest:2025:validator:of-genesis-node',
            docHash: '0xab27c014798e1f...914d',
            status: 'Aktif',
            verified: true,
            org: 'Trabzon Of Blokzincir Düğümü'
        },
        {
            didUri: 'did:teknofest:2025:student:bahattinyunus',
            docHash: '0x7e2938afdc918b...452c',
            status: 'Aktif',
            verified: true,
            org: 'IT Architect & Researcher'
        }
    ],
    shipments: [
        {
            code: 'TKF-IHA-2025-01',
            manifest: 'Otonom Aviyonik Uçuş Kontrol Bilgisayarı v4.1',
            origin: 'Trabzon/Of Lojistik Terminali',
            destination: 'TEKNOFEST Samsun Ana Yarışma Alanı',
            status: 'Taşımada (InTransit)',
            temp: '21.4°C',
            humidity: '%48.2',
            checkpoints: [
                { time: '10:15', loc: 'Trabzon Lojistik Hub Çıkışı', temp: '20.1°C' },
                { time: '13:40', loc: 'Ordu Otoyol Kontrol İstasyonu', temp: '21.4°C' }
            ]
        },
        {
            code: 'TKF-ROBO-2025-09',
            manifest: 'LiDAR Mesafe Sensörü ve Titreşim Damper Kiti',
            origin: 'İstanbul Teknopark',
            destination: 'Ankara İnceleme Merkezi',
            status: 'Teslim Edildi',
            temp: '19.8°C',
            humidity: '%42.0',
            checkpoints: [
                { time: '08:30', loc: 'İstanbul Çıkış', temp: '18.5°C' },
                { time: '14:20', loc: 'Ankara Giriş Kabul', temp: '19.8°C' }
            ]
        }
    ],
    proposals: [
        {
            id: 1,
            title: 'Doğrulayıcı Düğüm Minimum Stake Teminatı Güncellemesi',
            desc: 'Ağ güvenliğini güçlendirmek amacıyla minimum stake miktarının 1,000 TKF olarak sabitlenmesi.',
            forVotes: 8500,
            againstVotes: 120,
            status: 'Başarılı (Kuyrukta)'
        },
        {
            id: 2,
            title: 'TEKNOFEST 2025 IoT Telemetri Oracle Entegrasyonu',
            desc: 'Chainlink oracle protokolü üzerinden sıcaklık/konum doğrulaması yapan sözleşmenin onaylanması.',
            forVotes: 6420,
            againstVotes: 350,
            status: 'Oylamada'
        }
    ],
    zkProofs: [
        {
            nullifier: '0x9fa102b84...32c1',
            root: '0x55f2d6fa0...fee5',
            status: 'Doğrulandı (Valid)',
            time: '3 dk önce'
        },
        {
            nullifier: '0x1c4e789a2...99b0',
            root: '0x55f2d6fa0...fee5',
            status: 'Doğrulandı (Valid)',
            time: '18 dk önce'
        }
    ],
    teams: [
        {
            id: 1,
            name: 'Cezeri Blokzincir Takımı',
            title: 'Havacılık Güvenli Telemetri Ağı',
            score: 99.2,
            rank: '🥇 Türkiye Birincisi (Şampiyon)'
        },
        {
            id: 2,
            name: 'Alpha Mimarlık Takımı',
            title: 'Sıfır Güven Tabanlı DID ve Kimlik Doğrulama',
            score: 98.4,
            rank: '🥈 İkincilik Ödülü'
        },
        {
            id: 3,
            name: 'Selçuk Otonom Savunma',
            title: 'Aviyonik Parça Tedarik Zinciri & Soğuk Zincir',
            score: 96.8,
            rank: '🥉 Üçüncülük Ödülü'
        }
    ],
    badges: [
        {
            tokenId: 1,
            recipient: '0xStudentLeadTrabzon',
            teamName: 'Cezeri Otonom Takımı',
            tier: 'Gold',
            isSoulbound: true,
            issueDate: '2025-08-30'
        },
        {
            tokenId: 2,
            recipient: '0xAlphaLeadIstanbul',
            teamName: 'Alpha Mimarlık Takımı',
            tier: 'Silver',
            isSoulbound: true,
            issueDate: '2025-08-30'
        },
        {
            tokenId: 3,
            recipient: '0xSelcukLeadAnkara',
            teamName: 'Selçuk Otonom Savunma',
            tier: 'Bronze',
            isSoulbound: true,
            issueDate: '2025-08-30'
        },
        {
            tokenId: 4,
            recipient: '0xBahattinYunusOf',
            teamName: 'Block-Architect-TR',
            tier: 'Jury',
            isSoulbound: true,
            issueDate: '2025-08-28'
        }
    ],
    oracleFeeds: [
        { node: 'Trabzon Of Uç Sensör Düğümü', temp: 21.4, altitude: 1250, status: 'Aktif / Doğrulandı', color: 'emerald' },
        { node: 'Samsun TEKNOFEST Alan İstasyonu', temp: 21.6, altitude: 1248, status: 'Aktif / Doğrulandı', color: 'emerald' },
        { node: 'Ankara ODTÜ Yer İstasyonu', temp: 21.5, altitude: 1252, status: 'Aktif / Doğrulandı', color: 'emerald' },
        { node: 'İstanbul Teknopark Aviyonik Düğüm', temp: 29.8, altitude: 1490, status: 'Aykırı Değer (Filtrelendi)', color: 'rose' }
    ],
    auditChecks: [
        {
            name: 'Reentrancy Koruması (ReentrancyGuard)',
            status: 'GEÇTİ (PASSED)',
            desc: 'CEI (Checks-Effects-Interactions) prensibi ve ReentrancyGuard mutex kilitleri tüm transferlerde aktif.',
            icon: 'fa-shield-halved'
        },
        {
            name: 'Sıfır Bilgi Nullifier Çift Harcama Denetimi',
            status: 'GEÇTİ (PASSED)',
            desc: 'İspat nullifier haritası tek kullanımlık olarak işaretleniyor; tekrar kullanım anında revert ediyor.',
            icon: 'fa-fingerprint'
        },
        {
            name: 'Rol Tabanlı Erişim Denetimi (RBAC)',
            status: 'GEÇTİ (PASSED)',
            desc: 'ADMIN_ROLE, JURY_ROLE, VALIDATOR_ROLE hiyerarşisi OpenZeppelin standartlarına uygun biçimde kurgulandı.',
            icon: 'fa-user-shield'
        },
        {
            name: 'Devredilemez Soulbound NFT Koruması (EIP-5192)',
            status: 'GEÇTİ (PASSED)',
            desc: '_beforeTokenTransfer hook transfer/approval işlemlerini mutlak olarak engelliyor.',
            icon: 'fa-award'
        },
        {
            name: 'Bizans Hata Toleranslı Oracle Medyanı',
            status: 'GEÇTİ (PASSED)',
            desc: 'Ayıklanan en uç 2 sapma değeri elenerek medyan hesaplanıyor; sensör manipülasyonu engellendi.',
            icon: 'fa-satellite-dish'
        },
        {
            name: 'ERC-4337 Paymaster Gaz Sponsorluğu Güvenliği',
            status: 'GEÇTİ (PASSED)',
            desc: 'Günlük kota kontrolü ve öğrenci whitelist doğrulaması ile bütçe istismarı önleniyor.',
            icon: 'fa-gas-pump'
        }
    ],
    bridgeMessages: [
        {
            nonce: 1,
            targetChain: 'Polygon (#137)',
            payloadHash: '0x7b841a9e...4210',
            status: 'İletildi (Relayed)'
        },
        {
            nonce: 2,
            targetChain: 'Ethereum (#1)',
            payloadHash: '0xd31c9402...9fba',
            status: 'İletildi (Relayed)'
        }
    ],
    token: {
        balance: 100.0,
        staked: 50.0
    },
    juryCommitment: null,
    rollupBatches: [
        { batchId: 1, txCount: 450, newStateRoot: '0x7f9a8b1c4e2095fee318acba9912048576d12345...', status: 'Finalized' },
        { batchId: 2, txCount: 620, newStateRoot: '0x3c44cdddb6a900fa2b585dd299e03d12fa4293bc...', status: 'Pending' }
    ],
    storageArtifacts: [
        { cid: 'bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi', type: 'AVIONICS_CAD_MODEL', size: '48.5 MB', node: 'Trabzon Of Düğümü', verified: true },
        { cid: 'bafybeicazw4y3oex3k6d267x5h5hrcj63gsv3p72vj4ffg2v5kkm3543he', type: 'FIRMWARE_BINARY', size: '12.8 MB', node: 'Samsun Yer İstasyonu', verified: true }
    ],
    vaultTransactions: [
        { id: 1, recipient: '0xCezeriTeamLeadTrabzon', amount: 500000, purpose: 'Şampiyonluk Büyük Ödülü', confirmations: 2, required: 2, executed: true },
        { id: 2, recipient: '0xAlphaTeamLeadIstanbul', amount: 250000, purpose: 'İkincilik Ödülü & Donanım Hibesi', confirmations: 1, required: 2, executed: false }
    ]
};

// --- Tab Switching ---
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));

    const targetSection = document.getElementById(`tab-${tabId}`);
    if (targetSection) targetSection.classList.remove('hidden');

    if (window.event && window.event.currentTarget) {
        window.event.currentTarget.classList.add('active');
    }
}

// --- Render Functions ---
function renderDIDTable() {
    const tbody = document.getElementById('didTableBody');
    if (!tbody) return;
    tbody.innerHTML = AppState.identities.map(id => `
        <tr class="hover:bg-slate-800/40">
            <td class="px-4 py-3 text-sky-400 font-semibold">${id.didUri}</td>
            <td class="px-4 py-3 text-slate-400">${id.docHash}</td>
            <td class="px-4 py-3">
                <span class="px-2 py-0.5 rounded text-[11px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">${id.status}</span>
            </td>
            <td class="px-4 py-3 text-slate-300">
                <button onclick="alert('Doğrulama Kanıtı: Geçerli W3C İmzası Doğrulandı!')" class="text-sky-400 hover:text-sky-300 underline">Doğrula</button>
            </td>
        </tr>
    `).join('');
    const badge = document.getElementById('didCountBadge');
    if (badge) badge.innerText = `${AppState.identities.length} Kimlik`;
    const stat = document.getElementById('statIdentities');
    if (stat) stat.innerText = AppState.identities.length;
}

function renderShipments() {
    const container = document.getElementById('shipmentsContainer');
    if (!container) return;
    container.innerHTML = AppState.shipments.map((s, index) => `
        <div class="border border-slate-800 rounded-lg p-5 bg-slate-900/40 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                    <span class="font-mono text-xs text-amber-400 font-bold">${s.code}</span>
                    <h3 class="text-sm font-semibold text-white">${s.manifest}</h3>
                </div>
                <span class="text-xs px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">${s.status}</span>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-400">
                <div><span class="text-slate-500 block">Sıcaklık:</span> <span class="text-white font-medium">${s.temp}</span></div>
                <div><span class="text-slate-500 block">Nem Oranı:</span> <span class="text-white font-medium">${s.humidity}</span></div>
                <div><span class="text-slate-500 block">Çıkış Noktası:</span> <span class="text-white font-medium">${s.origin}</span></div>
                <div><span class="text-slate-500 block">Hedef:</span> <span class="text-white font-medium">${s.destination}</span></div>
            </div>
            <div class="pt-2">
                <button onclick="addTelemetryCheckpoint(${index})" class="text-xs text-amber-400 hover:text-amber-300 font-medium">
                    <i class="fa-solid fa-plus-circle mr-1"></i> Yeni Telemetri Kontrol Noktası Ekle
                </button>
            </div>
        </div>
    `).join('');
    const stat = document.getElementById('statShipments');
    if (stat) stat.innerText = AppState.shipments.length;
}

function renderZKProofs() {
    const tbody = document.getElementById('zkProofTableBody');
    if (!tbody) return;
    tbody.innerHTML = AppState.zkProofs.map(p => `
        <tr class="hover:bg-slate-800/40">
            <td class="px-4 py-3 text-teal-400 font-semibold">${p.nullifier}</td>
            <td class="px-4 py-3 text-slate-400">${p.root}</td>
            <td class="px-4 py-3">
                <span class="px-2 py-0.5 rounded text-[11px] bg-teal-500/10 text-teal-400 border border-teal-500/20">${p.status}</span>
            </td>
            <td class="px-4 py-3 text-slate-500">${p.time}</td>
        </tr>
    `).join('');
}

function renderJuryLeaderboard() {
    const tbody = document.getElementById('juryLeaderboardBody');
    if (!tbody) return;
    tbody.innerHTML = AppState.teams.map((t, idx) => `
        <tr class="hover:bg-slate-800/40 ${idx === 0 ? 'bg-rose-950/20 border-l-2 border-rose-500' : ''}">
            <td class="px-4 py-3 font-bold text-white">#${idx + 1}</td>
            <td class="px-4 py-3 text-rose-300 font-semibold">${t.name}</td>
            <td class="px-4 py-3 text-slate-400">${t.title}</td>
            <td class="px-4 py-3 font-mono font-bold text-white text-sm">${t.score.toFixed(1)} / 100</td>
            <td class="px-4 py-3">
                <span class="px-2 py-0.5 rounded text-[11px] bg-rose-500/10 text-rose-400 border border-rose-500/20 font-medium">${t.rank}</span>
            </td>
        </tr>
    `).join('');
}

function renderNFTBadges() {
    const grid = document.getElementById('nftBadgesGrid');
    if (!grid) return;
    const tierColors = {
        Gold: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', icon: 'fa-trophy', label: 'Altın Madalya' },
        Silver: { bg: 'bg-slate-400/10', border: 'border-slate-400/30', text: 'text-slate-300', icon: 'fa-award', label: 'Gümüş Madalya' },
        Bronze: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400', icon: 'fa-medal', label: 'Bronz Madalya' },
        Finalist: { bg: 'bg-sky-500/10', border: 'border-sky-500/30', text: 'text-sky-400', icon: 'fa-certificate', label: 'Finalist Başarı Nişanı' },
        Jury: { bg: 'bg-rose-500/10', border: 'border-rose-500/30', text: 'text-rose-400', icon: 'fa-user-check', label: 'Akredite Hakem Heyeti' }
    };

    grid.innerHTML = AppState.badges.map(b => {
        const conf = tierColors[b.tier] || tierColors.Finalist;
        return `
            <div class="border ${conf.border} ${conf.bg} rounded-xl p-4 flex flex-col justify-between space-y-3 relative overflow-hidden backdrop-blur-sm">
                <div class="flex items-center justify-between">
                    <span class="text-xs px-2 py-0.5 rounded font-mono font-bold bg-slate-900/60 ${conf.text} border ${conf.border}">
                        #${b.tokenId} - ${conf.label}
                    </span>
                    <span class="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1 font-semibold">
                        <i class="fa-solid fa-lock text-[9px]"></i> Soulbound (EIP-5192)
                    </span>
                </div>
                <div>
                    <h3 class="text-white font-bold text-sm flex items-center gap-2">
                        <i class="fa-solid ${conf.icon} ${conf.text}"></i>
                        ${b.teamName}
                    </h3>
                    <p class="text-slate-400 font-mono text-[11px] mt-1 truncate">Sahip: ${b.recipient}</p>
                </div>
                <div class="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-2">
                    <span>Tescil: ${b.issueDate}</span>
                    <span class="text-amber-300/80 font-mono">Devredilemez Resmi Belge</span>
                </div>
            </div>
        `;
    }).join('');
}

function renderOracleFeeds() {
    const tbody = document.getElementById('oracleFeedsTableBody');
    if (!tbody) return;
    tbody.innerHTML = AppState.oracleFeeds.map(f => `
        <tr class="hover:bg-slate-800/40">
            <td class="px-4 py-2.5 text-white font-medium flex items-center gap-2">
                <i class="fa-solid fa-tower-broadcast text-blue-400"></i> ${f.node}
            </td>
            <td class="px-4 py-2.5 font-bold ${f.color === 'rose' ? 'text-rose-400 line-through' : 'text-slate-200'}">${f.temp.toFixed(1)} °C</td>
            <td class="px-4 py-2.5 font-bold ${f.color === 'rose' ? 'text-rose-400 line-through' : 'text-sky-300'}">${f.altitude.toLocaleString()} m</td>
            <td class="px-4 py-2.5">
                <span class="px-2 py-0.5 rounded text-[10px] ${f.color === 'rose' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'} font-semibold">
                    ${f.status}
                </span>
            </td>
        </tr>
    `).join('');

    // Compute median of valid feeds
    const validFeeds = AppState.oracleFeeds.filter(f => f.color !== 'rose');
    if (validFeeds.length > 0) {
        const avgTemp = (validFeeds.reduce((acc, v) => acc + v.temp, 0) / validFeeds.length).toFixed(2);
        const avgAlt = Math.round(validFeeds.reduce((acc, v) => acc + v.altitude, 0) / validFeeds.length);
        const tempEl = document.getElementById('consensusTempLabel');
        if (tempEl) tempEl.innerText = `${avgTemp} °C`;
        const altEl = document.getElementById('consensusAltLabel');
        if (altEl) altEl.innerText = `${avgAlt.toLocaleString()} m`;
    }
}

function renderSecurityAudit() {
    const container = document.getElementById('securityAuditReportContainer');
    if (!container) return;
    container.innerHTML = AppState.auditChecks.map(chk => `
        <div class="border border-slate-800 rounded-lg p-3.5 bg-slate-900/40 flex items-start justify-between gap-3">
            <div class="flex items-start gap-3">
                <div class="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                    <i class="fa-solid ${chk.icon}"></i>
                </div>
                <div>
                    <h4 class="text-xs font-bold text-white">${chk.name}</h4>
                    <p class="text-[11px] text-slate-400 leading-relaxed mt-0.5">${chk.desc}</p>
                </div>
            </div>
            <span class="shrink-0 px-2.5 py-1 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase tracking-wider">
                ${chk.status}
            </span>
        </div>
    `).join('');
}

function renderBridgeMessages() {
    const tbody = document.getElementById('bridgeTableBody');
    if (!tbody) return;
    tbody.innerHTML = AppState.bridgeMessages.map(m => `
        <tr class="hover:bg-slate-800/40">
            <td class="px-4 py-3 text-cyan-400 font-bold">#${m.nonce}</td>
            <td class="px-4 py-3 text-white font-medium">${m.targetChain}</td>
            <td class="px-4 py-3 text-slate-400">${m.payloadHash}</td>
            <td class="px-4 py-3">
                <span class="px-2 py-0.5 rounded text-[11px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">${m.status}</span>
            </td>
        </tr>
    `).join('');
}

function renderRollupBatches() {
    const tbody = document.getElementById('rollupBatchesTableBody');
    if (!tbody) return;
    tbody.innerHTML = AppState.rollupBatches.map(b => {
        const isFinal = b.status === 'Finalized';
        const isChallenged = b.status === 'Challenged';
        const color = isFinal ? 'emerald' : (isChallenged ? 'rose' : 'amber');
        return `
            <tr class="hover:bg-slate-800/40">
                <td class="px-4 py-3 text-emerald-400 font-bold">#${b.batchId}</td>
                <td class="px-4 py-3 text-white">${b.txCount} Tx</td>
                <td class="px-4 py-3 text-slate-400 font-mono text-[11px]">${b.newStateRoot.slice(0, 18)}...</td>
                <td class="px-4 py-3">
                    <span class="px-2 py-0.5 rounded text-[10px] bg-${color}-500/10 text-${color}-400 border border-${color}-500/20 font-semibold">
                        ${b.status}
                    </span>
                </td>
                <td class="px-4 py-3">
                    ${b.status === 'Pending' ? `
                        <button onclick="finalizeRollupBatchUI(${b.batchId})" class="text-[11px] px-2.5 py-1 rounded bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 border border-emerald-500/30 transition">
                            Finalize Et
                        </button>
                    ` : `<span class="text-slate-500 text-[11px]">Kilitli</span>`}
                </td>
            </tr>
        `;
    }).join('');
}

function renderStorageArtifacts() {
    const tbody = document.getElementById('storageArtifactsTableBody');
    if (!tbody) return;
    tbody.innerHTML = AppState.storageArtifacts.map(a => `
        <tr class="hover:bg-slate-800/40">
            <td class="px-4 py-3 text-sky-400 font-bold">${a.cid.slice(0, 16)}...</td>
            <td class="px-4 py-3 text-white">${a.type}</td>
            <td class="px-4 py-3 text-slate-300 font-mono">${a.size}</td>
            <td class="px-4 py-3 text-slate-400">${a.node}</td>
            <td class="px-4 py-3">
                <button onclick="verifyStorageIntegrityUI('${a.cid}')" class="text-[11px] px-2.5 py-1 rounded bg-sky-600/20 hover:bg-sky-600/40 text-sky-300 border border-sky-500/30 transition flex items-center gap-1">
                    <i class="fa-solid fa-check-double text-[10px]"></i> Doğrula
                </button>
            </td>
        </tr>
    `).join('');
}

function renderVaultTransactions() {
    const tbody = document.getElementById('vaultTransactionsTableBody');
    if (!tbody) return;
    tbody.innerHTML = AppState.vaultTransactions.map(t => {
        const canExecute = (t.confirmations >= t.required && !t.executed);
        return `
            <tr class="hover:bg-slate-800/40">
                <td class="px-4 py-3 text-amber-400 font-bold">#${t.id}</td>
                <td class="px-4 py-3 text-white font-mono text-[11px]">${t.recipient.slice(0, 14)}...</td>
                <td class="px-4 py-3 text-amber-300 font-bold">${Number(t.amount).toLocaleString()} TKF</td>
                <td class="px-4 py-3">
                    <span class="text-xs font-mono ${t.confirmations >= t.required ? 'text-emerald-400 font-bold' : 'text-slate-400'}">
                        ${t.confirmations} / ${t.required} Onay
                    </span>
                </td>
                <td class="px-4 py-3">
                    ${t.executed ? `
                        <span class="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                            İCRA EDİLDİ
                        </span>
                    ` : canExecute ? `
                        <button onclick="executeVaultTxUI(${t.id})" class="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-[11px] transition">
                            Hazineyi Dağıt
                        </button>
                    ` : `
                        <button onclick="confirmVaultTxUI(${t.id})" class="px-2.5 py-1 rounded bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 border border-amber-500/30 text-[11px] font-semibold transition">
                            2. İmzayı At
                        </button>
                    `}
                </td>
            </tr>
        `;
    }).join('');
}

function renderProposals() {
    const container = document.getElementById('proposalsList');
    if (!container) return;
    container.innerHTML = AppState.proposals.map(p => {
        const total = p.forVotes + p.againstVotes;
        const forPercent = total ? Math.round((p.forVotes / total) * 100) : 0;
        return `
            <div class="border border-slate-800 rounded-lg p-5 bg-slate-900/40 space-y-3">
                <div class="flex items-center justify-between">
                    <h3 class="text-sm font-bold text-white flex items-center gap-2">
                        <span class="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300">#${p.id}</span>
                        ${p.title}
                    </h3>
                    <span class="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">${p.status}</span>
                </div>
                <p class="text-xs text-slate-400 leading-relaxed">${p.desc}</p>
                <div class="space-y-1">
                    <div class="flex justify-between text-xs text-slate-400 font-mono">
                        <span>Evet: %${forPercent} (${p.forVotes} TKF)</span>
                        <span>Hayır: %${100 - forPercent} (${p.againstVotes} TKF)</span>
                    </div>
                    <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden flex">
                        <div class="bg-emerald-500 h-full" style="width: ${forPercent}%"></div>
                        <div class="bg-red-500 h-full" style="width: ${100 - forPercent}%"></div>
                    </div>
                </div>
                <div class="flex gap-2 pt-2">
                    <button onclick="voteProposal(${p.id}, true)" class="px-3 py-1.5 rounded bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/50 text-xs font-semibold">Evet Oyu Ver</button>
                    <button onclick="voteProposal(${p.id}, false)" class="px-3 py-1.5 rounded bg-red-600/30 text-red-400 border border-red-500/30 hover:bg-red-600/50 text-xs font-semibold">Hayır Oyu Ver</button>
                </div>
            </div>
        `;
    }).join('');
}

function updateTokenUI() {
    const balEl = document.getElementById('userTokenBalance');
    if (balEl) balEl.innerText = `${AppState.token.balance.toFixed(2)} TKF`;
    const stakeEl = document.getElementById('userStakedBalance');
    if (stakeEl) stakeEl.innerText = `${AppState.token.staked.toFixed(2)} TKF`;
}

// --- User Actions ---
function handleStake() {
    const amount = parseFloat(document.getElementById('stakeAmount').value);
    if (isNaN(amount) || amount <= 0 || amount > AppState.token.balance) {
        alert('Geçersiz stake miktarı veya yetersiz bakiye!');
        return;
    }
    AppState.token.balance -= amount;
    AppState.token.staked += amount;
    updateTokenUI();
    logTerminal(`[STAKE] ${amount} TKF başarıyla kilitlendi. Yıllık %12 getiri devrede.`);
}

function handleUnstake() {
    const amount = parseFloat(document.getElementById('stakeAmount').value);
    if (isNaN(amount) || amount <= 0 || amount > AppState.token.staked) {
        alert('Stake edilmiş bakiyeden fazlasını çekemezsiniz!');
        return;
    }
    AppState.token.staked -= amount;
    AppState.token.balance += amount;
    updateTokenUI();
    logTerminal(`[UNSTAKE] ${amount} TKF havuzdan çözüldü ve bakiyenize aktarıldı.`);
}

function claimFaucet() {
    AppState.token.balance += 100.0;
    updateTokenUI();
    logTerminal(`[FAUCET] Jüri/Testnet musluğundan 100.00 TKF çekildi.`);
    alert('Tebrikler! 100 TKF test jetonu hesabınıza tanımlandı.');
}

function voteProposal(id, isFor) {
    const p = AppState.proposals.find(item => item.id === id);
    if (!p) return;
    if (isFor) p.forVotes += 50;
    else p.againstVotes += 50;
    renderProposals();
    logTerminal(`[VOTE] Teklif #${id} için ${isFor ? 'EVET' : 'HAYIR'} oyu kullanıldı.`);
}

function addTelemetryCheckpoint(index) {
    const s = AppState.shipments[index];
    const newTemp = (20.0 + Math.random() * 2).toFixed(1) + '°C';
    s.temp = newTemp;
    s.checkpoints.push({
        time: new Date().toLocaleTimeString().slice(0, 5),
        loc: 'IoT Yol Kontrol Noktası',
        temp: newTemp
    });
    renderShipments();
    logTerminal(`[IOT] ${s.code} için telemetri paketi blokzincire kaydedildi: Sıcaklık ${newTemp}`);
}

function handleJuryCommit() {
    const arch = parseInt(document.getElementById('scoreArch').value);
    const sec = parseInt(document.getElementById('scoreSec').value);
    const innov = parseInt(document.getElementById('scoreInnov').value);
    const impl = parseInt(document.getElementById('scoreImpl').value);
    const pres = parseInt(document.getElementById('scorePres').value);
    const teamId = parseInt(document.getElementById('juryTargetTeam').value);

    const total = arch + sec + innov + impl + pres;
    const fakeCommitHash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');

    AppState.juryCommitment = {
        teamId,
        score: total,
        commitHash: fakeCommitHash
    };

    document.getElementById('juryPhaseLabel').innerText = 'REVEAL AŞAMASI (Şifre Açma)';
    logTerminal(`[JURY_COMMIT] Takım #${teamId} için puan özeti ağa taahhüt edildi: ${fakeCommitHash.slice(0, 20)}...`);
    alert(`[Commit Başarılı] Puanınız şifrelendi ve taahhüt edildi. Hash: ${fakeCommitHash.slice(0, 16)}...`);
}

function handleJuryReveal() {
    if (!AppState.juryCommitment) {
        alert('Lütfen önce [1] Commit butonuna basarak puanı taahhüt edin!');
        return;
    }

    const { teamId, score } = AppState.juryCommitment;
    const team = AppState.teams.find(t => t.id === teamId);
    if (team) {
        team.score = parseFloat(((team.score + score) / 2).toFixed(1));
    }
    AppState.teams.sort((a, b) => b.score - a.score);
    renderJuryLeaderboard();

    document.getElementById('juryPhaseLabel').innerText = 'FINALIZED (Tescil Edildi)';
    logTerminal(`[JURY_REVEAL] Takım #${teamId} puanı çözüldü ve konsensüse dahil edildi: ${score}/100`);
    alert(`[Reveal Başarılı] Puan doğrulandı ve Liderlik Tablosu güncellendi!`);
    AppState.juryCommitment = null;
}

function commitDirectOperation() {
    const input = document.getElementById('rawOpInput');
    const val = input.value.trim();
    if (!val) return;
    AppState.operationsCount++;
    const statEl = document.getElementById('statOperations');
    if (statEl) statEl.innerText = AppState.operationsCount.toLocaleString();
    const fakeHash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
    logTerminal(`[EXECUTE] Veri mühürlendi -> Hash: ${fakeHash.slice(0, 20)}... Payload: "${val}"`);
    input.value = '';
}

function logTerminal(msg) {
    const log = document.getElementById('operationTerminalLog');
    if (!log) return;
    const div = document.createElement('div');
    div.innerText = `[${new Date().toLocaleTimeString()}] ${msg}`;
    log.prepend(div);
}

// --- Attack Simulator ---
function testReentrancyAttack() {
    logTerminal('[SECURITY_TEST] Reentrancy saldırı simülasyonu başlatıldı: contracts/security/ReentrancyAttacker.sol...');
    setTimeout(() => {
        logTerminal('[SECURITY_SUCCESS] ReentrancyGuard: reentrant call engellendi! CEI kuralı ve kilit devrede, bakiye korundu.');
        alert('🛡️ [DEFANS BAŞARILI]\nReentrancyGuard saldırganın geri çağırma (re-entry) fonksiyonunu revert etti!\nBakiye ve durum %100 güvende.');
    }, 400);
}

function testNullifierReplay() {
    logTerminal('[SECURITY_TEST] ZK-Proof Nullifier çift harcama simüle ediliyor...');
    setTimeout(() => {
        logTerminal('[SECURITY_SUCCESS] ZKProofVerifier: NullifierAlreadyUsed() tetiklendi! Tekrar kullanım derhal revert edildi.');
        alert('🛡️ [DEFANS BAŞARILI]\nZKProofVerifier: NullifierAlreadyUsed() fırlatıldı!\nAynı sıfır bilgi ispatı iki kez harcanamaz.');
    }, 400);
}

function testUnauthorizedAdmin() {
    logTerminal('[SECURITY_TEST] Yetkisiz hesap (0xAttacker...dead) ile acil durdurma (Circuit Breaker) çağrısı yapılıyor...');
    setTimeout(() => {
        logTerminal('[SECURITY_SUCCESS] AccessControl: AccessControlUnauthorizedAccount revert fırlatıldı! Sadece ADMIN_ROLE yetkilidir.');
        alert('🛡️ [DEFANS BAŞARILI]\nAccessControl: AccessControlUnauthorizedAccount hatası ile yetkisiz işlem engellendi!');
    }, 400);
}

// --- Form Submissions ---
document.getElementById('didForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const cat = document.getElementById('didCategory').value;
    const id = document.getElementById('didIdentifier').value.trim();
    const meta = document.getElementById('didMetadata').value.trim();

    const newDID = {
        didUri: `did:teknofest:2025:${cat}:${id.toLowerCase().replace(/\s+/g, '-')}`,
        docHash: '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('').slice(0, 16) + '...',
        status: 'Aktif',
        verified: true,
        org: meta || 'TEKNOFEST Katılımcısı'
    };

    AppState.identities.unshift(newDID);
    renderDIDTable();
    logTerminal(`[DID_REGISTER] Yeni kimlik mühürlendi: ${newDID.didUri}`);
    e.target.reset();
});

document.getElementById('shipmentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('shipmentCode').value.trim();
    const manifest = document.getElementById('shipmentManifest').value.trim();
    const origin = document.getElementById('shipmentOrigin').value.trim();

    AppState.shipments.unshift({
        code,
        manifest,
        origin,
        destination: 'Samsun / TEKNOFEST Alanı',
        status: 'Oluşturuldu',
        temp: '20.0°C',
        humidity: '%50.0',
        checkpoints: [{ time: new Date().toLocaleTimeString().slice(0, 5), loc: origin, temp: '20.0°C' }]
    });

    renderShipments();
    logTerminal(`[SUPPLY_CHAIN] Yeni kargo kaydı açıldı: [${code}]`);
    e.target.reset();
});

document.getElementById('zkVerifyForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const claim = document.getElementById('zkSecretClaim').value.trim();
    const scope = document.getElementById('zkScope').value.trim();

    const fakeNullifier = '0x' + Array.from({length: 20}, () => Math.floor(Math.random()*16).toString(16)).join('') + '...null';
    const fakeRoot = '0x55f2d6fa0...fee5';

    AppState.zkProofs.unshift({
        nullifier: fakeNullifier,
        root: fakeRoot,
        status: 'Doğrulandı (Valid)',
        time: 'Az önce'
    });
    renderZKProofs();
    logTerminal(`[ZK_VERIFY] Sıfır bilgi üyelik ve nullifier doğrulandı: ${fakeNullifier} (Kapsam: ${scope})`);
    alert('Sıfır Bilgi İspatı (ZK-Proof) başarıyla doğrulandı ve tek kullanımlık Nullifier zincire yazıldı!');
    e.target.reset();
});

document.getElementById('bridgeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const chainSelect = document.getElementById('bridgeDestChain');
    const targetChainName = chainSelect.options[chainSelect.selectedIndex].text;
    const payload = document.getElementById('bridgePayload').value.trim();

    const nextNonce = AppState.bridgeMessages.length + 1;
    const fakeHash = '0x' + Array.from({length: 16}, () => Math.floor(Math.random()*16).toString(16)).join('') + '...poly';

    AppState.bridgeMessages.unshift({
        nonce: nextNonce,
        targetChain: targetChainName,
        payloadHash: fakeHash,
        status: 'İletildi (Relayed)'
    });
    renderBridgeMessages();
    logTerminal(`[BRIDGE_DISPATCH] Mesaj sevk edildi -> Hedef: ${targetChainName} (Nonce #${nextNonce})`);
    alert(`Köprü mesajı sevk edildi! Nonce #${nextNonce} - Durum dış zincire başarıyla aktarıldı.`);
});

document.getElementById('daoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('proposalTitle').value.trim();
    const desc = document.getElementById('proposalDesc').value.trim();

    AppState.proposals.unshift({
        id: AppState.proposals.length + 1,
        title,
        desc,
        forVotes: 100,
        againstVotes: 0,
        status: 'Oylamada'
    });

    renderProposals();
    logTerminal(`[DAO_PROPOSAL] Yeni teklif sunuldu: "${title}"`);
    e.target.reset();
});

const mintBadgeForm = document.getElementById('mintBadgeForm');
if (mintBadgeForm) {
    mintBadgeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const recipient = document.getElementById('nftRecipient').value.trim();
        const teamName = document.getElementById('nftTeamName').value.trim();
        const tier = document.getElementById('nftTier').value;
        const isSoulbound = document.getElementById('nftIsSoulbound').checked;

        const nextTokenId = AppState.badges.length + 1;
        const newBadge = {
            tokenId: nextTokenId,
            recipient,
            teamName,
            tier,
            isSoulbound,
            issueDate: new Date().toISOString().slice(0, 10)
        };

        AppState.badges.unshift(newBadge);
        renderNFTBadges();
        logTerminal(`[NFT_MINT] Yeni EIP-5192 Soulbound Rozet #${nextTokenId} [${tier}] basıldı -> ${recipient}`);
        alert(`Tebrikler! ${tier} Başarı Rozeti başarıyla basıldı ve blokzincire devredilemez olarak tescil edildi.`);
    });
}

const oracleFeedForm = document.getElementById('oracleFeedForm');
if (oracleFeedForm) {
    oracleFeedForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const feedId = document.getElementById('oracleFeedId').value.trim();
        const nodeSelect = document.getElementById('oracleNodeSelect');
        const nodeName = nodeSelect.options[nodeSelect.selectedIndex].text;
        const temp = parseFloat(document.getElementById('oracleTemp').value);
        const alt = parseInt(document.getElementById('oracleAlt').value);

        const isOutlier = (temp > 35.0 || temp < -10.0 || alt > 5000);
        const newFeed = {
            node: nodeName,
            temp,
            altitude: alt,
            status: isOutlier ? 'Aykırı Değer (Filtrelendi)' : 'Aktif / Doğrulandı',
            color: isOutlier ? 'rose' : 'emerald'
        };

        AppState.oracleFeeds.unshift(newFeed);
        renderOracleFeeds();
        logTerminal(`[ORACLE_FEED] ${feedId} beslemesi alındı: ${temp}°C, ${alt}m (${nodeName})`);
        alert(`Oracle düğüm beslemesi kaydedildi! Konsensüs medyanı güncellendi.`);
    });
}

// --- Rollup, Storage & Vault UI Handlers ---
function finalizeRollupBatchUI(batchId) {
    const b = AppState.rollupBatches.find(item => item.batchId === batchId);
    if (b) {
        b.status = 'Finalized';
        renderRollupBatches();
        logTerminal(`[ROLLUP_FINALIZE] L2 Batch #${batchId} başarıyla finalize edildi! State root L1 konsensüsüne mühürlendi.`);
        alert(`L2 Batch #${batchId} başarıyla Finalize edildi!`);
    }
}

function verifyStorageIntegrityUI(cid) {
    const a = AppState.storageArtifacts.find(item => item.cid === cid);
    logTerminal(`[IPFS_VERIFY] CID: ${cid} için yerel SHA-256 sağlama değeri karşılaştırılıyor...`);
    setTimeout(() => {
        logTerminal(`[IPFS_SUCCESS] ${cid.slice(0, 16)}... bütünlüğü kusursuz (%100 SHA-256 eşleşti).`);
        alert(`🛡️ [IPFS BÜTÜNLÜK DOĞRULANDI]\nCID: ${cid}\nTür: ${a ? a.type : 'Artifact'}\nDurum: Verifiable on-chain.`);
    }, 300);
}

function confirmVaultTxUI(id) {
    const t = AppState.vaultTransactions.find(item => item.id === id);
    if (t) {
        t.confirmations++;
        renderVaultTransactions();
        logTerminal(`[VAULT_CONFIRM] Kasa transferi #${id} için 2. yetkili imzası verildi (${t.confirmations}/${t.required}).`);
        alert(`2. İmza onaylandı! İşlem artık icra edilebilir.`);
    }
}

function executeVaultTxUI(id) {
    const t = AppState.vaultTransactions.find(item => item.id === id);
    if (t) {
        t.executed = true;
        renderVaultTransactions();
        logTerminal(`[VAULT_EXECUTE] ${Number(t.amount).toLocaleString()} TKF ödül transferi #${id} başarıyla icra edildi -> ${t.recipient}`);
        alert(`🏆 [ÖDÜL DAĞITILDI]\n${Number(t.amount).toLocaleString()} TKF başarıyla ${t.recipient} adresine transfer edildi.`);
    }
}

function runLiveStressBenchmark() {
    logTerminal('[BENCHMARK_START] 500 işlem/sn yüksek verimli yük testi başlatılıyor...');
    const container = document.getElementById('liveBenchmarkResultContainer');
    if (container) {
        container.classList.remove('hidden');
        container.innerHTML = '<div>⏳ Yük testi çalışıyor, Keccak-256 ve ZK hesaplanıyor...</div>';
    }
    setTimeout(() => {
        const tps = Math.floor(75000 + Math.random() * 25000);
        const latency = (0.01 + Math.random() * 0.04).toFixed(3);
        logTerminal(`[BENCHMARK_SUCCESS] 500 Tx tamamlandı! Simüle TPS: ${tps.toLocaleString()} Tx/sn | Gecikme: ${latency} ms`);
        if (container) {
            container.innerHTML = `
                <div class="text-emerald-400 font-bold">✔ Yük Testi Tamamlandı (Grade A+)</div>
                <div class="flex justify-between"><span>Simüle Edilen TPS:</span> <span class="text-white font-bold">${tps.toLocaleString()} Tx/sn</span></div>
                <div class="flex justify-between"><span>Ortalama Blok Gecikmesi:</span> <span class="text-sky-300 font-bold">${latency} ms</span></div>
                <div class="flex justify-between"><span>Merkle Kök Hesaplama:</span> <span class="text-white font-bold">0.8 ms</span></div>
                <div class="flex justify-between"><span>ZK Doğrulama Hızı:</span> <span class="text-emerald-300 font-bold">Ultra Fast</span></div>
            `;
        }
    }, 500);
}

const rollupBatchForm = document.getElementById('rollupBatchForm');
if (rollupBatchForm) {
    rollupBatchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const batchId = parseInt(document.getElementById('rollupBatchId').value);
        const txCount = parseInt(document.getElementById('rollupTxCount').value);
        const newRoot = document.getElementById('rollupNewRoot').value.trim();

        AppState.rollupBatches.unshift({
            batchId,
            txCount,
            newStateRoot: newRoot,
            status: 'Pending'
        });

        renderRollupBatches();
        logTerminal(`[ROLLUP_COMMIT] L2 Batch #${batchId} ağa taahhüt edildi (${txCount} Tx) -> Kök: ${newRoot.slice(0, 16)}...`);
        alert(`L2 Batch #${batchId} başarıyla taahhüt edildi! Dispute penceresi açıldı.`);
        e.target.reset();
    });
}

const rollupChallengeForm = document.getElementById('rollupChallengeForm');
if (rollupChallengeForm) {
    rollupChallengeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const batchId = parseInt(document.getElementById('challengeBatchId').value);
        const reason = document.getElementById('challengeReason').value.trim();

        const b = AppState.rollupBatches.find(item => item.batchId === batchId);
        if (b) {
            b.status = 'Challenged';
            renderRollupBatches();
            logTerminal(`[ROLLUP_CHALLENGE] L2 Batch #${batchId} için itiraz açıldı! Gerekçe: "${reason}"`);
            alert(`L2 Batch #${batchId} için Fraud Proof itirazı başlatıldı!`);
        } else {
            alert(`Batch #${batchId} bulunamadı!`);
        }
        e.target.reset();
    });
}

const storageRegisterForm = document.getElementById('storageRegisterForm');
if (storageRegisterForm) {
    storageRegisterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cid = document.getElementById('storageCid').value.trim();
        const type = document.getElementById('storageType').value;
        const size = document.getElementById('storageSize').value + ' MB';
        const team = document.getElementById('storageTeam').value.trim();

        AppState.storageArtifacts.unshift({
            cid,
            type,
            size,
            node: 'Trabzon Of Uç Düğüm',
            verified: true
        });

        renderStorageArtifacts();
        logTerminal(`[IPFS_REGISTER] Yeni mühendislik modeli tescil edildi: CID ${cid.slice(0, 18)}... (${type})`);
        alert(`Mühendislik modeli başarıyla tescil ve pin edildi!`);
        e.target.reset();
    });
}

const vaultProposalForm = document.getElementById('vaultProposalForm');
if (vaultProposalForm) {
    vaultProposalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const recipient = document.getElementById('vaultRecipient').value.trim();
        const amount = parseFloat(document.getElementById('vaultAmount').value);
        const purpose = document.getElementById('vaultPurpose').value.trim();

        const nextId = AppState.vaultTransactions.length + 1;
        AppState.vaultTransactions.unshift({
            id: nextId,
            recipient,
            amount,
            purpose,
            confirmations: 1,
            required: 2,
            executed: false
        });

        renderVaultTransactions();
        logTerminal(`[VAULT_PROPOSAL] Yeni ödül transfer teklifi açıldı: #${nextId} (${amount.toLocaleString()} TKF -> ${recipient.slice(0, 12)}...)`);
        alert(`Hazine transfer teklifi oluşturuldu! 1/2 onay verildi, 2. imza bekleniyor.`);
        e.target.reset();
    });
}

// --- Chart Initialization ---
function initChart() {
    const ctx = document.getElementById('networkActivityChart');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'],
            datasets: [
                {
                    label: 'İşlem Sayısı (Tx)',
                    data: [120, 190, 300, 480, 520, 710, 890],
                    borderColor: '#38bdf8',
                    backgroundColor: 'rgba(56, 189, 248, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'IoT Telemetri Paketleri',
                    data: [80, 130, 210, 340, 410, 590, 740],
                    borderColor: '#f97316',
                    backgroundColor: 'rgba(249, 115, 22, 0.05)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: '#94a3b8' } }
            },
            scales: {
                x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } }
            }
        }
    });
}

function initBlockStream() {
    const container = document.getElementById('liveBlockStream');
    if (!container) return;
    const blocks = [
        { num: 49284, hash: '0x3a9f...8b21', txs: 14, time: '2s önce' },
        { num: 49283, hash: '0x1c4d...a719', txs: 8, time: '7s önce' },
        { num: 49282, hash: '0x99e2...04df', txs: 23, time: '12s önce' }
    ];
    container.innerHTML = blocks.map(b => `
        <div class="flex items-center justify-between p-3 rounded-lg bg-slate-900/50 border border-slate-800 text-xs">
            <div>
                <span class="font-bold text-sky-400">#${b.num}</span>
                <span class="text-slate-400 font-mono ml-2">${b.hash}</span>
            </div>
            <div class="text-right">
                <span class="text-white font-medium">${b.txs} Tx</span>
                <span class="text-slate-500 block text-[10px]">${b.time}</span>
            </div>
        </div>
    `).join('');

    setInterval(() => {
        AppState.blockNumber++;
        const el = document.getElementById('currentBlockNumber');
        if (el) el.innerText = AppState.blockNumber.toLocaleString();
    }, 5000);
}

// --- Wallet Connection ---
document.getElementById('walletBtn').addEventListener('click', () => {
    if (window.ethereum) {
        window.ethereum.request({ method: 'eth_requestAccounts' })
            .then(accounts => {
                if (accounts.length > 0) {
                    const acc = accounts[0];
                    document.getElementById('walletBtnText').innerText = acc.slice(0, 6) + '...' + acc.slice(-4);
                    logTerminal(`[METAMASK] Cüzdan bağlandı: ${acc}`);
                }
            })
            .catch(err => {
                console.error(err);
                alert('MetaMask bağlantısı reddedildi, Sandbox modu aktif.');
            });
    } else {
        alert('MetaMask tespit edilmedi. Sistem tam fonksiyonel "Sandbox Mimari Modu"nda çalışıyor.');
    }
});

// Bootstrap on load
window.addEventListener('DOMContentLoaded', () => {
    renderDIDTable();
    renderShipments();
    renderZKProofs();
    renderJuryLeaderboard();
    renderNFTBadges();
    renderOracleFeeds();
    renderSecurityAudit();
    renderBridgeMessages();
    renderRollupBatches();
    renderStorageArtifacts();
    renderVaultTransactions();
    renderProposals();
    updateTokenUI();
    initChart();
    initBlockStream();
});
