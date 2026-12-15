# Galeriye fotoğraf ekleme

1. **İzin kontrolü.** Fotoğraftaki her öğrencinin velisinin kayıt formundaki fotoğraf
   paylaşım iznini vermiş olduğundan emin ol. İzni olmayan öğrenci varsa yüzünü kapat ya da
   fotoğrafı kullanma. İlkokul/ortaokul ziyaretlerinde çocukların yüzleri her zaman kapatılır.
2. **Dosya adı.** Kişi adı yazma. `YYYY-MM-etkinlik-NN.jpg` biçimini kullan
   (ör. `2026-03-bobrek-vakfi-01.jpg`). EXIF'teki konum bilgisini temizle.
3. **Boyut.** Uzun kenar 2000 px'i geçmesin, JPEG kalite ~80. Astro yayına alırken ayrıca
   küçültüyor ama depo şişmesin.
4. **Dosyayı koy.** `public/img/gallery/` klasörüne.
5. **Kaydı ekle.** `src/data/gallery-data.json` içindeki `galleryItems` dizisine (en yeni en
   üstte görünsün istiyorsan başa) şu biçimde bir satır ekle:

   ```json
   {
     "filename": "2026-03-bobrek-vakfi-01.jpg",
     "title": {
       "tr": "Türk Böbrek Vakfı Ziyareti",
       "en": "Visit to the Turkish Kidney Foundation"
     },
     "subtitle": {
       "tr": "Kapaklı Diyaliz Merkezi, Mart 2026",
       "en": "Kapaklı Dialysis Centre, March 2026"
     },
     "category": "outreach"
   }
   ```

   Kategoriler: `robots`, `competitions`, `team`, `outreach`. Başlık ve alt başlıkta da
   öğrenci adı geçmez.

6. `npx astro build` ile dene. "Image not found" uyarısı dosya adının JSON ile tutmadığını
   gösterir.
