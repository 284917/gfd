/**
 * Сайт — это один готовый файл index.html в корне репозитория.
 * Next.js здесь нужен только как сервер: при сборке и запуске файл
 * копируется в public/, а запрос "/" отдает его без изменений.
 */
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'index.html');
const dest = path.join(__dirname, 'public', 'index.html');
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.copyFileSync(src, dest);

/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/index.html' }],
    };
  },
};
