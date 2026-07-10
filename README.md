# Musto Bistro Bodrum — Web Sitesi

Bodrum Marina karşısındaki Musto Bistro için yüksek performanslı, duyusal ve
lüks bir tek sayfa (single-page) deneyimi. Next.js 15 (App Router), TypeScript,
Tailwind CSS, GSAP + ScrollTrigger, Framer Motion, Lenis smooth scroll ve Sass
ile kuruldu.

## Hızlı Başlangıç

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production derleme
npm start        # production sunucu
```

## Bölümler

| Bölüm | Dosya | Öne çıkan mühendislik |
|-------|-------|-----------------------|
| Preloader | `src/components/Preloader.tsx` | 1200–2000ms kasıtlı açılış, citrus sayaç |
| Elastik menü | `src/components/Navbar.tsx` | Awwwards eğrisel SVG (bezier Q) + PerspectiveText |
| Hero | `src/components/Hero.tsx` | GSAP ScrollTrigger dairesel `clip-path` → full-bleed, ters parallaks |
| Hikâye | `src/components/Story.tsx` | Ritmik kademeli reveal, parallaks meze görseli |
| Meze karuseli | `src/components/MezeCarousel.tsx` | GSAP pinli yatay kaydırma, yay-fiziği tilt, içerik SVG'leri |
| Rezervasyon | `src/components/ReservationWizard.tsx` | 3 adımlı sürtünmesiz sihirbaz + interaktif kat planı |
| Footer | `src/components/Footer.tsx` | İletişim, harita, çalışma saatleri |

Tasarım tokenları `tailwind.config.ts` içinde; global stiller ve erişilebilirlik
(`prefers-reduced-motion`) kuralları `src/app/globals.scss` içinde. Tüm içerik
metinleri `src/lib/site.ts` dosyasında toplanır.

## Erişilebilirlik

İşletim sisteminde **"azaltılmış hareket"** açıksa; smooth scroll, pin/scrub
animasyonları, tilt ve büyük geçişler devre dışı kalır ve yerlerini yumuşak
fade geçişleri alır (`SmoothScrollProvider`, her animasyonlu bileşen ve
`globals.scss` medya sorgusu).

## Logo

Logo, **sıfırdan inline SVG bileşeni** olarak yeniden inşa edildi:
`src/components/Logo.tsx` (`<MustoLogo />`). Mutfak gereçleri sırası + "musto"
kelime markası + "restaurant & bistro" alt başlığından oluşur. Tüm çizgiler
`currentColor` kullandığı için renk, Tailwind sınıflarıyla kontrol edilir
(ör. `text-citrus hover:text-white`). Harici görsel yüklenmez → sıfır HTTP isteği.

> Kendi raster logonuzu kullanmak isterseniz `public/` içine koyup `Logo.tsx`
> yerine `next/image` ile çağırabilirsiniz; ancak SVG sürümü ölçeklenebilir ve
> temaya duyarlı olduğu için önerilir.

## Görseller (media)

Ham marka fotoğrafları `media/` klasörüne konur. Bunlar 7–9 MB PNG olduğundan
web için ağırdır; optimize edilmiş sürümler `public/media/` altında `.jpg`
olarak servis edilir.

Yeni/ham görselleri (verilen adlarla: `IMG_HERO_ATMOS`, `IMG_DISH_OCTOPUS`,
`IMG_MEZE_BAR`, `IMG_DISH_CALAMARI`, `IMG_COCKTAIL_BAR`) `public/media/` içine
`.png` olarak koyduktan sonra:

```bash
node scripts/optimize-media.mjs
```

Script her görseli uygun boyuta küçültür, kaliteli JPEG'e çevirir ve ağır PNG'yi
siler. Next.js `<Image>` bu kaynakları çalışma anında AVIF/WebP olarak da servis
eder. (Mevcut 5 görsel zaten ~8 MB → ~0.3 MB seviyesine optimize edilmiştir.)

## Renk & Tipografi

- **Aegean Midnight** `#040D21` · **Bodrum Sand** `#F7F5F0` · **Citrus Gold** `#D4AF37`
- Başlıklar: Playfair Display (serif) · Metin: Inter (sans)
- Akışkan tipografi: `clamp(2.25rem, 1.5rem + 3.75vw, 6rem)` (`text-fluid-display`)
