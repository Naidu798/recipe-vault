import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import Recipe from '../src/models/Recipe.js';

const MONGODB_URI = process.env.MONGODB_URI;

function parseCalories(nutrients) {
    try {
        if (!nutrients || typeof nutrients.calories !== 'string') return null;
        const m = nutrients.calories.match(/(\d+)/);
        return m ? Number(m[1]) : null;
    } catch {
        return null;
    }
}

function cleanNum(x) {
    try {
        if (x === null || x === undefined) return null;
        if (typeof x === 'number') {
            if (Number.isNaN(x)) return null;
            return x;
        }
        const s = String(x).trim();
        if (!s || s.toLowerCase() === 'nan') return null;
        if (/^-?\d+$/.test(s)) return parseInt(s, 10);
        if (/^-?\d*\.\d+$/.test(s)) return parseFloat(s);
        return null;
    } catch {
        return null;
    }
}

async function run() {
    const fp = path.resolve(process.cwd(), '../US_recipes.json');

    // Read the file and fix NaN before parsing
    let content = fs.readFileSync(fp, 'utf-8');
    content = content.replace(/\bNaN\b/g, 'null'); // Replace NaN with null
    const raw = JSON.parse(content);
    const arr = Array.isArray(raw) ? raw : Object.values(raw);

    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    await Recipe.deleteMany({});

    const docs = arr.map(r => ({
        cuisine: r.cuisine ?? null,
        title: r.title ?? null,
        rating: cleanNum(r.rating),
        prep_time: cleanNum(r.prep_time),
        cook_time: cleanNum(r.cook_time),
        total_time: cleanNum(r.total_time),
        description: r.description ?? null,
        nutrients: r.nutrients ?? null,
        serves: r.serves ?? null,
        calories_numeric: parseCalories(r.nutrients),
    }));

    const CHUNK = 2000;
    for (let i = 0; i < docs.length; i += CHUNK) {
        const chunk = docs.slice(i, i + CHUNK);
        await Recipe.insertMany(chunk, { ordered: false });
        console.log(`Inserted ${Math.min(i + CHUNK, docs.length)}/${docs.length}`);
    }

    await mongoose.disconnect();
    console.log('Seeding complete.');
}

run().catch(e => {
    console.error(e);
    process.exit(1);
});
