# Veyrath — Resmî Oyun Sitesi

Bu depo Veyrath'ın resmî tanıtım, indirme ve güncelleme merkezini içerir.

## Yayın

Cloudflare Pages, kökteki `wrangler.toml` dosyasını kullanır ve doğrudan `site/` klasörünü yayınlar. Eski tarayıcı oyunu denemesi ve `dist/` çıktısı resmî sitenin parçası değildir.

## Otomatik sürüm ve indirme merkezi

Site, herkese açık GitHub Releases API'sini oyun deposundan okur:

`https://github.com/basileus011-star/Veyrath/releases`

Yeni bir **kararlı (draft olmayan, prerelease olmayan)** GitHub Release yayımlandığında:
- En yeni sürüm indirme merkezinde güncel sürüm olarak görünür.
- Release açıklaması güncelleme notu ve duyuru olarak gösterilir.
- `.apk` dosyaları Android indirmesi olarak listelenir.
- `.exe`, `.msi` veya `.zip` dosyaları Windows indirmesi olarak listelenir.
- Önceki sürümler arşivde kalır ve kendi GitHub indirme bağlantılarını korur.

Henüz yayımlanmamış sürüm veya dosya için sahte indirme bağlantısı eklemeyin. İlk gerçek sürüm çıkana kadar indirme düğmeleri yayın beklediğini gösterir.

`site/data/releases.json` yalnızca GitHub API erişilemediğinde kullanılacak yedek veri kaynağıdır.

## Ücretsiz altyapı

- Cloudflare Pages: statik web sitesi.
- GitHub Releases: oyun dosyaları ve sürüm arşivi.
- GitHub Actions: gerektiğinde otomatik yayınlama iş akışları.
- Supabase: oyun tarafındaki hesap/veri altyapısı; bu web sitesi henüz Supabase'e bağlanmaz.
