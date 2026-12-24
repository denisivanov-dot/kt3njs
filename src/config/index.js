require('dotenv').config();
const fs = require('node:fs');
const path = require('node:path');
const { PrismaClient } = require('@prisma/client');

// Перед первой миграцией создаём файл SQLite, не меняя существующую базу.
if (require.main === module) {
  const file = process.env.DATABASE_URL.replace(/^file:/, '');
  const dbPath = path.resolve(__dirname, '../../prisma', file);
  fs.closeSync(fs.openSync(dbPath, 'a'));
}

module.exports = {
  port: Number(process.env.PORT || 3003),
  prisma: new PrismaClient()
};
