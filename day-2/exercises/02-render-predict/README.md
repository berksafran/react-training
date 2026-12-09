# 02 · Hangi bileşen yeniden render olur?

Bu alıştırmanın testi yok. Önce tahmin, sonra uygulamanın kendi render göstergesi ya da React DevTools ile kontrol.

## Hazırlık

- Örnek uygulama: `npm run day2:app`

Render olan bileşenleri görmenin iki yolu var, ikisi aynı bilgiyi verir. Biri yeterli.

**1. Uygulamanın kendi göstergesi (eklenti gerektirmez).** Sağ alttaki **Render’ları göster** kutusu işaretlenir. Render olan her bileşenin çevresi kısa bir süre sarı yanıp söner, üzerindeki etiket bileşenin adını ve kaç kez render olduğunu gösterir (`MemberCard 3×`). Sayaç, sayfa yenilenene kadar birikir. `DensityProvider` ekranda bir eleman çizmediği için bu görünümde yer almaz.

**2. React DevTools.** **⚛ Components** sekmesindeki dişli simgesinin altında **Highlight updates when components render** açılır. Bileşen ağacının tamamı, `DensityProvider` dahil, burada görünür.

## Bileşen ağacı

```
DensityProvider        ← kompakt görünüm state’i burada (Context)
└── App                ← arama metni ve adres state’i burada
    ├── Header
    ├── SearchBox
    ├── DensityToggle  ← Context’i okur
    ├── MemberList
    │   └── MemberCard × 20   ← her biri kendi favori state’ini tutar, Context’i okur
    ├── MemberPage     ← yalnızca bir üyenin sayfasındayken
    └── Footer
```

Kodu `day-2/app/src` klasöründe okuyabilirsiniz.

## Senaryolar

Her senaryoda önce tahmin tabloya yazılıyor, sonra uygulamada denenip görülen yazılıyor.

| #   | Ne yapılıyor                               | Tahminim: hangi bileşenler render olur? | DevTools’ta gördüğüm |
| --- | ------------------------------------------ | --------------------------------------- | -------------------- |
| 1   | Arama kutusuna bir harf yazmak             |                                         |                      |
| 2   | Bir kartın yıldızına tıklamak              |                                         |                      |
| 3   | **Kompakt görünüm** butonuna basmak        |                                         |                      |
| 4   | Bir üyenin adına tıklayıp sayfasına gitmek |                                         |                      |

## Üzerine düşünmek için

- 1. senaryoda verisi hiç değişmeyen bileşenler de render oldu mu? Neden?
- 3. senaryoda `MemberList` render olmadan içindeki kartlar nasıl render olabildi?
- Bu render’lardan hangisi bir sorun? Ekranda bir yavaşlık hissettiniz mi?
