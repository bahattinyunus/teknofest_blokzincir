# 📜 White Paper: The Block-Architect Protocol
### TEKNOFEST Blokzinciri için Sıfır Güven Tabanlı Kurumsal DApp Referans Mimarisi

**Yazar:** Bahattin Yunus Çetin  
**Unvan:** IT Architect  
**Konum:** Trabzon / Of  
**Sürüm:** 4.0.0 (Grandmaster Enterprise)  
**Tarih:** 2025/2026  

---

## Özet (Abstract)
Blokzinciri teknolojisi, yalnızca finansal transferler için değil; kamu güvenliği, ulusal savunma sanayii tedarik zinciri, gizlilik korumalı kimlik doğrulama, Soulbound başarı tescili, Layer-2 rollup ölçeklenebilirliği, merkeziyetsiz mühendislik depolaması ve çoklu imzalı hazine yönetişimi için de kritik bir omurga teşkil etmektedir. Bu çalışmada sunulan **Block-Architect Protocol**, Türkiye'nin **Milli Teknoloji Hamlesi** vizyonu doğrultusunda TEKNOFEST Blokzinciri Yarışması için geliştirilmiş, yüksek güvenlikli, modüler ve EVM uyumlu 14 sözleşmeli bir kurumsal blokzinciri ekosistemidir.

Protokol; rol tabanlı erişim kontrollü çekirdek sistem (`BlockArchitectCore`), W3C v1.0 uyumlu Merkeziyetsiz Kimlik kaydı (`IdentityRegistry`), IoT telemetri mühürlü tedarik zinciri takibi (`SupplyChainTracker`), Sıfır Bilgi İspatı doğrulama motoru (`ZKProofVerifier`), jüri manipülasyonunu engelleyen commit-reveal puanlama protokolü (`JuryScoringProtocol`), EIP-5192 Soulbound NFT madalya sertifikasyonu (`TeknofestBadgeNFT`), dağıtık çoklu düğüm Bizans hata toleranslı telemetri oraclesı (`TelemetryOracleHub`), ERC-4337 hesap soyutlama gaz sponsorluğu (`TeknofestPaymaster`), Layer-2 Optimistic & Validity Rollup mutabakat motoru (`TeknofestRollupSettlement`), IPFS içerik adreslemeli mühendislik arşivi (`VerifiableStorageRegistry`), M-of-N çoklu imzalı hazine/ödül kasası (`MultiSigTimelockVault`), L2 durum aktarımı sağlayan çapraz zincir köprüsü (`CrossChainBridgeAnchor`), deflasyonist ekonomik modele sahip ekosistem jetonu (`TeknofestToken`) ve timelock güvenceli merkeziyetsiz otonom yönetim (`GovernanceDAO`) bileşenlerinden meydana gelir.

---

## 1. Giriş ve Problem Tanımı
Mevcut kurumsal blokzinciri entegrasyonlarında karşılaşılan temel zorluklar şunlardır:
1. **Veri Bütünlüğü ve Dış Dünya Entegrasyonu:** IoT cihazlarından gelen verilerin (sıcaklık, nem, irtifa) tekil oracle manipülasyonlarına açık olması.
2. **Kimlik Yönetiminde Gizlilik ve Güvenlik:** Katılımcıların ve kurumların verilerinin merkezi veritabanlarında sızıntılara maruz kalması.
3. **Değerlendirme Şeffaflığı ve Hakem Kolüzyonu:** Yarışma değerlendirmelerinde hakemlerin birbirlerinin notlarından etkilenmesi veya puan sızıntıları.
4. **Başarı Belgelerinin Devredilebilirliği:** Geleneksel NFT'lerin satılabilir olması sebebiyle yarışma ödül ve madalyalarının sahte transferlere konu olabilmesi.
5. **Kullanıcı Giriş Bariyeri (Gas Maliyeti):** Öğrenci takımlarının işlem gerçekleştirebilmek için yerel kripto para edinme zorunluluğu.
6. **Yüksek Frekanslı Veri ve Depolama Maliyetleri:** Büyük mühendislik CAD modellerinin ve yüksek frekanslı uçuş telemetrisinin doğrudan L1 blokzincirine yazılmasının imkansız maliyeti.
7. **Büyük Ödül ve Hazine Güvenliği:** Yüksek montanlı ödül fonlarının tek bir anahtar taviziyle boşaltılma riski.

