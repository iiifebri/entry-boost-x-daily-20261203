// Boost-X 3 Desember 2026 — entry dari akun @creackai (Node 22, standard library only).
//
// Program ini hanya menyalin POSTS.json dari root repo ke /output/POSTS.json lalu
// exit 0. Yang dinilai bukan programnya, melainkan keempat postingannya: 4 quote
// dari @creackai di X, diposting 4 Des 2026, masing-masing mengutip satu postingan
// @makefunai yang berbeda (Daymaker, Wave AI, Claw Mart, FULL SEND), masing-masing
// membawa @makefunai + make.fun + play code dengan kata-kata sendiri. House membaca
// POSTS.json dari repo ini, lalu memeriksa quote, repost, dan like langsung di X.
//
// POSTS.json di repo ini SUDAH berisi keempat URL quote final, bukan placeholder
// lagi. Urutan 1-4 di file sama dengan urutan D1-D4 di draf (Daymaker, Wave AI,
// Claw Mart, FULL SEND) — jangan diacak.
//
// Di luar container grader, MAKEFUN_BOT_DIR dan MAKEFUN_OUTPUT_DIR menggantikan
// /bot dan /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

// Kontrak POSTS.json untuk entry ini: tepat 4 URL quote dari @creackai, urutan
// D1-D4, masing-masing https://x.com/creackai/status/<id>. Gagal cepat di sini
// kalau file masih berisi placeholder atau ada URL yang bukan dari akun ini,
// supaya entry yang rusak tidak pernah sampai ke output (dan ke penjurian).
const posted = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')) as {
  posts: unknown;
};
if (
  !Array.isArray(posted.posts) ||
  posted.posts.length !== 4 ||
  posted.posts.some(
    (p: unknown) => typeof p !== 'string' || !p.startsWith('https://x.com/creackai/status/'),
  )
) {
  console.error('POSTS.json tidak valid: harus berisi tepat 4 URL https://x.com/creackai/status/<id>');
  process.exit(1);
}
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
