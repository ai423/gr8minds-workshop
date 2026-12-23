#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'claude-real-estate', 'index.html');
const html = fs.readFileSync(file, 'utf8');

const required = [
  'dir="rtl"',
  'noindex, nofollow',
  'הצעת מחיר · חברת יזמות נדל״ן',
  '23.12.2026',
  '22.01.2027',
  '15,500 ₪',
  '620 ₪ למשתתף',
  '21,000 ₪',
  'הדפסה / שמירה כ-PDF',
  '054-7234324',
  'lee@gr8minds.co.il',
  '@media print',
];

const forbidden = [
  'סדנה',
  '37,800',
  'ליווי מורחב',
  '[שם החברה]',
  '[שם איש/אשת הקשר]',
  'עמלת הפניה',
  'עמלת תיווך',
];

const missing = required.filter((item) => !html.includes(item));
const presentForbidden = forbidden.filter((item) => html.includes(item));

if (missing.length || presentForbidden.length) {
  if (missing.length) console.error('Missing required proposal content:', missing.join(', '));
  if (presentForbidden.length) console.error('Forbidden proposal content:', presentForbidden.join(', '));
  process.exit(1);
}

console.log('claude-real-estate proposal page checks passed');