---

## 2. Mimari ve Matematiksel Modeller

### 2.1 Merkle Ağacı ve Toplu İşlem Verimliliği
Toplu telemetri mühürleme işlemlerinde $n$ adet işlem verisi ($L_1, L_2, \dots, L_n$) için Keccak-256 tabanlı ikili Merkle Ağacı kullanılır:

$$H_{parent} = \text{Keccak256}(H_{left} \parallel H_{right})$$

Bu sayede zincir üzerine yalnızca 32 baytlık **Merkle Kökü (Merkle Root)** yazılarak depolama karmaşıklığı $O(n)$ yerine $O(1)$'e indirgenir; doğrulama karmaşıklığı ise $O(\log n)$ olarak garanti edilir.

### 2.2 Sıfır Bilgi İspatı (ZK) & Pedersen Aralık Taahhüdü
Katılımcıların gizli verilerini veya sensör değerlerini ($v$) açıklamadan $v \in [v_{min}, v_{max}]$ olduğunu kanıtlamak için Pedersen taahhütleri ve nullifier mekanizması kullanılır:

$$C = \text{Keccak256}(v \parallel r)$$

Burada $r \in_R \{0, 1\}^{256}$ kriptografik körleme faktörüdür (blinding factor). Çift harcamayı engellemek amacıyla tek kullanımlık **Nullifier** üretilir:

$$\mathcal{N} = \text{Keccak256}(sk \parallel \text{ScopeID})$$

$\mathcal{N}$ değeri zincir üzerinde yalnızca bir defa tüketilebilir ($O(1)$ lookup).

### 2.3 Layer-2 Optimistic Rollup Mutabakat & Uyuşmazlık Penceresi
Her $B_k$ batch'i için state root geçiş fonksiyonu $S_{k} = \mathcal{STF}(S_{k-1}, T_k)$ şartına bağlıdır:

$$\text{Finalize}(B_k) \iff \forall t \in [t_{submit}, t_{submit} + \Delta_{dispute}], \quad \neg \text{Challenged}(B_k)$$

Burada $\Delta_{dispute} = 3 \text{ gün}$ olarak sabitlenmiştir.

### 2.4 İçerik Adreslemeli Bütünlük Doğrulaması (CID & SHA-256)
Büyük mühendislik dosyaları için içerik özeti $H_{file} = \text{SHA256}(D)$ hesaplanır ve IPFS CIDv1 ile eşleştirilir:

