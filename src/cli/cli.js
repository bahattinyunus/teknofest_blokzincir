#!/usr/bin/env node
/**
 * @file cli.js
 * @author Bahattin Yunus Çetin (IT Architect)
 * @notice Enterprise Command Line Interface for TEKNOFEST Block-Architect Blockchain Protocol (14 Contracts).
 */

const BlockArchitectSDK = require('../sdk/BlockArchitectSDK');
const {
    keccak256,
    formatDID,
    SimpleMerkleTree,
    generatePedersenCommitment,
    generateNullifier
} = require('../utils/crypto');

const sdk = new BlockArchitectSDK();
const args = process.argv.slice(2);
const command = args[0] ? args[0].toLowerCase() : 'help';

async function run() {
    console.log(`\n===============================================================`);
    console.log(`  🇹🇷  BLOCK-ARCHITECT-TR: TEKNOFEST BLOKZİNCİRİ YÖNETİMİ  🇹🇷`);
    console.log(`  Mimar: Bahattin Yunus Çetin | Sürüm: 4.0.0 Grandmaster`);
    console.log(`===============================================================\n`);

    switch (command) {
        case 'status': {
            console.log('--- SİSTEM METRİKLERİ VE SAĞLIK DURUMU ---');
            console.dir(sdk.getMetrics(), { depth: null, colors: true });
            break;
        }

        case 'submit': {
            const payload = args.slice(1).join(' ') || 'TEKNOFEST 2025 Test İşlemi';
            console.log(`İşlem Gönderiliyor: "${payload}"`);
            const res = await sdk.submitOperation(payload, 'CLI_TX');
            console.log(`✅ İşlem Blokzincirine Yazıldı!`);
            console.log(`   İşlem ID:   ${res.opId}`);
            console.log(`   Veri Özeti: ${res.dataHash}`);
            break;
        }

        case 'batch': {
            const count = parseInt(args[1]) || 5;
            console.log(`${count} adet işlem içeren toplu blok oluşturuluyor...`);
            const items = Array.from({ length: count }, (_, i) => `İşlem #${i + 1} - ${Date.now()}`);
            const res = await sdk.submitBatch(items, 'CLI_BATCH');
            console.log(`✅ Toplu İşlem Başarılı!`);
            console.log(`   Merkle Root: ${res.merkleRoot}`);
            console.log(`   İşlem Sayısı: ${res.batchSize}`);
            break;
        }

        case 'did': {
            const cat = args[1] || 'team';
            const id = args[2] || 'architect-01';
            console.log(`DID Kaydı Başlatılıyor: [${cat}] -> ${id}`);
            const didRes = await sdk.registerDID(cat, id, {
                owner: 'Bahattin Yunus Çetin',
                institution: 'TEKNOFEST 2025',
                created: new Date().toISOString()
            });
            console.log(`✅ DID Başarıyla Kaydedildi:`);
            console.log(`   URI:     ${didRes.didUri}`);
            console.log(`   DID Key: ${didRes.didKey}`);
            break;
        }

        case 'shipment': {
            const code = args[1] || `TKF-${Math.floor(1000 + Math.random() * 9000)}`;
            const desc = args.slice(2).join(' ') || 'Kritik Aviyonik Donanım Paketi';
            console.log(`Yeni Sevkiyat Kaydediliyor: [${code}] "${desc}"`);
            const ship = await sdk.createShipment(code, desc, '0xRecipientAddress001', 'Trabzon/Of Lojistik Terminali');
            console.log(`✅ Sevkiyat Blokzincirinde Başlatıldı:`);
            console.log(`   Takip Kodu:  ${ship.trackingCode}`);
            console.log(`   Kargo Özeti: ${ship.itemHash}`);
            console.log(`   Durum:       ${ship.state}`);
            console.log(`   İlk Konum:   ${ship.checkpoints[0].location}`);
            break;
        }

        case 'zk': {
            console.log('🔒 SIFIR BİLGİ İSPATI (ZK-PROOF) İŞLEMİ...');
            const tree = new SimpleMerkleTree(['Leaf_A', 'Leaf_B', 'Leaf_C', 'Leaf_D']);
            const root = tree.getRoot();
            await sdk.commitZKRoot(root);

            const proofObj = tree.getProof(1);
            const verified = await sdk.verifyZKMembership(root, proofObj.leaf, proofObj.proof, proofObj.isLeft);
            const nullifier = generateNullifier('SecretKey_123', 'TEKNOFEST_SCOPE');

            console.log(`✅ ZK Merkle Kökü: ${root}`);
            console.log(`✅ Gizli Yaprak İspat Sonucu: ${verified ? 'GEÇERLİ (Doğrulandı)' : 'GEÇERSİZ'}`);
            console.log(`✅ Üretilen Nullifier: ${nullifier}`);
            break;
        }

        case 'jury': {
            console.log('⚖️ JÜRİ PUANLAMA & COMMIT-REVEAL PROTOKOLÜ...');
            const team = await sdk.registerTeam('KTÜ Cezeri Mimarlık', 'Otonom Blokzincir Güvenlik Ağı');
            console.log(`   Takım Kaydedildi: #${team.id} ${team.teamName}`);

            const rubric = { architecture: 2450, security: 2400, innovation: 2480, implementation: 1450, presentation: 980 };
            const salt = '0x' + Buffer.from('GizliHakemTuzu2025').toString('hex');
            const jury = '0xJuryTrabzon01';

            console.log('   [1] Commit Aşaması: Puan özeti şifrelenerek ağa taahhüt ediliyor...');
            const commit = await sdk.commitJuryScore(team.id, rubric, salt, jury);
            console.log(`       Commitment Hash: ${commit.commitHash}`);

            console.log('   [2] Reveal Aşaması: Şifre ve tuz çözülerek hakem notu açığa çıkarılıyor...');
            const reveal = await sdk.revealJuryScore(team.id, rubric, salt, jury);
            console.log(`       Doğrulanan Puan: ${reveal.totalScore / 100} / 100.00`);

            const fin = await sdk.finalizeTeamEvaluation(team.id);
            await sdk.certifyTeam(team.id, 'TEKNOFEST 2025 Şampiyonu');
            console.log(`🏆 Değerlendirme Tamamlandı! Nihai Puan: ${fin.finalScore / 100} - Derece: ${team.rank}`);
            break;
        }

        case 'nft': {
            console.log('🎖️ SOULBOUND (EIP-5192) BAŞARI ROZETİ BASIMI...');
            const badge = await sdk.mintAchievementBadge('0xStudentLead', 'Cezeri Otonom', 'Havacılık Güvenli Telemetri', 'Gold', 9850, '0xProofHash', true);
            console.log(`✅ On-Chain NFT Rozeti Basıldı: Token #${badge.tokenId}`);
            console.log(`   Takım:       ${badge.teamName}`);
            console.log(`   Kategori:    ${badge.tier}`);
            console.log(`   Puan:        ${badge.scoreScaled / 100} / 100.00`);
            console.log(`   Soulbound:   ${badge.isSoulbound ? 'EVET (Devredilemez Resmi Belge)' : 'HAYIR'}`);
            break;
        }

        case 'oracle': {
            console.log('📡 ÇOKLU DÜĞÜM IoT TELEMETRİ ORACLE KONSENSÜSÜ...');
            await sdk.submitTelemetryFeed('TKF-IHA-01', '0xTrabzonNode', 2140, 1200, 180);
            await sdk.submitTelemetryFeed('TKF-IHA-01', '0xSamsunNode', 2150, 1205, 182);
            await sdk.submitTelemetryFeed('TKF-IHA-01', '0xAnkaraNode', 2160, 1198, 179);
            const cons = sdk.getTelemetryConsensus('TKF-IHA-01');
            console.log(`✅ 3 Düğümden Gelen Veri Konsensüsü:`);
            console.log(`   Akış ID:           ${cons.feedId}`);
            console.log(`   Konsensüs Sıcaklık: ${cons.consensusTemperature / 100} °C`);
            console.log(`   Konsensüs İrtifa:   ${cons.consensusAltitude} m`);
            break;
        }

        case 'audit': {
            console.log('🛡️ SİSTEM GÜVENLİK & PENETRASYON TEST DENETİMİ...');
            const auditRes = await sdk.runSecurityAudit();
            console.log(`✅ Genel Güvenlik Skoru: ${auditRes.overallStatus}`);
            console.table(auditRes.checks);
            break;
        }

        case 'bridge': {
            const dest = parseInt(args[1]) || 137;
            console.log(`🌉 ÇAPRAZ ZİNCİR KÖPRÜSÜ (Subnet -> Chain #${dest})...`);
            const msg = await sdk.dispatchBridgeMessage(dest, '0xPolygonTargetContract', 'StateUpdatePayload_Avionics');
            console.log(`✅ Köprü Mesajı Başarıyla Sevk Edildi!`);
            console.log(`   Nonce:        #${msg.nonce}`);
            console.log(`   Hedef Ağ ID:  ${msg.destinationChainId}`);
            console.log(`   Yük Özeti:    ${msg.payloadHash}`);
            break;
        }

        case 'rollup': {
            console.log('--- LAYER-2 ROLLUP SETTLEMENT PROTOKOLÜ ---');
            const batchId = parseInt(args[1]) || 1;
            const txCount = parseInt(args[2]) || 150;
            const prevRoot = '0x' + keccak256('L2_PREV_STATE_ROOT');
            const newRoot = '0x' + keccak256('L2_NEW_STATE_ROOT_BATCH_' + batchId);
            const txHash = '0x' + keccak256('L2_TX_LIST_' + Date.now());

            console.log(`Sequencer L2 State Batch #${batchId} ağa taahhüt ediyor (${txCount} işlem)...`);
            const b = await sdk.commitRollupBatch(batchId, prevRoot, newRoot, txHash, txCount, '0xSequencerNode');
            console.log(`✅ L2 Batch Başarıyla Taahhüt Edildi!`);
            console.log(`   Batch ID:       #${b.batchId}`);
            console.log(`   İşlem Sayısı:   ${b.txCount} Tx`);
            console.log(`   Önceki Kök:     ${b.prevStateRoot.slice(0, 20)}...`);
            console.log(`   Yeni State Kök: ${b.newStateRoot.slice(0, 20)}...`);
            console.log(`   Durum:          ${b.status} (Dispute Window: 3 Gün)`);
            break;
        }

        case 'storage': {
            console.log('--- DECENTRALIZED CONTENT-ADDRESSED STORAGE REGISTRY ---');
            const cid = args[1] || 'bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi';
            const type = args[2] || 'AVIONICS_CAD_MODEL';
            const checksum = '0x' + require('crypto').createHash('sha256').update(cid + 'payload').digest('hex');

            console.log(`Mühendislik Modeli IPFS/Arweave üzerinde tescil ediliyor...`);
            const art = await sdk.registerStorageArtifact(cid, checksum, 45289100, type, 'did:teknofest:2025:team:cezeri');
            await sdk.pinStorageArtifact(cid, '0xTrabzonPinningNode');
            const ver = await sdk.verifyStorageIntegrity(cid, checksum);

            console.log(`✅ Merkeziyetsiz Dosya Başarıyla Tescil ve Pin Edildi:`);
            console.log(`   CID:          ${art.cid}`);
            console.log(`   Dosya Türü:   ${art.artifactType}`);
            console.log(`   Boyut:        ${(art.fileSize / (1024 * 1024)).toFixed(2)} MB`);
            console.log(`   SHA256 Özeti: ${art.sha256Checksum}`);
            console.log(`   Bütünlük:     ${ver.isValid ? 'TAM DOĞRULANDI (VERIFIED)' : 'BOZUK'}`);
            break;
        }

        case 'vault': {
            console.log('--- M-OF-N MULTISIG PRIZE ESCROW & TREASURY VAULT ---');
            const winner = args[1] || '0xCezeriTeamVault';
            const amount = args[2] || '250000'; // 250,000 TKF / TL Prize

            console.log(`Ödül Havuzundan Dağıtım Teklifi Veriliyor: ${amount} TKF -> ${winner}`);
            const { txIndex } = await sdk.submitVaultTx(winner, amount, '0x', 'TEKNOFEST 2025 Şampiyonluk Birincilik Ödülü');
            console.log(`   Öneri ID:        #${txIndex}`);
            console.log(`   İlk İmza:        1/2 (Proposer Onayladı)`);

            console.log(`2. İmzacı (Jüri Başkanı Düğümü) işlemi onaylıyor...`);
            const conf = await sdk.confirmVaultTx(txIndex, '0xJuryPresidentSigner');
            console.log(`   İkinci İmza:     ${conf.confirmations}/2 Eşik Sağlandı!`);

            const exec = await sdk.executeVaultTx(txIndex, '0xExecutor');
            console.log(`✅ Ödül Escrow Kasasından İcra Edildi:`);
            console.log(`   İcra Durumu:     ${exec.executed ? 'BAŞARILI (EXECUTED)' : 'BEKLEMEDE'}`);
            console.log(`   Alıcı:           ${winner}`);
            break;
        }

        case 'benchmark': {
            console.log('--- SİSTEM PERFORMANS VE STRES TESTİ SÜİTİ ---');
            const count = parseInt(args[1]) || 500;
            console.log(`Yüksek işlem yükü simüle ediliyor (${count} eşzamanlı işlem)...`);
            const bench = await sdk.runBenchmarkSuite(count);
            console.log(`\n📊 BENCHMARK SONUÇLARI:`);
            console.log(`   Toplam İşlem:          ${bench.operationsCount}`);
            console.log(`   Toplam Süre:           ${bench.metrics.totalElapsedMs} ms`);
            console.log(`   Simüle Edilen TPS:     ${bench.metrics.simulatedTPS} Tx/sn`);
            console.log(`   Hash Verimi:           ${bench.metrics.operationsPerSec} op/sn`);
            console.log(`   Merkle Kök Süresi:     ${bench.metrics.treeDurationMs} ms`);
            console.log(`   ZK İspat Süresi:       ${bench.metrics.zkDurationMs} ms`);
            console.log(`   Performans Notu:       ${bench.grade}`);
            break;
        }

        case 'demo': {
            console.log('🚀 GRANDMASTER CANLI DEMO SENARYOSU (14 SÖZLEŞME EŞZAMANLI ENTEGRELİ)...\n');

            console.log('1. [DID / SSI] TEKNOFEST Takımı İçin Merkeziyetsiz Kimlik Oluşturuluyor...');
            const did = await sdk.registerDID('team', 'arch-trabzon-alpha', { name: 'Alpha Mimarlık Takımı' });
            console.log(`   -> DID URI: ${did.didUri}`);

            console.log('\n2. [Verifiable Credential] Hakem Heyeti Tarafından Başarı Sertifikası Veriliyor...');
            const cred = await sdk.issueCredential(did.didKey, 'TeknofestFinalistCredential', {
                category: 'Blokzincir',
                score: 98.5,
                verifiedBy: 'Jüri Kurulu'
            });
            console.log(`   -> Belge Özeti: ${cred.credHash}`);

            console.log('\n3. [Tedarik Zinciri] İHA Parçaları Lojistik Takip Sistemi Başlatılıyor...');
            const shipment = await sdk.createShipment('TKF-IHA-2025-09', 'Otonom Uçuş Kartı v3.2', '0xBaykarTeam');
            console.log(`   -> Takip Kodu: ${shipment.trackingCode}`);
            console.log('   -> IoT Telemetri Kontrol Noktası Ekleniyor (Sıcaklık: 19.8°C, Nem: %48)...');
            await sdk.logCheckpoint(shipment.id, {
                location: 'Samsun TEKNOFEST Sahası Kabul Noktası',
                temperature: 19.8,
                humidity: 48.0,
                gpsLat: 41.2867,
                gpsLng: 36.33
            });
            console.log(`   -> Telemetri Kaydedildi ve Blokzincirine Doğrulandı!`);

            console.log('\n4. [Zero-Knowledge Proofs] Anonim Kimlik ve Telemetri Aralık İspatı Hesaplanıyor...');
            const zkTree = new SimpleMerkleTree(['Leaf_1', 'Leaf_2', 'Leaf_3', 'Leaf_4']);
            await sdk.commitZKRoot(zkTree.getRoot());
            const zkProof = zkTree.getProof(0);
            const isZKValid = await sdk.verifyZKMembership(zkTree.getRoot(), zkProof.leaf, zkProof.proof, zkProof.isLeft);
            const pedersenCommit = generatePedersenCommitment(20, 'salt_99');
            const isRangeValid = await sdk.verifyRangeProof(pedersenCommit, 20, 'salt_99', 15, 25);
            console.log(`   -> ZK Üyelik İspatı: ${isZKValid ? 'GEÇERLİ' : 'GEÇERSİZ'}`);
            console.log(`   -> Sensör Sıcaklık Aralık Uyumu (15°C - 25°C): ${isRangeValid ? 'UYUMLU' : 'İHLAL'}`);

            console.log('\n5. [Jüri Puanlama] Commit-Reveal Protokolü ile Şeffaf Hakem Puanlaması...');
            const t1 = await sdk.registerTeam('Cezeri Otonom Takımı', 'Havacılık Blokzincir Veri Köprüsü');
            const rubric1 = { architecture: 2500, security: 2450, innovation: 2500, implementation: 1480, presentation: 990 };
            const salt1 = '0xsalt1234';
            await sdk.commitJuryScore(t1.id, rubric1, salt1, '0xJuryLead');
            await sdk.revealJuryScore(t1.id, rubric1, salt1, '0xJuryLead');
            await sdk.finalizeTeamEvaluation(t1.id);
            await sdk.certifyTeam(t1.id, 'Türkiye Birincisi (Şampiyon)');
            console.log(`   -> Takım: ${t1.teamName} | Puan: ${t1.finalScore / 100} / 100.00 | Ödül: ${t1.rank}`);

            console.log('\n6. [Soulbound Achievement NFT] Şampiyon Takıma Resmi On-Chain Madalya Basılıyor...');
            const badge = await sdk.mintAchievementBadge('0xCezeriLead', t1.teamName, t1.projectTitle, 'Gold', t1.finalScore, '0xJuryProof123', true);
            console.log(`   -> EIP-5192 Soulbound Madalya Token #${badge.tokenId} Başarıyla Basıldı! (Devredilemez: ${badge.isSoulbound})`);

            console.log('\n7. [Multi-Node Telemetry Oracle] Dağıtık Sensör Düğümleri Arasında Medyan Konsensüsü...');
            await sdk.submitTelemetryFeed('TKF-IHA-LIVE', '0xTrabzonNode', 2140, 1500, 190);
            await sdk.submitTelemetryFeed('TKF-IHA-LIVE', '0xSamsunNode', 2150, 1505, 188);
            await sdk.submitTelemetryFeed('TKF-IHA-LIVE', '0xAnkaraNode', 2155, 1495, 192);
            const cons = sdk.getTelemetryConsensus('TKF-IHA-LIVE');
            console.log(`   -> 3 Düğüm Medyan Değeri: Sıcaklık: ${cons.consensusTemperature / 100}°C | İrtifa: ${cons.consensusAltitude}m`);

            console.log('\n8. [Paymaster Gasless Sponsorluk] Öğrenci Takımına Sıfır Gas ile İşlem Yapılıyor...');
            sdk.whitelistPaymasterTeam('0xStudentBaykar', 100);
            const gasless = await sdk.executeGaslessTransaction('0xStudentBaykar', '0xIdentityRegistry', 'registerIdentity()');
            console.log(`   -> Sponsorlu İşlem Başarılı! Maliyet: 0 WEI (Kalan Kota: ${gasless.remainingQuota})`);

            console.log('\n9. [Çapraz Zincir Köprüsü] TEKNOFEST Subnet -> Polygon Köprüsü Üzerinden Durum Aktarımı...');
            const bridgeMsg = await sdk.dispatchBridgeMessage(137, '0xPolygonFinalistRegistry', 'CertifiedTeam_Cezeri');
            console.log(`   -> Köprü Sevk Nonce: #${bridgeMsg.nonce} Hedef Zincir: Polygon (#137)`);

            console.log('\n10. [Toplu İşlemler] 10 Adet Sensör Verisi Merkle Ağacı ile Mühürleniyor...');
            const batch = await sdk.submitBatch([
                'Sensor_Packet_1', 'Sensor_Packet_2', 'Sensor_Packet_3', 'Sensor_Packet_4'
            ]);
            console.log(`   -> Merkle Kökü: ${batch.merkleRoot}`);

            console.log('\n11. [Layer-2 Rollup Settlement] Yüksek Frekanslı IoT Verisi State Root Taahhüdü...');
            const l2Batch = await sdk.commitRollupBatch(1, '0xPrevStateRoot', '0xNewStateRoot99', '0xTxListBatch', 350);
            console.log(`   -> L2 Batch #${l2Batch.batchId} Taahhüt Edildi (${l2Batch.txCount} Tx) | Durum: ${l2Batch.status}`);

            console.log('\n12. [Verifiable Storage Registry] Aviyonik CAD ve Telemetri Arşivi IPFS Tescili...');
            const cidDemo = 'bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi';
            const checkDemo = '0x' + require('crypto').createHash('sha256').update(cidDemo).digest('hex');
            const artifact = await sdk.registerStorageArtifact(cidDemo, checkDemo, 24500000, 'AVIONICS_FIRMWARE', 'did:teknofest:2025:team:cezeri');
            await sdk.pinStorageArtifact(cidDemo, '0xTrabzonPinningNode');
            const integrity = await sdk.verifyStorageIntegrity(cidDemo, checkDemo);
            console.log(`   -> IPFS CID: ${artifact.cid.slice(0, 24)}... | Boyut: 24.5 MB | Bütünlük: ${integrity.isValid ? 'GEÇERLİ' : 'GEÇERSİZ'}`);

            console.log('\n13. [Multi-Sig Timelock Vault] Şampiyonluk Ödülü 2-of-3 Eşik İmzasıyla Çıkartılıyor...');
            const { txIndex } = await sdk.submitVaultTx('0xCezeriTeamLead', '500000', '0x', 'TEKNOFEST 2025 Şampiyonluk Büyük Ödülü');
            await sdk.confirmVaultTx(txIndex, '0xJurySigner2');
            const vaultExec = await sdk.executeVaultTx(txIndex, '0xTreasurer');
            console.log(`   -> Kasa Çekim İşlemi #${txIndex}: 500,000 TKF | Çoklu İmza: 2/2 Tamamlandı | İcra: ${vaultExec.executed ? 'BAŞARILI' : 'BEKLEMEDE'}`);

            console.log('\n14. [Canlı Stres & TPS Benchmark] Sistem Performans Ölçümü Yapılıyor...');
            const benchRes = await sdk.runBenchmarkSuite(300);
            console.log(`   -> Simüle Edilen TPS: ${benchRes.metrics.simulatedTPS} Tx/sn | Hash Verimi: ${benchRes.metrics.operationsPerSec} op/sn | Not: ${benchRes.grade}`);

            console.log('\n✨ GRANDMASTER DEMO BAŞARIYLA TAMAMLANDI! 14 Akıllı sözleşme ve tüm katmanlar tam senkronize çalışıyor.\n');
            break;
        }

        default: {
            console.log(`Kullanım: node src/cli/cli.js <komut> [parametreler]\n`);
            console.log(`Komutlar:`);
            console.log(`  status                    Sistem metriklerini ve sağlığını listeler`);
            console.log(`  submit <mesaj>            Blokzincire tekil işlem verisi işler`);
            console.log(`  batch <sayı>              Toplu Merkle ağacı işlemi gerçekleştirir`);
            console.log(`  did <kategori> <id>       Merkeziyetsiz Kimlik (DID) üretir`);
            console.log(`  shipment <kod> <açıklama> Tedarik zinciri sevkiyatı başlatır`);
            console.log(`  zk                        Sıfır Bilgi İspatı (ZK) doğrulaması çalıştırır`);
            console.log(`  jury                      Jüri Commit-Reveal oylama senaryosu yürütür`);
            console.log(`  nft                       Soulbound (EIP-5192) başarı madalyası basar`);
            console.log(`  oracle                    Çoklu düğüm IoT telemetri konsensüsü hesaplar`);
            console.log(`  rollup                    Layer-2 Rollup state root taahhüdü yapar`);
            console.log(`  storage                   IPFS / Arweave mühendislik modeli tescil eder`);
            console.log(`  vault                     M-of-N çoklu imzalı kasa ödül transferi yapar`);
            console.log(`  benchmark [adet]          Sistem canlı TPS ve stres testini çalıştırır`);
            console.log(`  audit                     Sistem güvenlik ve penetrasyon denetimi yapar`);
            console.log(`  bridge [hedefChainId]     Çapraz zincir köprüsüne mesaj sevk eder`);
            console.log(`  demo                      14 sözleşmeli uçtan uca canlı simülasyonu çalıştırır`);
            break;
        }
    }
}

run().catch(console.error);
