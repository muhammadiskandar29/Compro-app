// content.js

// Memeriksa jika dokumen sudah sepenuhnya dimuat
document.addEventListener("DOMContentLoaded", function () {
  // Menerima pesan dari skrip utama
  chrome.runtime.onMessage.addListener(function (
    request,
    sender,
    sendResponse
  ) {
    if (request.action === "translatePage") {
      // Implementasikan logika terjemahan di sini
      translatePage();
    }
  });

  // Fungsi untuk menerjemahkan halaman
  function translatePage() {
    // Contoh: Menerjemahkan semua elemen dengan atribut 'data-translate'
    const elementsToTranslate = document.querySelectorAll("[data-translate]");
    elementsToTranslate.forEach((element) => {
      const originalText = element.innerText;
      const translatedText = translateText(originalText, "en"); // Ganti 'en' dengan kode bahasa yang diinginkan
      element.innerText = translatedText;
    });
  }

  // Fungsi untuk melakukan terjemahan teks menggunakan Google Translate API
  async function translateText(text, targetLanguage) {
    const response = await fetch(
      `https://translation.googleapis.com/language/translate/v2?key=YOUR_GOOGLE_TRANSLATE_API_KEY`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          q: text,
          target: targetLanguage,
        }),
      }
    );

    const data = await response.json();
    return data.data.translations[0].translatedText;
  }
});
