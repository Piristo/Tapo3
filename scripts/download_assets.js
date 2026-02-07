import fs from 'fs';
import path from 'path';
import fetch from 'node-fetch';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = "https://upload.wikimedia.org/wikipedia/commons/";

const OUTPUT_DIR = path.join(__dirname, '../public/cards');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const majorArcanaMap = {
  'ar00': '9/90/RWS_Tarot_00_Fool.jpg',
  'ar01': 'd/de/RWS_Tarot_01_Magician.jpg',
  'ar02': '8/88/RWS_Tarot_02_High_Priestess.jpg',
  'ar03': 'd/d2/RWS_Tarot_03_Empress.jpg',
  'ar04': 'c/c3/RWS_Tarot_04_Emperor.jpg',
  'ar05': '8/8d/RWS_Tarot_05_Hierophant.jpg',
  'ar06': '3/3a/The_Lovers_-_Rider-Waite_Tarot_Card.jpg',
  'ar07': '9/9b/RWS_Tarot_07_Chariot.jpg',
  'ar08': 'f/f5/RWS_Tarot_08_Strength.jpg',
  'ar09': '4/4d/RWS_Tarot_09_Hermit.jpg',
  'ar10': '3/3c/RWS_Tarot_10_Wheel_of_Fortune.jpg',
  'ar11': 'e/e0/RWS_Tarot_11_Justice.jpg',
  'ar12': '2/2b/RWS_Tarot_12_Hanged_Man.jpg',
  'ar13': 'd/d7/RWS_Tarot_13_Death.jpg',
  'ar14': 'f/f8/RWS_Tarot_14_Temperance.jpg',
  'ar15': '5/55/RWS_Tarot_15_Devil.jpg',
  'ar16': '5/53/RWS_Tarot_16_Tower.jpg',
  'ar17': 'd/db/RWS_Tarot_17_Star.jpg',
  'ar18': '7/7f/RWS_Tarot_18_Moon.jpg',
  'ar19': '1/17/RWS_Tarot_19_Sun.jpg',
  'ar20': 'd/dd/RWS_Tarot_20_Judgement.jpg',
  'ar21': 'f/ff/RWS_Tarot_21_World.jpg'
};

async function downloadImage(name) {
  const url = `${BASE_URL}${majorArcanaMap[name]}`;
  const dest = path.join(OUTPUT_DIR, `${name}.jpg`);
  
  try {
    const res = await fetch(url, {
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
    });
    if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.statusText}`);
    const buffer = await res.buffer();
    fs.writeFileSync(dest, buffer);
    console.log(`Downloaded ${name}.jpg`);
  } catch (err) {
    console.error(`Error downloading ${name}:`, err.message);
  }
}

async function main() {
  console.log('Starting download...');
  for (const name of Object.keys(majorArcanaMap)) {
    await downloadImage(name);
  }
  console.log('Done!');
}

main();
