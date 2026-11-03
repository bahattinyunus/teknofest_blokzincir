# 📚 Block-Architect-TR: API & SDK Başvuru Kılavuzu

Bu doküman, **BlockArchitectSDK** kütüphanesini ve dahili REST API sunucusunu kullanarak 14 akıllı sözleşmeli kurumsal ekosisteme nasıl entegre olunacağını açıklar.

---

## 1. JavaScript / Node.js SDK

### Kurulum ve Başlatma
```javascript
const BlockArchitectSDK = require('./src/sdk/BlockArchitectSDK');

const sdk = new BlockArchitectSDK({
    rpcUrl: 'http://127.0.0.1:8545'
});
```

### Temel Metotlar

#### `submitOperation(rawData, tag)`
Bir veriyi veya JSON yükünü Keccak-256 ile özetleyip blokzincire kaydeder.
```javascript
const res = await sdk.submitOperation('Avionics Test Data', 'LOGISTICS');
console.log(res.opId, res.dataHash);
```

#### `submitBatch(dataArray, tag)`
Birden fazla işlemi Merkle ağacı kökü altında tek bir toplu işlemle mühürler.
```javascript
const batch = await sdk.submitBatch(['P1', 'P2', 'P3'], 'IOT_BATCH');
console.log('Merkle Root:', batch.merkleRoot);
```

#### `registerDID(category, identifier, didDocument)`
Yeni bir W3C uyumlu Merkeziyetsiz Kimlik (DID) kaydeder.
```javascript
const id = await sdk.registerDID('team', 'arch-trabzon-01', {
    university: 'Karadeniz Teknik Üniversitesi'
});
console.log(id.didUri); // "did:teknofest:2025:team:arch-trabzon-01"
```

#### `createShipment(trackingCode, manifestData, recipientAddress, initialLocation)`
Akıllı tedarik zinciri için yeni bir kargo sevkiyatı başlatır.
```javascript
const shipment = await sdk.createShipment(
    'TKF-LOG-01',
    'Otonom Uçuş Kartı',
    '0xRecipient...',
    'Trabzon/Of Lojistik Terminali'
);
```

#### `verifyZKMembership(root, leaf, proof, isLeft)`
Sıfır bilgi ispatı Merkle ağacı dahil olma kanıtını doğrular.
```javascript
const isValid = await sdk.verifyZKMembership(root, leaf, proof, isLeft);
```

#### `commitJuryScore(teamId, rubric, salt, juryAddress)` & `revealJuryScore(...)`
Jüri üyelerinin anti-collusion şifreli puanlama sürecini yürütür.
```javascript
const rubric = { architecture: 2500, security: 2400, innovation: 2450, implementation: 1450, presentation: 950 };
await sdk.commitJuryScore(teamId, rubric, salt, juryAddress);
await sdk.revealJuryScore(teamId, rubric, salt, juryAddress);
```

#### `commitRollupBatch(batchId, prevStateRoot, newStateRoot, txListHash, txCount)`
L2 Sequencer düğümü için yeni bir durum geçiş kökü taahhüt eder.
```javascript
const batch = await sdk.commitRollupBatch(1, '0xPrev', '0xNew', '0xTxList', 450);
console.log('Batch Status:', batch.status);
```

#### `challengeRollupBatch(batchId, invalidTxHash, reason)`
Hatalı veya sahte durum geçişine sahip bir batch'e itiraz (Fraud Proof) açar.
```javascript
await sdk.challengeRollupBatch(1, '0xBadTx', 'Geçersiz bakiye transferi');
```

#### `registerStorageArtifact(cid, sha256Checksum, fileSize, artifactType, teamDid)`
İçerik adreslemeli mühendislik CAD ve telemetri modelini tescil eder.
```javascript
await sdk.registerStorageArtifact('bafybeic...', '0xChecksum', 52428800, 'AVIONICS_CAD', 'did:teknofest:2025:team:cezeri');
```

#### `verifyStorageIntegrity(cid, computedChecksum)`
İndirilen dosyanın SHA-256 bütünlüğünü zincir üzerinde doğrular.
```javascript
const ver = await sdk.verifyStorageIntegrity('bafybeic...', '0xComputedChecksum');
console.log('Integrity Valid:', ver.isValid);
```

