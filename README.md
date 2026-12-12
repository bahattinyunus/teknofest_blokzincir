<!-- TEKNOFEST-REPOSITORY-NAME:START -->
> **Canonical repository:** `teknofest-blokzincir-milli-zincir`
<!-- TEKNOFEST-REPOSITORY-NAME:END -->

<p align="center">
  <a href="https://www.teknofest.org/">
    <img src="https://img.shields.io/badge/TEKNOFEST_PROJECT-ARAT_DYNAMICS-0B3D91?style=for-the-badge" alt="TEKNOFEST Project by Arat Dynamics" />
  </a>
</p>

# 🔗 Block-Architect-TR: TEKNOFEST Kurumsal Blokzinciri Referans Mimarisi

<p align="center">
  <img src="https://img.shields.io/badge/TEKNOFEST-2025%20%7C%202026-blue?style=for-the-badge&logo=rocket&logoColor=white" alt="TEKNOFEST">
  <img src="https://img.shields.io/badge/Kategori-Blokzinciri-orange?style=for-the-badge&logo=ethereum&logoColor=white" alt="Category">
  <img src="https://img.shields.io/badge/Solidity-0.8.20-363636?style=for-the-badge&logo=solidity&logoColor=white" alt="Solidity">
  <img src="https://img.shields.io/badge/S%C3%B6zle%C5%9Fmeler-14'l%C3%BC%20Kurumsal%20S%C3%BCit-indigo?style=for-the-badge&logo=contract&logoColor=white" alt="Contracts">
  <img src="https://img.shields.io/badge/Tests-41%2F41%20Passing-success?style=for-the-badge&logo=checkmarx&logoColor=white" alt="Tests">
  <img src="https://img.shields.io/badge/Web3%20Konsol-15%20Sekmeli-purple?style=for-the-badge&logo=electron&logoColor=white" alt="Console">
  <img src="https://img.shields.io/badge/S%C3%BCr%C3%BCm-4.0.0%20Grandmaster-gold?style=for-the-badge&logo=git&logoColor=white" alt="Version">
  <img src="https://img.shields.io/badge/Mimar-Bahattin%20Yunus%20%C3%87etin-darkblue?style=for-the-badge&logo=linkedin&logoColor=white" alt="Architect">
</p>

<p align="center">
  <img src="docs/assets/banner.jpg" alt="Block-Architect-TR Hero Banner" width="100%" style="border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
</p>

---

## 📌 Proje Vizyonu ve Genel Bakış
**Block-Architect-TR**, TEKNOFEST Blokzinciri Yarışması standartlarında tasarlanmış; **Sıfır Güven (Zero Trust Architecture)** prensipleri üzerine inşa edilen kurumsal düzeyde bir blokzinciri, merkeziyetsiz kimlik (DID/SSI), sıfır bilgi ispatı (ZK-Proof), anti-collusion hakem heyeti konsensüsü, Soulbound NFT başarı sertifikasyonu (EIP-5192), dağıtık Bizans hata toleranslı telemetri oraclesı, ERC-4337 sıfır-gas sponsorluğu (Paymaster), Layer-2 Rollup mutabakat motoru, IPFS içerik adreslemeli mühendislik depolaması, M-of-N çoklu imzalı hazine/ödül kasası, L2 durum köprüsü ve akıllı tedarik zinciri referans platformudur.

Türkiye'nin **Milli Teknoloji Hamlesi** hedefleri doğrultusunda geliştirilen bu mimari; yüksek ölçeklenebilirlik (>80,000 simüle TPS), gizlilik korumalı doğrulama, manipülasyonsuz jüri puanlaması, bağımsız güvenlik denetlenebilirliği ve görev kritik IoT telemetri mühürleme yeteneklerini bir araya getirir.

---

## 🏛️ 14'lü Akıllı Sözleşme Mimarisi ve Ekosistem

