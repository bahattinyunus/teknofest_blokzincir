# 🏛️ Block-Architect-TR: Sistem ve Yazılım Mimarisi

Bu belge, **TEKNOFEST Blokzinciri** yarışması standartlarında kurumsal seviyede tasarlanan **Block-Architect-TR** protokolünün sistem mimarisini, 14 akıllı sözleşmeli modüler yapısını ve veri akış diyagramlarını detaylandırmaktadır.

---

## 1. Katmanlı Sistem Mimarisi (Architectural Layers)

Sistem, **Sıfır Güven Mimarisi (Zero Trust Architecture)** prensiplerine dayanarak 4 ana katmana ayrılmıştır:

```mermaid
flowchart TD
    subgraph L3["Katman 3: İstemci, Donanım & Hakem Heyeti (Clients & IoT)"]
        UI["15 Sekmeli Web3 Konsolu (Tailwind / Chart.js)"]
        CLI["Geliştirici CLI & Benchmark Terminali (Node.js)"]
        Sensors["Aviyonik & IoT Sensörleri (GPS, Sıcaklık, İrtifa)"]
        JuryNode["Hakem & Değerlendirici Düğümleri"]
        PinningNodes["IPFS / Arweave Depolama Düğümleri"]
    end

    subgraph L2["Katman 2: Entegrasyon, ZK, Rollup & Köprü Katmanı"]
        SDK["BlockArchitect JavaScript/Node SDK (14 Sözleşme)"]
        API["25+ REST API & Benchmark Servisi"]
        Merkle["Merkle Tree & ZK Proof Doğrulama Motoru"]
        Rollup["L2 Optimistic / Validity Rollup Mutabakatı"]
        Oracle["TelemetryOracleHub Çoklu Düğüm Medyan Motoru"]
        Paymaster["TeknofestPaymaster ERC-4337 Gaz Sponsoru"]
        Relayer["Cross-Chain Relayer Multi-Sig Rölesi"]
    end

    subgraph L1["Katman 1: Uygulama & DApp Sözleşmeleri (Business Contracts)"]
        DID["IdentityRegistry.sol (W3C DID / SSI)"]
        SC["SupplyChainTracker.sol (Lojistik & Telemetri)"]
        ZK["ZKProofVerifier.sol (Gizlilik & Nullifier)"]
        JURY["JuryScoringProtocol.sol (Commit-Reveal Puanlama)"]
        NFT["TeknofestBadgeNFT.sol (EIP-5192 Soulbound Rozet)"]
        ORC["TelemetryOracleHub.sol (Medyan Oracle Hub)"]
        PM["TeknofestPaymaster.sol (Gazsız Sponsorluk)"]
        ROLL["TeknofestRollupSettlement.sol (L2 Settlement)"]
        STOR["VerifiableStorageRegistry.sol (IPFS Depolama)"]
        VAULT["MultiSigTimelockVault.sol (Hazine & Ödül Kasası)"]
        BRIDGE["CrossChainBridgeAnchor.sol (L2 Köprü)"]
        DAO["GovernanceDAO.sol (Yönetişim & Oylama)"]
        TKF["TeknofestToken.sol (ERC-20, Staking %12 APY)"]
    end

    subgraph L0["Katman 0: Çekirdek Güvenlik & Konsensüs (Core Layer)"]
        Core["BlockArchitectCore.sol (RBAC, Devre Kesici, Denetim)"]
        EVM["EVM Konsensüs Ağı (Avalanche Subnet / Polygon / Ethereum)"]
    end

    UI --> SDK
    CLI --> SDK
    Sensors --> API
    JuryNode --> UI
    PinningNodes --> API
    API --> SDK
    SDK --> Merkle
    SDK --> Rollup
    SDK --> Oracle
    SDK --> Paymaster
    SDK --> Relayer
    SDK --> L1
    L1 --> Core
    Core --> EVM
```

---

## 2. Merkeziyetsiz Kimlik (DID / SSI) Doğrulama Döngüsü

W3C v1.0 standartlarına uyumlu SSI (Self-Sovereign Identity) mimarisi ile katılımcı takımlar, öğrenciler ve IoT cihazları merkezi sunuculara bağımlı olmadan kriptografik olarak doğrulanır.

```mermaid
sequenceDiagram
    autonumber
    actor User as Yarışmacı / Takım
    participant DApp as Web3 Konsolu
    participant Core as IdentityRegistry.sol
    participant Issuer as Hakem / Kurum Düğümü

    User->>DApp: DID Oluşturma Talebi (did:teknofest:...)
    DApp->>Core: registerDID(didUri, docHash)
    Core-->>DApp: DID Mühürlendi (DIDRegistered Event)
    
    Issuer->>Core: issueCredential(didKey, credHash, schema, duration)
    Core-->>User: Verifiable Credential (VC) Hak Edildi
    
    Note over User,Core: Üçüncü Taraf Doğrulayıcı (Jüri)
    User->>Core: verifyCredential(credHash)
    Core-->>User: Geçerlilik Kanıtı Onaylandı (Status: Valid)
```

