/**
 * @file seedData.js
 * @author Bahattin Yunus Çetin (IT Architect)
 * @notice Enterprise test and demonstration dataset generator for TEKNOFEST Blokzinciri (14 Contracts).
 * @version 4.0.0 Grandmaster Reference Architecture
 */

const BlockArchitectSDK = require('../src/sdk/BlockArchitectSDK');
const { SimpleMerkleTree, generatePedersenCommitment, keccak256 } = require('../src/utils/crypto');

async function seed() {
    console.log("===============================================================");
    console.log("🌱 TEKNOFEST Blokzincirine 14 Sözleşmeli Tam Veri Yükleniyor...");
    console.log("===============================================================\n");
    const sdk = new BlockArchitectSDK();

    // 1. Teams & Students DIDs
    console.log("1. Merkeziyetsiz Kimlikler (W3C DID) Oluşturuluyor:");
    const teams = [
        { cat: 'team', id: 'baykar-cezeri-01', name: 'Cezeri Yapay Zeka Takımı', uni: 'İTÜ' },
        { cat: 'team', id: 'arch-trabzon-alpha', name: 'Alpha Mimarlık Takımı', uni: 'KTÜ' },
        { cat: 'team', id: 'selcuk-otonom-16', name: 'Selçuk Otonom Savunma', uni: 'Selçuk Üni' },
        { cat: 'student', id: 'bahattinyunus', name: 'Bahattin Yunus Çetin', role: 'IT Architect' }
    ];

    for (const t of teams) {
        const id = await sdk.registerDID(t.cat, t.id, t);
        console.log(`   ✔ DID Mühürlendi: ${id.didUri}`);
    }

    // 2. Cargo Shipments
    console.log("\n2. Görev Kritik Kargo & Aviyonik Telemetri Akışı:");
    const shipments = [
        { code: 'TKF-IHA-2025-01', desc: 'Aviyonik Uçuş Kontrol Bilgisayarı v4.1', origin: 'Trabzon/Of Lojistik Hub' },
        { code: 'TKF-ROBO-2025-09', desc: 'LiDAR Mesafe Sensörü ve Titreşim Damper Kiti', origin: 'İstanbul Teknopark' },
        { code: 'TKF-SATELLITE-04', desc: 'Küpsat Haberleşme ve Telemetri Modülü', origin: 'Ankara ODTÜ Teknokent' }
    ];

    for (const s of shipments) {
        const ship = await sdk.createShipment(s.code, s.desc, '0xRecipientAddress001', s.origin);
        await sdk.logCheckpoint(ship.id, {
            location: `${s.origin} -> Otoyol Kontrol Noktası`,
            temperature: 20.8,
            humidity: 49.5,
            gpsLat: 40.98,
            gpsLng: 39.72
        });
        console.log(`   ✔ Sevkiyat Başlatıldı & Telemetri Mühürlendi: [${ship.trackingCode}]`);
    }

    // 3. Zero-Knowledge Proof Commitments
    console.log("\n3. Sıfır Bilgi İspatları (ZK-Proof) Kök & Aralık Taahhütleri:");
    const zkLeaves = ['Student_Cert_01', 'Student_Cert_02', 'Telemetry_Pass_03', 'Jury_Proof_04'];
    const zkTree = new SimpleMerkleTree(zkLeaves);
    await sdk.commitZKRoot(zkTree.getRoot());
    const pedersenC = generatePedersenCommitment(21, 'blinding_secret_99');
    console.log(`   ✔ ZK Ağaç Kökü Ağa Taahhüt Edildi: ${zkTree.getRoot().slice(0, 24)}...`);
    console.log(`   ✔ Pedersen Sıcaklık Taahhüdü:      ${pedersenC.slice(0, 24)}...`);

    // 4. Jury Scoring Protocol
    console.log("\n4. TEKNOFEST Hakem Heyeti Puanlama & Commit-Reveal Simülasyonu:");
    const t1 = await sdk.registerTeam('Cezeri Blokzincir Takımı', 'Havacılık Güvenli Telemetri Ağı');
    const rubric1 = { architecture: 2500, security: 2400, innovation: 2450, implementation: 1450, presentation: 990 };
    await sdk.commitJuryScore(t1.id, rubric1, '0xsaltSecret', '0xJuryChief');
    await sdk.revealJuryScore(t1.id, rubric1, '0xsaltSecret', '0xJuryChief');
    await sdk.finalizeTeamEvaluation(t1.id);
    await sdk.certifyTeam(t1.id, 'Altın Madalya / Türkiye Birincisi');
    console.log(`   ✔ Takım Puanlandı ve Mühürlendi: ${t1.teamName} -> Puan: ${t1.finalScore / 100} / 100.00 (${t1.rank})`);

    // 5. Soulbound Achievement Badges (EIP-5192)
    console.log("\n5. Soulbound Başarı Rozetleri ve Madalyaları (NFT):");
    const badge1 = await sdk.mintAchievementBadge('0xCezeriTeamLead', 'Cezeri Blokzincir Takımı', 'Havacılık Güvenli Telemetri Ağı', 'Gold', 9790, '0xProofGold', true);
    const badge2 = await sdk.mintAchievementBadge('0xAlphaTeamLead', 'Alpha Mimarlık Takımı', 'Sıfır Güven DID Mimarisi', 'Silver', 9680, '0xProofSilver', true);
    const badge3 = await sdk.mintAchievementBadge('0xSelcukTeamLead', 'Selçuk Otonom Savunma', 'Aviyonik Tedarik Zinciri', 'Bronze', 9520, '0xProofBronze', true);
    console.log(`   ✔ Altın Madalya NFT Mühürlendi: Token #${badge1.tokenId} -> ${badge1.teamName} (Soulbound: ${badge1.isSoulbound})`);
    console.log(`   ✔ Gümüş Madalya NFT Mühürlendi: Token #${badge2.tokenId} -> ${badge2.teamName} (Soulbound: ${badge2.isSoulbound})`);
    console.log(`   ✔ Bronz Madalya NFT Mühürlendi: Token #${badge3.tokenId} -> ${badge3.teamName} (Soulbound: ${badge3.isSoulbound})`);

    // 6. Multi-Node Telemetry Oracle
    console.log("\n6. Dağıtık IoT & Aviyonik Telemetri Oracle Konsensüsü:");
    await sdk.submitTelemetryFeed('TKF-IHA-01', '0xNodeTrabzon', 2140, 1250, 185);
    await sdk.submitTelemetryFeed('TKF-IHA-01', '0xNodeSamsun', 2150, 1252, 184);
    await sdk.submitTelemetryFeed('TKF-IHA-01', '0xNodeAnkara', 2160, 1248, 186);
    const consensus = sdk.getTelemetryConsensus('TKF-IHA-01');
    console.log(`   ✔ Oracle Konsensüs Medyanı Hesaplandı: Sıcaklık: ${consensus.consensusTemperature / 100}°C, İrtifa: ${consensus.consensusAltitude}m`);

    // 7. Paymaster Gas Sponsorship
    console.log("\n7. Paymaster Sıfır-Gas Öğrenci Sponsorluğu:");
    sdk.whitelistPaymasterTeam('0xStudentKTU', 50);
    const txSponsored = await sdk.executeGaslessTransaction('0xStudentKTU', '0xIdentityRegistry', 'registerDID(student)');
    console.log(`   ✔ Gazsız İşlem Başarılı: Yararlanıcı: ${txSponsored.beneficiary} (Maliyet: 0 WEI, Kalan Kota: ${txSponsored.remainingQuota})`);

    // 8. Cross-Chain Bridge
    console.log("\n8. Çapraz Zincir Durum Köprüsü (Cross-Chain Bridge Anchor):");
    const bridgeMsg = await sdk.dispatchBridgeMessage(137, '0xPolygonFinalistAnchor', 'Cezeri_GoldMedal_Certification');
    console.log(`   ✔ Köprü Mesajı Sevk Edildi: Nonce #${bridgeMsg.nonce} -> Hedef: Polygon (#137)`);

    // 9. Layer-2 Rollup Settlement Batches
    console.log("\n9. Layer-2 Optimistic & Validity Rollup Settlement:");
    const rBatch1 = await sdk.commitRollupBatch(1, '0xGenesisL2Root', '0xL2StateRoot_Batch1', '0xTxHash1', 450);
    const rBatch2 = await sdk.commitRollupBatch(2, '0xL2StateRoot_Batch1', '0xL2StateRoot_Batch2', '0xTxHash2', 620);
    console.log(`   ✔ L2 Batch #1 Mühürlendi: 450 İşlem (Durum: ${rBatch1.status})`);
    console.log(`   ✔ L2 Batch #2 Mühürlendi: 620 İşlem (Durum: ${rBatch2.status})`);

    // 10. Verifiable Storage Registry (IPFS Artifacts)
    console.log("\n10. Merkeziyetsiz Depolama & Mühendislik Bütünlüğü (IPFS):");
    const cid1 = 'bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi';
    const check1 = '0x' + require('crypto').createHash('sha256').update(cid1).digest('hex');
    await sdk.registerStorageArtifact(cid1, check1, 52428800, 'AVIONICS_CAD_MODEL', 'did:teknofest:2025:team:cezeri');
    await sdk.pinStorageArtifact(cid1, '0xNodeTrabzonPin');
    await sdk.verifyStorageIntegrity(cid1, check1);
    console.log(`   ✔ Aviyonik CAD Modeli Tescillendi: [50 MB] CID: ${cid1.slice(0, 24)}... (Pin: 1 Düğüm, Bütünlük: Doğrulandı)`);

    // 11. Multi-Sig Treasury & Prize Escrow Vault
    console.log("\n11. M-of-N Çoklu İmzalı Kasa & Ödül Dağıtımı:");
    const { txIndex } = await sdk.submitVaultTx('0xCezeriTeamLead', '500000', '0x', 'TEKNOFEST 2025 Şampiyonluk Büyük Ödülü');
    await sdk.confirmVaultTx(txIndex, '0xJuryMemberSigner');
    await sdk.executeVaultTx(txIndex, '0xTreasurer');
    console.log(`   ✔ 500,000 TKF Şampiyonluk Ödülü 2/2 İmza ile İcra Edildi: Tx #${txIndex}`);

    console.log("\n✨ 14 Sözleşmenin tüm demo verileri eksiksiz başarıyla hazırlandı!");
}

if (require.main === module) {
    seed().catch(console.error);
}

module.exports = seed;
