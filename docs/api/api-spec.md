# Spesifikasi REST API (`emas-watch-v2`)

Dokumen ini mendefinisikan seluruh endpoint Express API, parameter validasi, serta kontrak JSON seragam untuk brand **Antam**, **Galeri24**, dan **UBS**.

---

## 1. Standar Envelope Response

### Response Sukses
```json
{
  "success": true,
  "meta": {
    "source": "galeri24.co.id",
    "currency": "IDR",
    "count": 1
  },
  "data": []
}
```

### Response Error
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid query parameter",
    "details": [
      {
        "field": "brand",
        "message": "Expected 'antam' | 'galeri24' | 'ubs'"
      }
    ]
  },
  "requestId": "9d8a51b0-7383-4c2b-9f16-5a4c1b7e8123"
}
```

---

## 2. Daftar Endpoint

### 2.1 `GET /health`
Memeriksa kesiapan server Express dan konektivitas database (`SELECT 1`).

**Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "status": "ok",
    "database": "connected",
    "client": "sqlite",
    "uptimeSeconds": 142
  }
}
```

---

### 2.2 `GET /api/v1/prices/latest`
Mengambil harga terbaru yang tersimpan untuk semua brand atau brand/gramasi tertentu. **Setiap item memiliki field dan tipe JSON yang identik** di seluruh brand.

**Query Parameters (opsional):**
- `brand`: `antam` | `galeri24` | `ubs`
- `weight`: angka gramasi positif, mis. `0.5`, `1`, `5`, `100`

**Contoh Response `200 OK` (`?weight=1`):**
```json
{
  "success": true,
  "meta": {
    "source": "galeri24.co.id",
    "currency": "IDR",
    "count": 3
  },
  "data": [
    {
      "brand": "antam",
      "brandLabel": "ANTAM",
      "weightGrams": 1,
      "sellPrice": 2509000,
      "buybackPrice": 2175000,
      "spread": 334000,
      "sellPricePerGram": 2509000,
      "buybackPricePerGram": 2175000,
      "isAvailable": true,
      "sourceUpdatedDate": "2026-12-15",
      "sourceUpdatedLabel": "Diperbarui Selasa, 15 Desember 2026",
      "scrapedAt": "2026-12-15T08:00:00.000Z"
    },
    {
      "brand": "galeri24",
      "brandLabel": "GALERI 24",
      "weightGrams": 1,
      "sellPrice": 2335000,
      "buybackPrice": 2199000,
      "spread": 136000,
      "sellPricePerGram": 2335000,
      "buybackPricePerGram": 2199000,
      "isAvailable": true,
      "sourceUpdatedDate": "2026-12-15",
      "sourceUpdatedLabel": "Diperbarui Selasa, 15 Desember 2026",
      "scrapedAt": "2026-12-15T08:00:00.000Z"
    },
    {
      "brand": "ubs",
      "brandLabel": "UBS",
      "weightGrams": 1,
      "sellPrice": 2358000,
      "buybackPrice": 2175000,
      "spread": 183000,
      "sellPricePerGram": 2358000,
      "buybackPricePerGram": 2175000,
      "isAvailable": true,
      "sourceUpdatedDate": "2026-12-15",
      "sourceUpdatedLabel": "Diperbarui Selasa, 15 Desember 2026",
      "scrapedAt": "2026-12-15T08:00:00.000Z"
    }
  ]
}
```

---

### 2.3 `GET /api/v1/prices/compare`
Mengelompokkan harga terbaru berdasarkan `weightGrams` agar client dapat membandingkan `antam`, `galeri24`, dan `ubs` secara berdampingan dengan bentuk objek yang konsisten (`null` jika brand tidak memiliki pecahan berat tertentu, misalnya `3g` hanya ada di Antam atau `1000g` hanya di Galeri24).

**Query Parameters (opsional):**
- `weight`: filter gramasi tertentu (mis. `1`)

