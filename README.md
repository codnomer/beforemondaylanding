# Before Monday — Landing Page

Statik landing page. Build gerektirmez — klasörü herhangi bir statik hosting'e
(Netlify, Vercel, GitHub Pages, Cloudflare Pages) atman yeterli.

- **Dil:** Varsayılan İngilizce; sağ üstteki **TR/EN** düğmesi veya `?lang=tr`
  parametresiyle Türkçe. Tarayıcı dili Türkçe olan ziyaretçilere otomatik Türkçe açılır.
- **Tema:** Varsayılan koyu; sağ üstteki güneş/ay düğmesiyle açık tema
  (uygulamanın `AppTheme.light` paletiyle birebir). Tercihler `localStorage`'da saklanır.

## Dosyalar

| Dosya | Açıklama |
|---|---|
| `index.html` | Sayfa (İngilizce statik metin + JSON-LD yapılandırılmış veri) |
| `styles.css` | Tema — koyu/açık paletler `lib/src/theme/app_theme.dart` ile aynı |
| `script.js` | Sayaç, senaryolar, tema & dil değiştirici, çeviriler, e-posta formu |
| `robots.txt` | Arama motorları + AI botları (GPTBot, ClaudeBot, Perplexity) |
| `sitemap.xml` | Site haritası (hreflang dahil) |
| `llms.txt` | AI asistanları / agentic search için ürün özeti |
| `assets/` | Ekran görüntüleri + og.png buraya |

## Alan adını güncelleme (önemli)

SEO dosyaları şimdilik `https://beforemonday.app/` varsayıyor. Gerçek alan adını
aldığında şu dosyalarda toplu değiştir: `index.html` (canonical, og:url, JSON-LD),
`robots.txt`, `sitemap.xml`, `llms.txt`.

## Ekran görüntülerini ekleme

Uygulamadan aldığın 3 ekran görüntüsünü şu adlarla `assets/` klasörüne koy:

```
assets/screenshot-1.png   → sol telefon  (öneri: Güvenlik Günleri ekranı)
assets/screenshot-2.png   → orta telefon (öneri: senaryo simülasyonu)
assets/screenshot-3.png   → sağ telefon  (öneri: hedef ekranı)
```

Dikey (9:19'a yakın) görüntüler en iyi sonucu verir. Görüntü yoksa telefon
çerçevesinde otomatik placeholder görünür — site bozulmaz.

Sosyal medya kartı için 1200×630 boyutunda bir `assets/og.png` eklemen önerilir
(paylaşımlarda görünen görsel).

## E-posta toplama

Form şu an **demo modunda**: adresler ziyaretçinin tarayıcısındaki
`localStorage`'a yazılır (sana ulaşmaz). Gerçek toplama için:

1. [formspree.io](https://formspree.io) üzerinden ücretsiz form oluştur
   (ayda 50 gönderim ücretsiz).
2. Endpoint'i `script.js` başındaki değişkene yaz:

```js
var FORM_ENDPOINT = 'https://formspree.io/f/SENIN_FORM_ID';
```

Form, aboneyle birlikte seçili dili de gönderir (`lang` alanı).

Alternatifler: Netlify Forms, Buttondown, MailerLite.

## Özelleştirme

- `script.js` → `BASE_DAYS`: açılıştaki gün sayısı (şu an 100 — uygulamadaki
  örnek profille aynı: 200.000₺ birikim / 2.000₺ günlük zorunlu gider)
- Senaryo etkileri: `index.html` içindeki `data-delta` öznitelikleri
- Tüm metinler: `script.js` içindeki `I18N.en` / `I18N.tr` sözlükleri

## Yerelde önizleme

```
cd landing
python -m http.server 8080
```
