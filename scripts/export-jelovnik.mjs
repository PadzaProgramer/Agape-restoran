#!/usr/bin/env node
// Izvozi jelovnik (podaci + fotografije) u folder spreman za uvoz na drugi sajt.
// Pokretanje: npm run export:jelovnik

import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const koren = path.resolve(import.meta.dirname, '..');
const izlaz = path.join(koren, 'export-jelovnik');
const slikeIzlaz = path.join(izlaz, 'slike');

// Podaci stoje kao TypeScript literal; citamo JSON iz njega da ne uvlacimo prevodilac.
const izvor = readFileSync(path.join(koren, 'src/data/jelovnik.ts'), 'utf8');
const nizTekst = izvor.match(/export const JELOVNIK: Jelo\[\] = (\[[\s\S]*?\]);/)?.[1];
if (!nizTekst) {
  console.error('Ne mogu da nadjem JELOVNIK u src/data/jelovnik.ts — da li se fajl promenio?');
  process.exit(1);
}
const jela = JSON.parse(nizTekst);

rmSync(izlaz, { recursive: true, force: true });
mkdirSync(slikeIzlaz, { recursive: true });

let bezSlike = 0;
const redovi = jela.map((j) => {
  let imeSlike = '';
  if (j.slika) {
    const izvorSlike = path.join(koren, 'public', j.slika.replace(/^\//, ''));
    if (existsSync(izvorSlike)) {
      imeSlike = path.basename(izvorSlike);
      copyFileSync(izvorSlike, path.join(slikeIzlaz, imeSlike));
    } else {
      bezSlike++;
    }
  } else {
    bezSlike++;
  }
  return { ...j, slika: imeSlike ? `slike/${imeSlike}` : '' };
});

writeFileSync(path.join(izlaz, 'jelovnik.json'), JSON.stringify(redovi, null, 2) + '\n');

// CSV za uvoz u tabele i jednostavne uvoznike; polja u navodnicima zbog zareza u opisima.
const navodnici = (v) => `"${String(v).replace(/"/g, '""')}"`;
const kolone = ['id', 'kategorija', 'naziv', 'opis', 'cena', 'posno', 'slika'];
const csv = [
  kolone.join(','),
  ...redovi.map((r) => kolone.map((k) => navodnici(r[k])).join(',')),
].join('\n');
writeFileSync(path.join(izlaz, 'jelovnik.csv'), '﻿' + csv + '\n'); // BOM: Excel inace lomi nasa slova

const kategorije = [...new Set(redovi.map((r) => r.kategorija))];
writeFileSync(
  path.join(izlaz, 'PROCITAJ.txt'),
  [
    'JELOVNIK RESTORANA AGAPE — izvoz za prenos na drugi sajt',
    `Napravljeno: ${new Date().toLocaleString('sr-RS')}`,
    '',
    `Jela: ${jela.length}`,
    `Kategorije (${kategorije.length}): ${kategorije.join(', ')}`,
    `Fotografije: ${jela.length - bezSlike}${bezSlike ? ` (bez fotografije: ${bezSlike})` : ''}`,
    '',
    'SADRZAJ',
    '  jelovnik.json  — svi podaci, polje slika pokazuje na fajl u folderu slike/',
    '  jelovnik.csv   — isti podaci za tabele (UTF-8 sa BOM, Excel ih otvara ispravno)',
    '  slike/         — fotografije jela, ime fajla odgovara polju slika',
    '',
    'POLJA',
    '  id          jedinstvena oznaka jela (kategorija--naziv)',
    '  kategorija  naziv kategorije iz jelovnika',
    '  naziv       naziv jela',
    '  opis        sastojci ili gramaza; moze biti prazno',
    '  cena        broj, u dinarima, bez oznake valute',
    '  posno       true ili false',
    '  slika       putanja unutar ovog foldera; prazno ako jelo nema fotografiju',
    '',
    'NAPOMENA O FOTOGRAFIJAMA',
    '  Fotografije su 520x520 piksela, ali su nastale uvecanjem iseceka od 418x418,',
    '  koliko je izvorni kolaz stvarno imao. Vise detalja od toga ne postoji.',
    '  Za stampu ili veci prikaz treba nabaviti originalne fotografije od restorana.',
    '',
    'Cene su u dinarima i vazile su na dan izvoza — proveriti pre objave.',
  ].join('\n') + '\n',
);

// Spakuj ako sistem ima cime; folder je upotrebljiv i bez toga.
let paket = '';
for (const [alat, args] of [
  ['zip', ['-r', '-q', 'export-jelovnik.zip', 'export-jelovnik']],
  ['tar', ['-a', '-c', '-f', 'export-jelovnik.zip', 'export-jelovnik']],
]) {
  try {
    execFileSync(alat, args, { cwd: koren, stdio: 'ignore' });
    paket = path.join(koren, 'export-jelovnik.zip');
    break;
  } catch {
    // nema tog alata — probaj sledeci
  }
}

const brojSlika = readdirSync(slikeIzlaz).length;
console.log(`Izvezeno: ${jela.length} jela, ${brojSlika} fotografija, ${kategorije.length} kategorija`);
console.log(`Folder: ${izlaz}`);
console.log(paket ? `Arhiva: ${paket}` : 'Arhiva nije napravljena (nema zip ni tar) — spakujte folder rucno.');