**Contoh Response `200 OK` (`?weight=3`):**
```json
{
  "success": true,
  "meta": {
    "source": "galeri24.co.id",
    "currency": "IDR",
    "count": 1
  },
  "data": [
    {
      "weightGrams": 3,
      "brands": {
        "antam": {
          "brand": "antam",
          "brandLabel": "ANTAM",
          "weightGrams": 3,
          "sellPrice": 7408000,
          "buybackPrice": 6527000,
          "spread": 881000,
          "sellPricePerGram": 2469333,
          "buybackPricePerGram": 2175667,
          "isAvailable": true,
          "sourceUpdatedDate": "2026-12-15",
          "sourceUpdatedLabel": "Diperbarui Selasa, 15 Desember 2026",
          "scrapedAt": "2026-12-15T08:00:00.000Z"
        },
        "galeri24": null,
        "ubs": null
      }
    }
  ]
}
```

---

### 2.4 `GET /api/v1/prices/history`
Mengambil riwayat harga harian yang tersimpan.

**Query Parameters:**
- `brand` (opsional): `antam` | `galeri24` | `ubs`
- `weight` (opsional): angka gramasi positif (mis. `1`)
- `from` (opsional): tanggal awal `YYYY-MM-DD`
- `to` (opsional): tanggal akhir `YYYY-MM-DD`
- `limit` (opsional, default `100`, maks `500`)

---

### 2.5 `GET /api/v1/scrape/runs`
Menampilkan daftar riwayat eksekusi scrape dan status pengiriman email.

**Query Parameters:**
- `limit` (opsional, default `20`, maks `100`)

---

### 2.6 `POST /api/v1/scrape/run`
Memicu proses scrape Playwright secara manual -> simpan ke database -> kirim email Brevo (opsional).

**Query / Body Parameter:**
- `notify` (boolean, default mengikuti `EMAIL_NOTIFICATIONS_ENABLED`)

**Perlindungan:**
- Menggunakan lock in-process sehingga request paralel saat scrape sedang berjalan mengembalikan `409 Conflict` (`SCRAPE_IN_PROGRESS`).
- Jika `ADMIN_API_KEY` dikonfigurasi di `.env`, endpoint ini memvalidasi header `x-api-key`.

---

### 2.7 `GET /api/v1/prices/benchmark`

> **Status: BELUM DIIMPLEMENTASIKAN**
>
> Endpoint ini baru berupa rancangan dan **belum tersedia** di server. Route, controller, service, schema validasi, dan tipe response terkait belum diregistrasi/diimplementasikan. Rancangan teknis lengkap tersedia di [`docs/price-benchmark-plan.md`](./price-benchmark-plan.md). Bagian ini mendefinisikan kontrak yang direncanakan agar implementasi dan client dapat diselaraskan.

Membandingkan harga emas **1 gram** saat ini (`anchor`) milik setiap brand terhadap harga historis brand yang sama pada lima periode: 1 hari, 1 minggu, 1 bulan, 2 bulan, dan 3 bulan. Perbandingan tidak pernah dilakukan lintas brand maupun lintas gramasi.

**Query Parameters (opsional):**
- `brand`: `antam` | `galeri24` | `ubs`
- `date`: tanggal acuan `YYYY-MM-DD` (harus tanggal kalender valid)

