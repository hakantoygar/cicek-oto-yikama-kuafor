# Çiçek Oto Yıkama Kuaför

## Yerel çalıştırma

```powershell
npm ci
npm run dev
```

Siteyi tarayıcıda `http://localhost:3000` adresinden açın. Üretim derlemesi için `npm run build`, derlenen siteyi çalıştırmak için `npm start` komutunu kullanın.

## Bağlantılar ve görseller

- Instagram ve Facebook bağlantılarını `lib/site.ts` dosyasındaki `links` alanına ekleyin. Boş sosyal medya bağlantıları sitede görünmez. Google İşletme Profili bağlantısı aynı bölümdeki `googleMapsUrl` alanından yönetilir.
- Başlangıçta temsili görseller kullanılır. Gerçek fotoğrafları `public/images` klasörüne koyun ve `lib/site.ts` içindeki `images` alanını güncelleyin. Galeriye bir fotoğraf eklemek için `gallery` listesine dosya yolu (`src`), erişilebilir açıklama (`alt`) ve başlık (`title`) içeren bir satır ekleyin.
- Gerçek fotoğraflara geçince aynı dosyada `galleryDescription` alanını ve hakkımızda görselinin alternatif metnini güncelleyin.