```mermaid
flowchart TD
    subgraph Core["Çekirdek Güvenlik & Hazine Katmanı"]
        A["BlockArchitectCore.sol<br/>(RBAC & Devre Kesici)"]
        E["TeknofestToken.sol ($TKF)<br/>(Staking %12 APY & Ceza Yakımı)"]
        D["GovernanceDAO.sol<br/>(Topluluk Oylaması & Timelock)"]
        P["TeknofestPaymaster.sol<br/>(ERC-4337 Sıfır-Gaz Sponsorluğu)"]
        VAULT["MultiSigTimelockVault.sol<br/>(M-of-N Hazine & Ödül Escrow Kasası)"]
    end

    subgraph L2Layer["Ölçeklenebilirlik, Depolama & Köprü Katmanı"]
        ROLLUP["TeknofestRollupSettlement.sol<br/>(L2 Optimistic / Validity Rollup)"]
        STORAGE["VerifiableStorageRegistry.sol<br/>(IPFS / Arweave CAD Depolama)"]
        BRIDGE["CrossChainBridgeAnchor.sol<br/>(L2 / Polygon / EVM Durum Köprüsü)"]
        ORC["TelemetryOracleHub.sol<br/>(Çoklu Düğüm Medyan Oracle)"]
    end

    subgraph Business["Uygulama, Kimlik & Jüri Doğrulama Katmanı"]
        B["IdentityRegistry.sol<br/>(W3C DID & Verifiable Credentials)"]
        C["SupplyChainTracker.sol<br/>(IoT Telemetri & Soğuk Zincir)"]
        F["ZKProofVerifier.sol<br/>(Sıfır Bilgi İspatı & Nullifier)"]
        G["JuryScoringProtocol.sol<br/>(Commit-Reveal Hakem Puanlama)"]
        NFT["TeknofestBadgeNFT.sol<br/>(EIP-5192 Soulbound Madalyalar)"]
    end

    A --> B
    A --> C
    A --> F
    A --> G
    A --> NFT
    A --> ORC
    A --> BRIDGE
    A --> ROLLUP
    A --> STORAGE
    E --> D
    P --> A
    VAULT --> A
```

### 1. Çekirdek Güvenlik Protokolü (`BlockArchitectCore.sol`)
* **Rol Tabanlı Erişim Kontrolü (RBAC):** `DEFAULT_ADMIN_ROLE`, `OPERATOR_ROLE` ve `AUDITOR_ROLE` ile yetki ayrımı.
* **Acil Durum Devre Kesicisi (Circuit Breaker):** Beklenmedik acil durumlarda `emergencyPause()` ile sistemi dondurma ve güvenle yeniden başlatma.
* **Toplu İşlem Verimliliği:** Merkle ağacı kökleri ile gas optimizasyonlu toplu işlem mühürleme.

### 2. Merkeziyetsiz Kimlik - Self-Sovereign Identity (`IdentityRegistry.sol`)
* **W3C DID v1.0 Standardı:** `did:teknofest:2025:[kategori]:[id]` formatında takım, öğrenci, cihaz ve düğüm kimlikleri.
* **Doğrulanabilir Başarı Belgeleri (VC):** Hakem heyetlerinin yarışmacı takımlara şeffaf, zaman damgalı ve kriptografik başarı belgeleri vermesi.

### 3. Akıllı Tedarik Zinciri & Soğuk Zincir IoT Telemetrisi (`SupplyChainTracker.sol`)
* Görev kritik aviyonik donanımlar, bataryalar ve sensör paketlerinin uçtan uca nakliye takibi.
* Sıcaklık, nem ve GPS koordinatlarının SHA3/Keccak-256 kriptografik mühürleri ile anlık doğrulanması.

### 4. Sıfır Bilgi İspatı & Gizlilik Motoru (`ZKProofVerifier.sol`)
* T.C. Kimlik veya ham sensör verisini ifşa etmeden Merkle üyelik doğrulaması.
* Kriptografik körleme faktörlü Pedersen aralık kanıtları ($min \le v \le max$).
* Çift harcamayı ve kimlik mükerrerliğini önleyen tek kullanımlık **Nullifier** mimarisi.