**Perilaku yang direncanakan:**
- Hanya menggunakan record dengan `weight_grams = 1`.
- Tanpa `date`, anchor mengikuti semantik `/api/v1/prices/latest`, yaitu snapshot terbaru per brand. Dengan `date`, anchor adalah snapshot terbaru per brand dengan `source_updated_date <= date`.
- Periode perbandingan tetap dan selalu hadir dalam urutan `1d`, `1w`, `1m`, `2m`, `3m` dengan offset hari `1`, `7`, `30`, `60`, `90` hari kalender dari `anchorDate`.
- Jika tidak ada record pada tanggal target, digunakan record terdekat **pada atau sebelum** tanggal target (`comparisonDate` menunjukkan tanggal aktual yang dipakai). Fallback tidak pernah memilih tanggal setelah target; jika tidak ada record sebelumnya, nilai perbandingan bernilai `null`.
- Kelima periode selalu hadir pada `comparisons`, meskipun seluruh data historis tidak tersedia.
- `sellPrice` dan `buybackPrice` dihitung secara independen. Jika record atau harga historis tidak tersedia, `comparisonPrice`, `change`, dan `percentage` bernilai `null`. Jika harga saat ini `null` tetapi harga historis tersedia, `comparisonPrice` tetap diisi sedangkan `change` dan `percentage` bernilai `null`. Selain itu, `change = current - comparisonPrice` dan `percentage = round((change / comparisonPrice) * 100, 2)` (dibulatkan ke 2 desimal). Jika `comparisonPrice` bernilai `0`, `percentage` bernilai `null` untuk menghindari pembagian nol. Nilai yang hilang tidak pernah diganti dengan `0`.
- Jika tidak ada anchor (database kosong, brand tidak tersedia, atau `date` sebelum semua data), response tetap `200 OK` dengan `data: []` dan `meta.count: 0`.
- Parameter `brand` atau `date` yang tidak valid, kosong, mustahil (mis. `2026-02-30`), atau berulang menghasilkan `400 VALIDATION_ERROR` dengan envelope error standar pada bagian 1.
- `meta.count` adalah jumlah item anchor (`data.length`), bukan jumlah periode perbandingan.
- Envelope response mengikuti standar bagian 1 (`success`, `meta.source`, `meta.currency`, `meta.count`, `data`).
- Route `GET /benchmark`, handler controller, method service, schema validasi, dan tipe response **belum diregistrasi/diimplementasikan** pada kode saat ini.

**Contoh Response `200 OK` (`?brand=antam`):**
```json
{
  "success": true,
  "meta": {
    "source": "galeri24.co.id",
    "currency": "IDR",
    "count": 1
  },
  "data": [
    {
      "brand": "antam",
      "brandLabel": "ANTAM",
      "weightGrams": 1,
      "anchorDate": "2026-12-16",
      "sellPrice": 2530000,
      "buybackPrice": 2190000,
      "comparisons": [
        {
          "period": "1d",
          "label": "1 hari",
          "days": 1,
          "targetDate": "2026-12-15",
          "comparisonDate": "2026-12-15",
          "sellPrice": {
            "comparisonPrice": 2509000,
            "change": 21000,
            "percentage": 0.84
          },
          "buybackPrice": {
            "comparisonPrice": 2175000,
            "change": 15000,
            "percentage": 0.69
          }
        },
        {
          "period": "1w",
          "label": "1 minggu",
          "days": 7,
          "targetDate": "2026-12-09",
          "comparisonDate": "2026-12-09",
          "sellPrice": {
            "comparisonPrice": 2480000,
            "change": 50000,
            "percentage": 2.02
          },
          "buybackPrice": {
            "comparisonPrice": 2140000,
            "change": 50000,
            "percentage": 2.34
          }
        },
        {
          "period": "1m",
          "label": "1 bulan",
          "days": 30,
          "targetDate": "2026-11-16",
          "comparisonDate": "2026-11-13",
          "sellPrice": {
            "comparisonPrice": 2450000,
            "change": 80000,
            "percentage": 3.27
          },
          "buybackPrice": {
            "comparisonPrice": 2110000,
            "change": 80000,
            "percentage": 3.79
          }
        },
        {
          "period": "2m",
          "label": "2 bulan",
          "days": 60,
          "targetDate": "2026-10-17",
          "comparisonDate": "2026-10-17",
          "sellPrice": {
            "comparisonPrice": 2430000,
            "change": 100000,
            "percentage": 4.12
          },
          "buybackPrice": {
            "comparisonPrice": 2090000,
            "change": 100000,
            "percentage": 4.78
          }
        },
        {
          "period": "3m",
          "label": "3 bulan",
          "days": 90,
          "targetDate": "2026-09-17",
          "comparisonDate": "2026-09-17",
          "sellPrice": {
            "comparisonPrice": 2410000,
            "change": 120000,
            "percentage": 4.98
          },
          "buybackPrice": {
            "comparisonPrice": 2070000,
            "change": 120000,
            "percentage": 5.8
          }
        }
      ]
    }
  ]
}
```