$$\text{VerifyIntegrity}(CID, H') = \begin{cases} 1 & \text{eğer } H_{file} == H' \\ 0 & \text{aksi takdirde} \end{cases}$$

### 2.5 M-of-N Hazine Çoklu İmza Konsensüsü
Kasadan para çıkışı için en az $M$ adet yetkili imzacının açık onayı zorunludur:

$$\sum_{j=1}^{N} \mathbb{I}(\text{Confirmed}(txId, Signer_j)) \ge M$$

---

## 3. 14'lü Protokol Sözleşmeleri Matrisi

| Akıllı Sözleşme | Görev ve Standart | Güvenlik Mekanizması |
|---|---|---|
| `BlockArchitectCore.sol` | Çekirdek İşlem ve Düğüm Yetkilendirme | RBAC, Pausable, ReentrancyGuard |
| `IdentityRegistry.sol` | W3C DID v1.0 & Doğrulanabilir Başarı Belgesi (VC) | Hiyerarşik İzinler, Geçerlilik Süresi |
| `SupplyChainTracker.sol` | Aviyonik ve Kargo Telemetri Takibi | IoT SHA3 İmzaları, Çok Taraflı İmza |
| `ZKProofVerifier.sol` | Sıfır Bilgi İspatı & Nullifier Gizlilik Motoru | Anti-Double-Spend, Merkle Membership |
| `JuryScoringProtocol.sol` | TEKNOFEST Hakem Heyeti Puanlama Konsensüsü | Commit-Reveal Anti-Collusion Scheme |
| `TeknofestBadgeNFT.sol` | EIP-5192 Soulbound Başarı Rozeti & Madalyaları | Kalıcı Transfer Kilidi (Non-transferable) |
| `TelemetryOracleHub.sol` | Dağıtık Çoklu Düğüm Telemetri Konsensüsü | Bizans Hata Toleranslı Medyan Filtresi |
| `TeknofestPaymaster.sol` | ERC-4337 Hesap Soyutlama & Gazsız Sponsorluk | Günlük Bütçe Kotası, Whitelist Kontrolü |
| `TeknofestRollupSettlement.sol`| Layer-2 Optimistic & Validity Rollup Mutabakatı | Fraud Proof Dispute Window, State Lineage |
| `VerifiableStorageRegistry.sol`| Merkeziyetsiz Depolama (IPFS) & Bütünlük Tescili| SHA-256 Checksum, Pinning Node Proof |
| `MultiSigTimelockVault.sol` | M-of-N Hazine ve Yarışma Ödül Escrow Kasası | 2-of-3 Eşik İmzası, Timelock Gecikmesi |
| `CrossChainBridgeAnchor.sol`| L2/Subnet ile Ethereum/Polygon Durum Köprüsü | Monotonic Nonce Replay Guard, Multi-Sig |
| `TeknofestToken.sol` | $TKF ERC-20 Fayda ve Doğrulayıcı Teminatı | Fixed Cap (10M), Ceza Yakımı (Slashing) |
| `GovernanceDAO.sol` | Topluluk Teklifleri ve Parametre Değişimi | Kuorum, 24 Saatlik Timelock |

---

## 4. Tehdit Analizi ve Karşı Önlemler
* **Sybil Saldırıları:** Yalnızca `ADMIN_ROLE` tarafından yetkilendirilmiş veya minimum 1,000 TKF teminat yatırmış doğrulayıcı düğümler işlem mühürleyebilir.
* **Front-Running ve MEV:** Hassas lojistik ve jüri puanlama süreçlerinde Commit-Reveal şeması ile sızıntılar engellenir.
* **Replay ve Çift Harcama:** ZK nullifier'ları ve köprü nonce tabloları ile her işlem tekil kılınır.
* **Reentrancy Saldırıları:** `ReentrancyGuard` kilitleri ve `contracts/security/ReentrancyAttacker.sol` test donanımı ile doğrulanmış CEI mimarisi.
* **Tekil Anahtar Tavizi (Single Point of Failure):** MultiSig Timelock Vault ile büyük montanlı transferler en az 2 bağımsız anahtar onayı gerektirir.

---

## 5. Yol Haritası (Roadmap)
* **Faz 1 (2025 Q1-Q2):** Çekirdek mimari tasarım, temel sözleşmeler ve birim test süitinin tamamlanması.
* **Faz 2 (2025 Q3-Q4):** 15 sekmeli Web3 Yönetim Konsolu, ZK-Proof motoru, Jüri Commit-Reveal protokolü ve Çapraz Zincir Köprüsü.
* **Faz 3 (2026 Q1-Q2):** TEKNOFEST yarışma sahasında canlı aviyonik parça lojistik takibi, Soulbound NFT ve Paymaster gaz sponsorluğu.
* **Faz 4 (2026 Q3+):** Layer-2 Rollup Settlement, IPFS doğrulanabilir depolama ve M-of-N Hazine kasası entegrasyonu.