### 5. TEKNOFEST Hakem Heyeti Puanlama Konsensüsü (`JuryScoringProtocol.sol`)
* Hakemlerin birbirlerinin notlarını görmesini ve puan manipülasyonunu engelleyen **Commit-Reveal şeması**.
* Mimariden sunuma 5 kategorili ağırlıklı rubrik değerlendirmesi ve akıllı sözleşme onaylı derece tescili.

### 6. Soulbound Başarı Madalyaları & Nişanları (`TeknofestBadgeNFT.sol`)
* **EIP-5192 Devredilemez Sertifika:** Dereceye giren takımlara verilen altın, gümüş, bronz madalyaların ve hakem heyeti nişanlarının ikinci el satışı ve transferi akıllı sözleşme düzeyinde kilitlidir.

### 7. Dağıtık IoT Aviyonik Telemetri Oracle Hub (`TelemetryOracleHub.sol`)
* Trabzon, Samsun, Ankara ve İstanbul istasyonlarından gelen çoklu sensör verilerini toplar.
* **Bizans Hata Toleranslı Medyan:** Aykırı değerleri (outlier) ve sensör manipülasyonlarını otomatik filtreleyerek hatasız konsensüs telemetrisi üretir.

### 8. Hesap Soyutlama & Sıfır-Gaz Sponsorluğu (`TeknofestPaymaster.sol`)
* **ERC-4337 Standardı:** Yarışmacı öğrenci takımlarının gas ücreti ödemeden işlem yapabilmesi için kurumsal paymaster havuzundan sponsorluk sağlar.

### 9. Layer-2 Rollup Mutabakat Motoru (`TeknofestRollupSettlement.sol`)
* **Optimistic & Validity Rollup:** Yüksek frekanslı IoT telemetri verilerini ve mikro işlemleri L2 katmanında toplayarak state root taahhüdü mühürler.
* **Sahtecilik İspatı (Fraud Proof) Penceresi:** 3 günlük uyuşmazlık süresi, hakem kararı ile revert veya kesinleşme (finalization).

### 10. Doğrulanabilir Merkeziyetsiz Depolama (`VerifiableStorageRegistry.sol`)
* **İçerik Adreslemeli IPFS/Arweave Kaydı:** İHA aerodinamik CAD modelleri (STEP), uçuş kontrol yazılım ikilileri ve telemetri arşivlerini SHA-256 sağlama değeriyle zincire bağlar.
* Uç depolama düğümlerinin (pinning nodes) çoğaltma onayı ve zincir üzerinde bütünlük denetimi.

### 11. Çoklu İmzalı Hazine & Ödül Kasası (`MultiSigTimelockVault.sol`)
* **M-of-N Eşik İmzası:** TEKNOFEST birincilik, ikincilik ödülleri (500,000 TL / TKF) için 2-of-3 çoklu imza ve timelock onay koruması.
* Yetkisiz tek taraflı fon çekimlerini kesin olarak engelleyen kurumsal hazine defansı.

