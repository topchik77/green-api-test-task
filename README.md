# GREEN-API Test Task

Простая HTML-страница для вызова методов GREEN-API WhatsApp-инстанса

## Стек

- HTML
- CSS
- JavaScript

## Реализованный функционал

- Вызов `getSettings`
- Вызов `getStateInstance`
- Вызов `sendMessage`
- Вызов `sendFileByUrl`
- Автоматический расчет `apiUrl` из первых 4 цифр `idInstance`
  - Пример: `7107635303` -> `https://7107.api.greenapi.com`
- Форматирование всех ответов через `JSON.stringify(data, null, 2)`
- Базовая валидация полей:
  - нет `idInstance` -> `Введите idInstance`
  - нет `ApiTokenInstance` -> `Введите ApiTokenInstance`
  - для `sendMessage` нет `chatId` или `message` -> ошибка
  - для `sendFileByUrl` нет `chatId` или `fileUrl` -> ошибка

## Поля на странице

- `idInstance`
- `ApiTokenInstance`
- `chatId` (для `sendMessage`)
- `message`
- `chatId` (для `sendFileByUrl`)
- `fileUrl`

Подсказка для `chatId`: `Example: 77771234567@c.us`

## Кнопки

- `getSettings`
- `getStateInstance`
- `sendMessage`
- `sendFileByUrl`

## GitHub Pages

Ссылка на опубликованный проект:

`https://topchik77.github.io/green-api-test-task/`

## Безопасность

ApiTokenInstance не хранится в коде или localStorage
Не публикуйте ApiTokenInstance в открытом доступе