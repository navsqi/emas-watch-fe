# EmasWatch – Landing Page

Gunakan agent `fe-dev` untuk membuat landing page dengan nama brand **EmasWatch**.

Landing page digunakan untuk menampilkan harga emas hari ini, membandingkan harga emas dari beberapa provider dan membandingkan / benchmark berdasarkan periode.

## 1. Latest Gold Prices

Menampilkan harga emas terbaru dari beberapa provider.

Contoh API response:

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

## 2. Provider Price Comparison

Menampilkan perbandingan harga emas antar-provider.

Contoh API response:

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
      "weightGrams": 1,
      "brands": {
        "antam": {
          "brand": "antam",
          "brandLabel": "ANTAM",
          "weightGrams": 1,
          "sellPrice": 2511000,
          "buybackPrice": 2191000,
          "spread": 320000,
          "sellPricePerGram": 2511000,
          "buybackPricePerGram": 2191000,
          "isAvailable": true,
          "sourceUpdatedDate": "2026-12-18",
          "sourceUpdatedLabel": "Diperbarui Jumat, 18 Desember 2026",
          "scrapedAt": "2026-12-18T07:07:27.863Z"
        },
        "galeri24": {
          "brand": "galeri24",
          "brandLabel": "GALERI 24",
          "weightGrams": 1,
          "sellPrice": 2353000,
          "buybackPrice": 2215000,
          "spread": 138000,
          "sellPricePerGram": 2353000,
          "buybackPricePerGram": 2215000,
          "isAvailable": true,
          "sourceUpdatedDate": "2026-12-18",
          "sourceUpdatedLabel": "Diperbarui Jumat, 18 Desember 2026",
          "scrapedAt": "2026-12-18T07:07:27.863Z"
        },
        "ubs": {
          "brand": "ubs",
          "brandLabel": "UBS",
          "weightGrams": 1,
          "sellPrice": 2375000,
          "buybackPrice": 2191000,
          "spread": 184000,
          "sellPricePerGram": 2375000,
          "buybackPricePerGram": 2191000,
          "isAvailable": true,
          "sourceUpdatedDate": "2026-12-18",
          "sourceUpdatedLabel": "Diperbarui Jumat, 18 Desember 2026",
          "scrapedAt": "2026-12-18T07:07:27.863Z"
        }
      }
    }
  ]
}
```

## 3. Historical Price Benchmark

Menampilkan perbandingan perubahan harga emas berdasarkan periode tertentu.

Contoh API response:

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

**Requirements:**
- Bisa memilih periode: `1d`, `1w`, `1m`, dan seterusnya.
- Bisa memilih provider.
- Menampilkan grafik (chart) perubahan harga.
- Menampilkan tabel dengan field:

| Periode | Tanggal Acuan | Harga 1 Gram | Perubahan vs [Tanggal Hari Ini] |
|---|---|---|---|

## 4. Gold Calculator

Membuat kalkulator estimasi emas.


---

## Rules

- Mock API terlebih dahulu, nanti akan saya kirimkan API Docs untuk integrasi
- Jangan ngide buat suatu fitur yang tidak saya perintahkan