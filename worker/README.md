# Вход в админку по логину и паролю (Cloudflare Worker)

Worker хранит ключ GitHub у себя в секрете. Админка отправляет логин и пароль, получает сессию на 30 дней и ходит в GitHub только через Worker и только к репозиторию сайта. Публикации в истории GitHub подписываются строкой «Админка: логин».

Бесплатный тариф Cloudflare Workers (100 000 запросов в день) — с большим запасом.

## Первый запуск (один раз)

Все команды выполняются в папке `worker`.

1. Аккаунт Cloudflare (лучше заказчика, разработчик приглашён в Members как Administrator).
2. Установить зависимости и войти в Cloudflare (откроется браузер):
   ```
   npm install
   npx wrangler login
   ```
3. Опубликовать Worker:
   ```
   npx wrangler deploy
   ```
   В ответе будет адрес вида `https://shmitt-admin.<имя>.workers.dev`.
4. Секреты. Каждая команда спросит значение, вставить его в терминал:
   - ключ GitHub: fine-grained token, Repository access → только `shmitt-site`, Permissions → Contents: Read and write, срок — 1 год:
     ```
     npx wrangler secret put GITHUB_TOKEN
     ```
   - случайная строка для подписи сессий:
     ```
     node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
     npx wrangler secret put SESSION_SECRET
     ```
5. Пользователь админки (спросит логин и пароль, пароль от 10 символов):
   ```
   node add-user.mjs
   ```
6. В `admin/admin.js` вписать адрес Worker в `const API=…`, закоммитить и запушить сайт.
7. Если сайт переедет на свой домен — добавить его в `ORIGINS` в `wrangler.toml` и снова `npx wrangler deploy`.

## Потом

| Что | Команда |
|---|---|
| Новый пользователь или новый пароль | `node add-user.mjs` |
| Удалить пользователя | `node add-user.mjs --remove логин` |
| Список логинов | `node add-user.mjs --list` |
| Ключ GitHub истёк | создать новый и `npx wrangler secret put GITHUB_TOKEN` |
| Выкинуть всех из админки | новый `SESSION_SECRET` |

Смена пароля сразу закрывает старые сессии этого пользователя. Не больше 10 попыток входа в минуту с одного IP.

Хэши паролей лежат в `.users.json` (не в git) — без этого файла `add-user.mjs` перезапишет список пользователей с нуля.

## Проверка на своём компьютере

```
node add-user.mjs --local
npx wrangler dev --port 8788
```
В `.dev.vars` нужен ещё `SESSION_SECRET=…`. `GITHUB_TOKEN` можно не задавать: чтение публичного репозитория работает и без него, публикация — нет. В админке на localhost в консоли: `localStorage.setItem("shmitt-admin-api","http://127.0.0.1:8788")`, обновить страницу.