### 12. Çapraz Zincir Durum Köprüsü (`CrossChainBridgeAnchor.sol`)
* TEKNOFEST yerel alt ağı (Subnet / Rollup) ile Polygon (#137) veya Ethereum (#1) arasında durum ve tescil aktarımı.
* Eşik multi-sig relayer doğrulaması ve monotonik nonce replay koruması.

### 13. Ekosistem Tokenomiği ve Staking (`TeknofestToken.sol`)
* Sabit 10,000,000 arz tavanına sahip `$TKF` ERC-20 hizmet jetonu.
* Doğrulayıcı düğümler için yıllık %12 getiri oranlı (APY) Proof-of-Stake modeli ve kötü niyet cezası (slashing).

### 14. DAO ve Topluluk Yönetişimi (`GovernanceDAO.sol`)
* Şeffaf teklif oluşturma, oy kullanma, kuorum takibi ve 24 saatlik timelock icra koruması.

---

## ⚡ Hızlı Başlangıç (Quickstart)

### 1. Depoyu Klonlayın
```bash
git clone https://github.com/bahattinyunus/teknofest-blokzincir-milli-zincir.git
cd teknofest-blokzincir-milli-zincir
```

### 2. Bağımsız Test Süitini Çalıştırın (41/41 Başarılı)
Dahili test koşucusu harici paket indirmesi gerektirmeden saniyeler içinde çalışır:
```bash
node test/runner.js
# veya
npm test
```

### 3. Canlı Stres ve TPS Benchmark Testini Çalıştırın
```bash
node src/cli/cli.js benchmark 500
# veya
npm run benchmark
```

### 4. Uçtan Uca Canlı Simülasyon Senaryosunu Başlatın (14 Sözleşme Entegre)
```bash
node src/cli/cli.js demo
# veya
npm run demo
```

### 5. REST API ve Oracle Sunucusunu Başlatın
```bash
node src/api/server.js
# veya
npm start
```
* **Sağlık Kontrolü:** `http://localhost:3000/api/v1/health`
* **Canlı Metrikler:** `http://localhost:3000/api/v1/metrics`
* **Rollup Batches:** `http://localhost:3000/api/v1/rollup/batches`
* **IPFS Artifacts:** `http://localhost:3000/api/v1/storage/artifacts`
* **Multi-Sig Vault:** `http://localhost:3000/api/v1/vault/transactions`
* **Canlı Benchmark:** `http://localhost:3000/api/v1/benchmark/run`
* **Güvenlik Denetimi:** `http://localhost:3000/api/v1/security/audit`

### 6. Web3 Yönetim Konsolunu Görüntüleyin (15 Sekmeli Arayüz)
`frontend/index.html` dosyasını doğrudan herhangi bir tarayıcıda açabilir veya yerel sunucu başlatabilirsiniz:
```bash
npm run serve:frontend
```
> **Not:** Arayüz, MetaMask yüklü olmasa bile yerleşik **Sandbox Mimari Modu** sayesinde tüm 14 sözleşme fonksiyonunu, cüzdan bakiyelerini, canlı TPS ölçümünü ve güvenlik simülasyonunu eksiksiz çalıştırır.

<p align="center">
  <img src="docs/assets/dashboard_preview.jpg" alt="Block-Architect-TR Web3 Console Dashboard" width="100%" style="border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
</p>

---

## 📂 Proje Dizin Yapısı

```
teknofest-blokzincir-milli-zincir/
├── .github/workflows/       # GitHub Actions otomatik CI/CD test hattı
│   └── ci.yml
├── contracts/               # EVM Uyumlu 14 Akıllı Sözleşme
│   ├── common/              # Modüler güvenlik tabanı (Ownable, Pausable, RBAC, Guard, IERC721)
│   ├── security/            # Reentrancy & Exploit test harness
│   ├── BlockArchitectCore.sol
│   ├── IdentityRegistry.sol
│   ├── SupplyChainTracker.sol
│   ├── ZKProofVerifier.sol
│   ├── JuryScoringProtocol.sol
│   ├── TeknofestBadgeNFT.sol
│   ├── TelemetryOracleHub.sol
│   ├── TeknofestPaymaster.sol
│   ├── TeknofestRollupSettlement.sol
│   ├── VerifiableStorageRegistry.sol
│   ├── MultiSigTimelockVault.sol
│   ├── CrossChainBridgeAnchor.sol
│   ├── TeknofestToken.sol
│   └── GovernanceDAO.sol
├── docs/                    # Profesyonel Dokümantasyon
│   ├── assets/              # Mimari banner ve arayüz görselleri
│   │   ├── banner.jpg
│   │   └── dashboard_preview.jpg
│   ├── ARCHITECTURE.md      # Detaylı Mermaid mimari diyagramları (14 sözleşme)
│   ├── WHITE_PAPER.md       # Akademik düzeyde teknik White Paper (v4.0)
│   └── API_REFERENCE.md     # SDK ve REST API başvuru kılavuzu
├── frontend/                # 15 Sekmeli Web3 Yönetim & Denetleme Konsolu
│   ├── index.html           # Futuristik Web3 arayüzü
│   ├── app.js               # Canlı blok zincir simülatörü, Rollup, IPFS & Vault köprüsü
│   ├── style.css            # Glassmorphism ve neon tema stilleri
│   └── README.md
├── scripts/                 # Dağıtım ve Veri Tohumlama Betikleri
│   ├── deploy.js            # 14 sözleşmeyi dağıtıp JSON çıktıları üreten betik
│   └── seedData.js          # Kapsamlı demo takımları, ZK, Rollup, IPFS ve Vault verileri
├── src/                     # Node.js SDK, REST API ve CLI
│   ├── api/server.js        # 25+ endpoint'li hafif REST API, Oracle & Benchmark servisi
│   ├── cli/cli.js           # İnteraktif terminal yönetim aracı (rollup, storage, vault, benchmark)
│   ├── sdk/BlockArchitectSDK.js # 14 sözleşmeli birleşik JavaScript blokzincir istemcisi
│   ├── utils/crypto.js      # Merkle Tree, ZK Proof, Pedersen, W3C DID fonksiyonları
│   └── main.js              # Kütüphane ana giriş noktası
├── test/                    # Birim ve Entegrasyon Testleri
│   ├── runner.js            # 41/41 Başarılı bağımsız test koşucusu
│   ├── BlockArchitectCore.test.js
│   ├── IdentityRegistry.test.js
│   ├── SupplyChainTracker.test.js
│   ├── ZKProofVerifier.test.js
│   ├── JuryScoringProtocol.test.js
│   └── CrossChainBridgeAnchor.test.js
├── hardhat.config.js        # Hardhat ağ ve Solidity derleme ayarları
├── package.json             # Bağımlılıklar ve çalıştırma komutları
└── README.md                # Proje tanıtım belgesi
```

---

## 👨‍💻 Hazırlayan ve Mimar Hakkında

**Bahattin Yunus Çetin**  
*IT Architect | Blokzincir Araştırmacısı*  
Trabzon / Of

Kurumsal teknoloji mimarileri, dağıtık sistemler ve blokzinciri altyapıları üzerine odaklanmış bir bilişim profesyoneli. Türkiye'nin blokzinciri ekosistemini güçlendirmek ve yerli teknolojilerin küresel standartlarda uygulanmasını sağlamak amacıyla topluluğa katkı sunmaktadır.

* **LinkedIn:** [linkedin.com/in/bahattinyunus](https://www.linkedin.com/in/bahattinyunus/)
* **GitHub:** [github.com/bahattinyunus](https://github.com/bahattinyunus)

---

## 📄 Lisans
Bu proje [MIT Lisansı](LICENSE) altında açık kaynak olarak sunulmuştur.

<p align="center">
  <img src="https://img.shields.io/badge/Powered%20By-TEKNOFEST-red?style=for-the-badge&logo=rocket&logoColor=white" alt="TEKNOFEST Support">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TEKNOFEST-2026-0B3D91?style=for-the-badge&logoColor=white" alt="TEKNOFEST 2026" />
  <img src="https://img.shields.io/badge/ARAT_DYNAMICS-ENGINEERING-111827?style=for-the-badge" alt="Arat Dynamics Engineering" />
</p>

<h3 align="center">TEKNOFEST Projesi</h3>

<p align="center">
  <strong>İnovasyon · Mühendislik · Geleceğin Teknolojileri</strong><br/>
  <sub>Designed &amp; engineered by <a href="https://github.com/ARAT-DYNAMICS"><strong>Arat Dynamics</strong></a></sub><br/>
  <sub>Bahattin Yunus ÇETİN</sub>
</p>

<p align="center">
  <a href="https://www.teknofest.org/">TEKNOFEST</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/ARAT-DYNAMICS">Arat Dynamics</a>
</p>
