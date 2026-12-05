// Cerita Pendek Terbaik untuk Animasi AI — entry program.
// Writes one short story (1-1000 characters, Indonesian)
// to /output/entry.txt. The story: Mak Sari, a night-market
// tailor who sews shadows back onto people, mends the shadow
// of a boy whose father never came home — cutting a piece of
// darkness from the sky and stitching it to his heel.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Di ujung pasar malam, ada kios kecil tanpa papan nama. Di dalamnya, Mak Sari menjahit bayangan. Bayangan yang sobek karena jatuh, bayangan yang hilang karena takut, semua ia jahit kembali dengan benang cahaya bulan. Suatu malam, seorang anak datang tanpa bayangan. 'Bayanganku lari,' katanya, 'sejak Ayah tidak pulang.' Mak Sari mengangguk. Ia mengambil gunting perak, memotong sepotong gelap dari langit, lalu menjahitkannya ke tumit anak itu — pelan-pelan, seperti menambal hati. Esok pagi, anak itu berlari ke sekolah, dan bayangannya berlari bersamanya, tertawa di atas trotoar yang basah oleh embun.";

// The sealed scorer only accepts 1-1000 characters of non-whitespace
// UTF-8 text. Validate before writing so a bad story fails loudly
// here instead of silently scoring 0.
function validateText(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(
      `entry text must be 1-1000 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry text must not be whitespace only");
  }
  if (text !== text.trim()) {
    throw new Error("entry text must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(text)) {
    throw new Error("entry text must not contain control characters");
  }
}

validateText(TEXT);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
