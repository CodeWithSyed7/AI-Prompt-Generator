const assert=require('assert');
const {buildPrompt}=require('./script.js');
const p=buildPrompt('website','bakery landing page','local families','friendly','online ordering');
assert(p.includes('bakery landing page'));
assert(p.includes('Audience: local families.'));
assert(p.includes('Tone: friendly.'));
assert(p.includes('Extra details: online ordering'));
console.log('buildPrompt smoke test PASS', p.length);
