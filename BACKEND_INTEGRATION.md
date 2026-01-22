# 🔌 Интеграция Backend с Frontend

## Быстрый старт

### 1. Запуск всего проекта одной командой

Дважды кликните на файл `start-fullstack.bat` или выполните:

```bash
start-fullstack.bat
```

Это запустит:
- **Backend** на `http://localhost:3001`
- **Frontend** на `http://localhost:5173`

### 2. Запуск по отдельности

**Backend:**
```bash
cd backend
npm install
npm start
```

**Frontend:**
```bash
npm install
npm run dev
```

## 📡 Использование API в компонентах

### Импорт API клиента

```javascript
import api from './api/client';
```

### Примеры использования

#### Получить всех художников
```javascript
const artists = await api.getArtists();
console.log(artists);
```

#### Создать нового художника
```javascript
const newArtist = await api.createArtist({
  name: 'Ivan Ivanov',
  city: 'Москва',
  tagline: 'Современная живопись',
  socials: {
    instagram: 'https://instagram.com/ivan'
  },
  portfolio: []
});
```

#### Поиск людей с фильтрами
```javascript
// Найти всех художников в Москве
const people = await api.getPeople({ 
  role: 'artist', 
  city: 'Москва' 
});

// Поиск по тексту
const results = await api.getPeople({ 
  search: 'живопись' 
});
```

#### Работа с событиями
```javascript
// Получить все события
const events = await api.getEvents();

// Создать новое событие
const newEvent = await api.createEvent({
  title: 'Open Call: Новая выставка',
  host: 'Gallery Name',
  deadline: '2025-12-31',
  location: 'Москва',
  brief: 'Описание события...'
});

// Удалить событие
await api.deleteEvent(eventId);
```

#### Комментарии
```javascript
// Получить комментарии для галереи
const comments = await api.getComments({
  targetType: 'gallery',
  targetId: 'gallery-1'
});

// Добавить комментарий
await api.createComment({
  author: 'Имя автора',
  role: 'Роль',
  text: 'Текст комментария',
  targetType: 'gallery',
  targetId: 'gallery-1'
});

// Лайкнуть комментарий
await api.likeComment(commentId);
```

## 🔄 Интеграция в React компоненты

### Пример с useEffect

```javascript
import { useEffect, useState } from 'react';
import api from './api/client';

function ArtistsList() {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadArtists() {
      try {
        const data = await api.getArtists();
        setArtists(data);
      } catch (error) {
        console.error('Ошибка загрузки художников:', error);
      } finally {
        setLoading(false);
      }
    }
    
    loadArtists();
  }, []);

  if (loading) return <div>Загрузка...</div>;

  return (
    <div>
      {artists.map(artist => (
        <div key={artist.id}>{artist.name}</div>
      ))}
    </div>
  );
}
```

### Пример создания нового элемента

```javascript
async function handleCreateArtist(formData) {
  try {
    const newArtist = await api.createArtist(formData);
    console.log('Создан новый художник:', newArtist);
    // Обновить UI
  } catch (error) {
    console.error('Ошибка создания:', error);
  }
}
```

## 🛠️ Настройка

### Vite Proxy
Frontend автоматически проксирует все запросы к `/api/*` на backend (`http://localhost:3001`).

Настройки в `vite.config.js`:
```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3001',
      changeOrigin: true,
    }
  }
}
```

### Backend CORS
Backend настроен на прием запросов от любых источников. В production настройте конкретные домены.

## 📂 Структура проекта

```
artsquare/
├── backend/
│   ├── data/
│   │   └── db.json          # База данных
│   ├── server.js            # Express сервер
│   ├── package.json
│   └── start-backend.bat
├── src/
│   ├── api/
│   │   └── client.js        # API клиент
│   ├── App.jsx
│   └── main.jsx
├── start-fullstack.bat      # Запуск всего
└── vite.config.js
```

## 🔍 Проверка работы backend

Откройте в браузере:
- `http://localhost:3001/api/health` - статус сервера
- `http://localhost:3001/api/artists` - список художников
- `http://localhost:3001/api/events` - список событий

## 💡 Советы

1. **Hot reload**: Backend использует `--watch` флаг, сервер перезапускается при изменении кода
2. **Данные**: Все данные хранятся в `backend/data/db.json` и автоматически сохраняются
3. **Отладка**: Проверяйте консоль браузера и терминал backend для ошибок
4. **API тестирование**: Используйте Postman или Insomnia для тестирования endpoints

## 🚀 Готово к запуску!

Дважды кликните `start-fullstack.bat` и начните работать! 🎨