#### `submitVaultTx(destination, value, data, purpose)` & `confirmVaultTx(txIndex)`
M-of-N çoklu imzalı hazine/ödül transferi teklifi sunar ve onaylar.
```javascript
const { txIndex } = await sdk.submitVaultTx('0xWinner', '500000', '0x', '1.lik Ödülü');
await sdk.confirmVaultTx(txIndex, '0xSigner2');
await sdk.executeVaultTx(txIndex);
```

#### `runBenchmarkSuite(operationsCount)`
Sistem üzerinde gerçek zamanlı TPS, Merkle ve ZK stres testi icra eder.
```javascript
const bench = await sdk.runBenchmarkSuite(500);
console.log('Simulated TPS:', bench.metrics.simulatedTPS);
```

---

## 2. REST API Uç Noktaları

REST API sunucusu `node src/api/server.js` veya `npm start` komutuyla 3000 numaralı portta çalışır.

| Metot | Uç Nokta | Açıklama |
|---|---|---|
| `GET` | `/api/v1/health` | Sistem sağlık ve mimari protokol durumunu döndürür |
| `GET` | `/api/v1/metrics` | İşlem sayısı, aktif DID, ZK, NFT, L2 ve kargo istatistiklerini iletir |
| `POST` | `/api/v1/operations` | Blokzincire yeni bir işlem mühürler |
| `POST` | `/api/v1/operations/batch` | Toplu verileri Merkle köküyle işler |
| `POST` | `/api/v1/did/register` | Yeni bir W3C DID kimliği üretir |
| `POST` | `/api/v1/did/credential` | Belirtilen DID için doğrulanabilir kimlik belgesi düzenler |
| `POST` | `/api/v1/shipments` | Tedarik zinciri sevkiyatı başlatır |
| `POST` | `/api/v1/zk/commit-root` | ZK doğrulama ağacı kökünü ağa taahhüt eder |
| `POST` | `/api/v1/zk/verify` | ZK Merkle üyelik ispatını doğrular |
| `POST` | `/api/v1/jury/teams` | Yarışmacı finalist takımı sisteme kaydeder |
| `GET` | `/api/v1/jury/leaderboard` | Hakem heyeti konsensüs liderlik tablosunu döndürür |
| `POST` | `/api/v1/jury/commit` | Şifreli jüri taahhüdünü ağa yazar |
| `POST` | `/api/v1/jury/reveal` | Jüri puanını açığa çıkarıp konsensüse katar |
| `POST` | `/api/v1/nft/mint` | EIP-5192 Soulbound başarı rozeti basar |
| `GET` | `/api/v1/nft/badges` | Basılan tüm başarı madalyalarını listeler |
| `POST` | `/api/v1/oracle/telemetry` | Dağıtık sensör telemetri verisi iletir |
| `GET` | `/api/v1/oracle/consensus` | Medyan ve aykırı değer filtrelenmiş konsensüs verisi döner |
| `POST` | `/api/v1/paymaster/sponsor` | ERC-4337 sıfır gazlı sponsorlu işlem yürütür |
| `GET` | `/api/v1/rollup/batches` | Tüm Layer-2 Rollup batch'lerini listeler |
| `POST` | `/api/v1/rollup/commit` | Sequencer L2 state batch taahhüdü mühürler |
| `POST` | `/api/v1/rollup/challenge` | L2 batch'e fraud proof itirazı açar |
| `POST` | `/api/v1/rollup/finalize` | İtiraz süresi dolan L2 batch'i finalize eder |
| `GET` | `/api/v1/storage/artifacts`| Tescilli IPFS mühendislik dokümanlarını listeler |
| `POST` | `/api/v1/storage/register` | Yeni bir IPFS mühendislik modelini kaydeder |
| `POST` | `/api/v1/storage/verify` | SHA-256 sağlama değeri bütünlüğünü denetler |
| `GET` | `/api/v1/vault/transactions`| Çoklu imzalı hazine işlemlerini listeler |
| `POST` | `/api/v1/vault/submit` | Hazine / ödül dağıtım teklifi sunar |
| `POST` | `/api/v1/vault/confirm` | M-of-N çoklu imzalı işleme onay verir |
| `POST` | `/api/v1/vault/execute` | Eşik onayı alan hazine işlemini icra eder |
| `POST` | `/api/v1/benchmark/run` | Canlı TPS ve stres testini çalıştırır |
| `GET` | `/api/v1/security/audit` | Otomatik penetrasyon ve güvenlik raporunu döndürür |
| `POST` | `/api/v1/bridge/dispatch` | Çapraz zincir köprüsüne mesaj sevk eder |
