# 🔄 Руководство по миграции App.jsx на API

## Что было сделано

✅ Все данные из `App.jsx` перенесены в `backend/data/db.json`
✅ Создан хук `useApiData()` для загрузки данных из API
✅ Backend готов к работе

## 📝 Как мигрировать App.jsx

### Шаг 1: Импортировать хук

Добавьте в начало `App.jsx`:

```javascript
import { useApiData, useArtist, useGallery, useEvents } from './hooks/useApiData';
import api from './api/client';
```

### Шаг 2: Загрузить данные из API

Замените хардкоженные константы на загрузку из API:

**Было:**
```javascript
const PEOPLE = [
  { id: 'a1', name: 'Anna Petrova', ... },
  // ...
]
const INITIAL_ARTIST = { id: 'artist-1', ... }
const INITIAL_GALLERY = { id: 'gallery-1', ... }
const INITIAL_EVENTS = [...]
const FRIENDS = [...]
```

**Стало:**
```javascript
export default function App() {
  // Загрузка данных из API
  const { 
    people, 
    artists, 
    galleries, 
    events: apiEvents, 
    friends: apiFriends,
    comments: apiComments,
    loading: dataLoading 
  } = useApiData();

  // Для работы с текущим художником/галереей
  const { artist, setArtist, updateArtist } = useArtist('artist-1');
  const { gallery, setGallery } = useGallery('gallery-1');
  const { events, setEvents, createEvent, deleteEvent } = useEvents();

  // Остальной код...
  const [query, setQuery] = useState('')
  // ...
```

### Шаг 3: Заменить использование констант

**Было:**
```javascript
const filteredPeople = useMemo(() => {
  return PEOPLE.filter((d) => { /* ... */ })
}, [query])
```

**Стало:**
```javascript
const filteredPeople = useMemo(() => {
  return people.filter((d) => { /* ... */ })
}, [query, people])  // Добавить people в зависимости!
```

### Шаг 4: Добавить индикатор загрузки

```javascript
if (dataLoading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-lg font-semibold">Загрузка данных...</div>
        <div className="text-sm text-gray-500 mt-2">Подключаемся к API</div>
      </div>
    </div>
  );
}
```

### Шаг 5: Обновить операции создания/изменения

**Создание события - Было:**
```javascript
setEvents([...events, newEvent])
```

**Стало:**
```javascript
const handleCreateEvent = async (eventData) => {
  try {
    await createEvent(eventData);
    // events автоматически обновится
  } catch (error) {
    alert('Ошибка создания события');
  }
};
```

**Обновление художника - Было:**
```javascript
setArtist({ ...artist, tagline: 'Новое описание' })
```

**Стало:**
```javascript
await updateArtist({ tagline: 'Новое описание' });
```

## 🎯 Полный пример миграции

### Минимальная интеграция (для быстрого старта):

```javascript
import { useApiData } from './hooks/useApiData';

export default function App() {
  // 1. Загрузить данные из API
  const { people, artists, galleries, events, friends, loading } = useApiData();

  // 2. Использовать данные вместо констант
  const [query, setQuery] = useState('');
  // const [artist, setArtist] = useState(INITIAL_ARTIST); // УДАЛИТЬ
  // const [gallery, setGallery] = useState(INITIAL_GALLERY); // УДАЛИТЬ
  // const [events, setEvents] = useState(INITIAL_EVENTS); // УДАЛИТЬ
  
  const [artist, setArtist] = useState(null);
  const [gallery, setGallery] = useState(null);
  
  // 3. Инициализировать после загрузки
  useEffect(() => {
    if (artists.length > 0 && !artist) {
      setArtist(artists[0]);
    }
    if (galleries.length > 0 && !gallery) {
      setGallery(galleries[0]);
    }
  }, [artists, galleries]);

  // 4. Добавить индикатор загрузки
  if (loading || !artist || !gallery) {
    return <div>Загрузка...</div>;
  }

  // 5. Использовать `people` вместо `PEOPLE`
  const filteredPeople = useMemo(() => {
    return people.filter(d => 
      d.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, people]);

  // Остальной код остается без изменений!
  // ...
}
```

