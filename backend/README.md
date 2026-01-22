# ArtSquare Backend API

Backend сервер для платформы ArtSquare - арт-сообщество для художников, галерей, пространств и дизайнеров.

## 🚀 Быстрый старт

### Установка зависимостей
```bash
npm install
```

### Запуск сервера
```bash
npm start
```

Или в режиме разработки с автоперезагрузкой:
```bash
npm run dev
```

Сервер запустится на `http://localhost:3001`

## 📡 API Endpoints

### People (Люди/Организации)
- `GET /api/people` - Получить всех людей/организации
  - Query параметры: `role`, `city`, `search`
- `GET /api/people/:id` - Получить по ID
- `POST /api/people` - Создать нового
- `PUT /api/people/:id` - Обновить
- `DELETE /api/people/:id` - Удалить

### Artists (Художники)
- `GET /api/artists` - Получить всех художников
- `GET /api/artists/:id` - Получить по ID
- `POST /api/artists` - Создать нового
- `PUT /api/artists/:id` - Обновить

### Galleries (Галереи)
- `GET /api/galleries` - Получить все галереи
- `GET /api/galleries/:id` - Получить по ID
- `POST /api/galleries` - Создать новую

### Events (События)
- `GET /api/events` - Получить все события
- `GET /api/events/:id` - Получить по ID
- `POST /api/events` - Создать новое
- `PUT /api/events/:id` - Обновить
- `DELETE /api/events/:id` - Удалить

### Comments (Комментарии)
- `GET /api/comments` - Получить комментарии
  - Query параметры: `targetType`, `targetId`
- `POST /api/comments` - Создать комментарий
- `POST /api/comments/:id/like` - Лайкнуть комментарий

### Friends (Друзья)
- `GET /api/friends` - Получить список друзей
- `POST /api/friends` - Добавить друга
- `DELETE /api/friends/:id` - Удалить друга

### Works (Работы/Портфолио)
- `GET /api/works?artistId=xxx` - Получить работы художника
- `POST /api/works` - Добавить работу

### Health Check
- `GET /api/health` - Проверка состояния сервера

## 💾 База данных

База данных хранится в файле `data/db.json` (JSON-файл).
В production рекомендуется использовать MongoDB или PostgreSQL.

## 🔧 Технологии
- Node.js
- Express.js
- CORS
- Body-parser

## 📝 Примеры запросов

### Создать нового художника
```javascript
fetch('http://localhost:3001/api/artists', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Ivan Ivanov',
    city: 'Москва',
    tagline: 'Современная живопись',
    socials: {
      instagram: 'https://instagram.com/ivan'
    },
    portfolio: []
  })
})
```

### Получить всех художников
```javascript
fetch('http://localhost:3001/api/artists')
  .then(res => res.json())
  .then(data => console.log(data))
```

## 🌐 CORS

CORS включен для всех источников. В production настройте разрешенные домены.

## 📄 Лицензия

MIT