---

## 3. Sıfır Bilgi İspatı (Zero-Knowledge) & Nullifier Yaşam Döngüsü

Kişisel veriler (TC No, doğum tarihi) veya gizli aviyonik telemetriler ifşa edilmeden Merkle üyeliği ve Pedersen aralık kanıtları ($min \le v \le max$) doğrulanır:

```mermaid
sequenceDiagram
    autonumber
    actor Participant as Anonim Katılımcı
    participant Verifier as ZKProofVerifier.sol
    participant NullifierRegistry as Nullifier Havuzu

    Participant->>Participant: Merkle Kanıtı ve Nullifier Hesapla (N = H(Secret || Scope))
    Participant->>Verifier: verifyAndConsumeCredential(Root, Leaf, Proof, Nullifier)
    Verifier->>NullifierRegistry: Nullifier Daha Önce Harcandı mı?
    alt Harcanmamış (Geçerli)
        NullifierRegistry-->>Verifier: Temiz (Harcanmadı)
        Verifier->>NullifierRegistry: Nullifier'ı Mühürle (Harcanmış Olarak İşaretle)
        Verifier-->>Participant: İspat Geçerli & İşlem Onaylandı
    else Zaten Harcanmış (Çift Harcama)
        NullifierRegistry-->>Verifier: HATA: NULLIFIER_ALREADY_CONSUMED
        Verifier-->>Participant: İşlem İptal Edildi (Anti-Double-Spend)
    end
```

---

## 4. Hakem Heyeti Anti-Collusion Commit-Reveal Protokolü

Hakemlerin birbirlerinin notlarını görmeden bağımsız değerlendirme yapabilmesi için kriptografik iki aşamalı protokol uygulanır:

```mermaid
sequenceDiagram
    autonumber
    actor Jury as Jüri Üyesi
    participant Protocol as JuryScoringProtocol.sol
    actor Coordinator as Yarışma Koordinatörü

    Coordinator->>Protocol: setPhase(Commit)
    Jury->>Jury: Rubrik Notlarını ve Gizli Tuzu Hashle (CommitHash = H(Scores || Salt || Address))
    Jury->>Protocol: commitScore(teamId, CommitHash)
    Protocol-->>Jury: Taahhüt Blokzincire Yazıldı
    
    Coordinator->>Protocol: setPhase(Reveal)
    Jury->>Protocol: revealScore(teamId, Rubric, Salt)
    Protocol->>Protocol: CommitHash Doğrulaması Yap
    Protocol-->>Coordinator: Puan Konsensüse Eklendi
    
    Coordinator->>Protocol: finalizeEvaluation(teamId)
    Protocol-->>Coordinator: Ağırlıklı Konsensüs Puanı ve Derece Tescil Edildi
```

---

## 5. Soulbound Başarı Rozetleri (EIP-5192) Mimarisi

Yarışmada dereceye giren takımların elde ettiği madalyalar (`TeknofestBadgeNFT.sol`), geleneksel NFT'lerin aksine devredilemez (soulbound) niteliktedir:

```mermaid
flowchart TD
    Jury["Hakem Heyeti / Admin"] -->|"mintBadge(recipient, Gold, Cezeri Takımı)"| NFT["TeknofestBadgeNFT.sol"]
    NFT -->|"EIP-5192 Locked(tokenId)"| Holder["Öğrenci / Takım Cüzdanı"]
    Holder -.->|"transferFrom / safeTransferFrom"| Blocked["❌ REVERT: SoulboundTokenCannotBeTransferred()"]
```

---

## 6. Bizans Hata Toleranslı Telemetri Oracle Hub Mimarisi

Dağıtık uç yer istasyonlarından gelen sıcaklık ve irtifa verileri, aykırı değer filtresinden geçirilerek medyan hesaplanır:

```mermaid
flowchart LR
    N1["Trabzon Düğümü (21.4°C, 1250m)"] --> Hub["TelemetryOracleHub.sol"]
    N2["Samsun Düğümü (21.6°C, 1248m)"] --> Hub
    N3["Ankara Düğümü (21.5°C, 1252m)"] --> Hub
    N4["Hatalı Sensör (65.0°C - Outlier)"] --> Hub
    Hub --> Filter["Medyan & Aykırı Değer Filtresi"]
    Filter --> Consensus["Konsensüs Telemetri: 21.5°C, 1250m"]
```

