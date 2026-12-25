// Oman sivuston korttitekstit piirto-ohjelman kopioon (vain tässä ajossa)
import fs from 'node:fs'; const p = process.argv[2] + '/scripts/', o = JSON.parse(fs.readFileSync(new URL('./oma.json', import.meta.url), 'utf8')), D = 'laplandstays-new';
const r = JSON.parse(fs.readFileSync(p + 'sivustot.json', 'utf8')); Object.assign(r.find((x) => x.dir === D), o.sivusto); fs.writeFileSync(p + 'sivustot.json', JSON.stringify(r, null, 1));
const e = JSON.parse(fs.readFileSync(p + 'og/tekstit/etusivut.json', 'utf8')); e[D] = o.etusivut; fs.writeFileSync(p + 'og/tekstit/etusivut.json', JSON.stringify(e, null, 1));
const c = fs.readFileSync(p + 'og/card.mjs', 'utf8'), a = 'esc(site.tagline)}</div></div>'; if (c.split(a).length !== 2) throw new Error('korttipohja on muuttunut'); fs.writeFileSync(p + 'og/card.mjs', c.split(a).join("esc(site.tagline).replace(' / ', '<br>')}</div></div>")); console.log('omat tekstit');
