# Hasan Amin — Profil Pribadi

Profil pribadi Hasan Amin, S.T., M.Sc. — Fullstack Developer, Dosen, dan
Network Specialist. Dibangun dengan **Nuxt 3 + Tailwind CSS**, tema gelap
slate dengan aksen cyan & amber, dan di-render sebagai situs statis (SSG)
untuk GitHub Pages.

Live: https://hasan000amin.github.io/hasan-profile/

## Rute

| Rute | Halaman |
| --- | --- |
| `/` | Beranda — hero terminal, statistik, keahlian, karya unggulan |
| `/profil` | Biografi, pendidikan, pengalaman (quest log), sertifikasi, keahlian |
| `/karya` | Aplikasi SIM, publikasi, penelitian, PKM |
| `/pengajaran` | Mata kuliah & pelatihan |
| `/kontak` | Email, lokasi, tautan sosial |

Blog hanya tautan eksternal ke https://blog.hasanamin.my.id/.

## Develop

```bash
npm install --legacy-peer-deps
npm run dev        # http://localhost:3000
```

## Build (static)

```bash
npm run generate   # output di .output/public
npx nuxi preview   # serve hasil build secara lokal
```

## Deploy ke GitHub Pages

Situs ini di-host sebagai project site di `https://hasan000amin.github.io/hasan-profile/`
(dengan `app.baseURL: '/hasan-profile/'` di `nuxt.config.ts`).

1. Push source ke branch `main` repo `hasan-profile`.
2. Deploy isi `.output/public` ke branch `gh-pages`.
3. Atur Pages source ke branch `gh-pages` di repo settings.

File `public/.nojekyll` wajib ada: GitHub Pages menjalankan Jekyll yang
mengabaikan path berawalan underscore (`/_nuxt/...`) tanpa file ini, sehingga
JavaScript tidak termuat dan situs tidak menjadi SPA.

## Catatan

- Foto profil: `public/profile.jpg` (juga diimpor dari `assets/profile.jpg`
  untuk hero agar path aset mengikuti baseURL).
- Semua data profil (bio, pendidikan, pengalaman, karya, publikasi, dll.)
  terpusat di `utils/profile.js` dan disalin dari https://hasanamin.my.id/.
- Semua navigasi internal memakai `<NuxtLink>` (SPA, tanpa reload penuh).