---

## 7. Layer-2 Rollup Mutabakat & Uyuşmazlık (Fraud Proof) Mimarisi

Yüksek hacimli telemetri ve mikro işlemlerin L2 katmanında gruplanarak L1'e taşınması ve itiraz penceresi:

```mermaid
sequenceDiagram
    autonumber
    actor Sequencer as L2 Sıralayıcı (Sequencer)
    participant Contract as TeknofestRollupSettlement.sol
    actor Challenger as Doğrulayıcı / Challenger
    actor Arbiter as Hakem Heyeti / Arbiter

    Sequencer->>Contract: commitBatch(batchId, prevState, newState, txHash, count)
    Contract-->>Sequencer: Batch Kaydedildi (Status: Pending, 3 Gün Süre)

    alt Geçersiz Durum Geçişi İtirazı
        Challenger->>Contract: challengeBatch(batchId, invalidTxHash, reason)
        Contract-->>Challenger: Durum: Challenged
        Arbiter->>Contract: resolveChallenge(batchId, isFraudulent)
        Contract-->>Sequencer: Hatalı Batch Revert Edildi
    else İtiraz Yok (Süre Doldu)
        Sequencer->>Contract: finalizeBatch(batchId)
        Contract-->>Sequencer: Durum: Finalized (L1 Kesinleşti)
    end
```

---

## 8. Doğrulanabilir Merkeziyetsiz Depolama (IPFS / Arweave)

İHA CAD modelleri, telemetri arşivleri ve yazılım ikililerinin içerik adreslemeli güvenliği:

```mermaid
flowchart LR
    Dev["Geliştirici / Takım"] -->|"IPFS CID + SHA-256"| Reg["VerifiableStorageRegistry.sol"]
    PinNode["Pinning Düğümleri"] -->|"pinArtifact(CID)"| Reg
    User["Doğrulayıcı / Jüri"] -->|"verifyIntegrity(CID, ComputedHash)"| Reg
    Reg -->|"Sonuç"| Status["✔ Verified (%100 Bütünlük)"]
```

---

## 9. M-of-N Hazine & Ödül Escrow Kasası

500,000 TL / TKF değerindeki şampiyonluk ödüllerinin 2-of-3 çoklu imza ile korunması:

```mermaid
sequenceDiagram
    autonumber
    actor Signer1 as 1. İmzacı (Proposer)
    participant Vault as MultiSigTimelockVault.sol
    actor Signer2 as 2. İmzacı (Jüri Başkanı)
    actor Winner as Şampiyon Takım

    Signer1->>Vault: submitTransaction(Winner, 500.000 TKF, "1.lik Ödülü")
    Vault-->>Signer1: Tx #0 Oluşturuldu (Onay: 1/2)
    Signer2->>Vault: confirmTransaction(0)
    Vault-->>Signer2: Onay: 2/2 (Eşik Tamamlandı)
    Signer1->>Vault: executeTransaction(0)
    Vault->>Winner: 500.000 TKF Fon Transfer Edildi
```

---

## 10. Güvenlik ve Defansif Kodlama Önlemleri

1. **Reentrancy Koruması:** Tüm fonksiyonel dış çağrılarda `nonReentrant` bayrağı ile reentrancy zafiyetleri engellenmiştir (`contracts/security/ReentrancyAttacker.sol` ile test edilip doğrulanmıştır).
2. **Rol Tabanlı Erişim Kontrolü (RBAC):** `DEFAULT_ADMIN_ROLE`, `OPERATOR_ROLE`, `VERIFIER_ROLE`, `JURY_ROLE`, `COORDINATOR_ROLE`, `ORACLE_NODE_ROLE`, `SEQUENCER_ROLE`, `STORAGE_ADMIN_ROLE`, `RELAYER_ROLE` ve `BRIDGE_ADMIN_ROLE` ile tam yetki ayrımı sağlanmıştır.
3. **Acil Durum Devre Kesicisi (Circuit Breaker):** Beklenmedik durumlarda sistem `emergencyPause()` ile dondurulabilir.
4. **Kriptografik Replay Koruması:** Hem ZK kimliklerinde `nullifier` harcama denetimi hem de köprüde `nonce` kontrolü uygulanmıştır.
5. **Soulbound Kilitleme:** EIP-5192 standardına uygun `_beforeTokenTransfer` kancası ile başarı rozetlerinin satışı veya transferi engellenmiştir.
6. **M-of-N MultiSig Güvenliği:** Tekil anahtar tavizlerine karşı hazine fonları eşik imzaları ve timelock ile güvence altına alınmıştır.