## 🔍 Что искать и заменять

Используйте поиск в редакторе (Ctrl+F):

1. `PEOPLE` → `people` (+ добавить в зависимости useMemo/useEffect)
2. `INITIAL_ARTIST` → удалить, использовать `artists[0]` или хук
3. `INITIAL_GALLERY` → удалить, использовать `galleries[0]` или хук
4. `INITIAL_EVENTS` → удалить, использовать `events` из хука
5. `FRIENDS` → `friends`

## ⚡ Быстрая миграция (пошагово)

### 1. Удалите старые константы:

Закомментируйте или удалите (строки 13-84 в App.jsx):
```javascript
// const PEOPLE = [...]
// const INITIAL_ARTIST = {...}
// const INITIAL_GALLERY = {...}
// const INITIAL_EVENTS = [...]
// const FRIENDS = [...]
// const GALLERY_COMMENTS = [...]
```

### 2. Добавьте хук в начало компонента:

```javascript
export default function App() {
  const { people, artists, galleries, events, friends, comments, loading } = useApiData();
  
  // Остальные useState остаются без изменений
  const [actor, setActor] = useState('artist')
  const [tab, setTab] = useState('home')
  // ...
```

### 3. Замените инициализацию:

```javascript
// Было:
// const [artist, setArtist] = useState(INITIAL_ARTIST)
// const [gallery, setGallery] = useState(INITIAL_GALLERY)
// const [events, setEvents] = useState(INITIAL_EVENTS)

// Стало:
const [artist, setArtist] = useState(null)
const [gallery, setGallery] = useState(null)
const [localEvents, setLocalEvents] = useState([])

useEffect(() => {
  if (artists.length > 0) setArtist(artists[0]);
  if (galleries.length > 0) setGallery(galleries[0]);
  if (events.length > 0) setLocalEvents(events);
}, [artists, galleries, events]);
```

### 4. Обновите зависимости useMemo:

Найдите все `useMemo` и добавьте новые зависимости:

```javascript
const filteredPeople = useMemo(() => {
  return people.filter(/* ... */);
}, [query, people]); // Добавить people!

const allTags = useMemo(() => {
  return Array.from(new Set(people.flatMap((d) => d.tags)));
}, [people]); // Добавить people!
```

### 5. Добавьте индикатор загрузки:

В начале функции App (после всех useState):

```javascript
if (loading || !artist || !gallery) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
        <div className="text-lg font-semibold">Загрузка ArtSquare</div>
        <div className="text-sm text-gray-500 mt-2">Подключаемся к API...</div>
      </div>
    </div>
  );
}
```

## ✅ Проверка работы

1. Запустите `start-fullstack.bat`
2. Откройте `http://localhost:5173`
3. Проверьте консоль браузера (F12) - не должно быть ошибок
4. Данные должны загрузиться из API

## 🐛 Решение проблем

### Ошибка: Cannot read property of undefined
**Причина:** Данные еще не загружены
**Решение:** Добавьте проверку загрузки (шаг 5)

### Ошибка: Network Error
**Причина:** Backend не запущен
**Решение:** Запустите `backend/start-backend.bat`

### Данные не обновляются
**Причина:** Забыли добавить зависимости в useMemo/useEffect
**Решение:** Проверьте шаг 4

## 📚 Дополнительно

После базовой миграции можно добавить:
- Автообновление данных (polling)
- Оптимистичные обновления
- Кеширование
- Обработку ошибок
- WebSocket для real-time обновлений

## 🚀 Готово!

После миграции ваше приложение будет:
✅ Работать с реальной базой данных
✅ Синхронизировать данные между сессиями
✅ Поддерживать CRUD операции через API
✅ Готово к развертыванию в production

Нужна помощь? Смотрите примеры в `src/api/example-usage.jsx`!








