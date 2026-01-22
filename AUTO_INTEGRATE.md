# 🚀 АВТОМАТИЧЕСКАЯ ИНТЕГРАЦИЯ API

## ✅ Что нужно сделать

Ваш `App.jsx` очень большой (5035 строк). Вместо полной перезаписи, сделайте **3 простых изменения**:

---

## 📝 ИЗМЕНЕНИЕ 1: Добавить импорт (строка 5)

**Найдите строку 5:**
```javascript
import { Bell } from 'lucide-react'
```

**Добавьте ПОСЛЕ неё:**
```javascript
import { useApiData } from './hooks/useApiData'
```

---

## 📝 ИЗМЕНЕНИЕ 2: Загрузить данные из API (строка 162)

**Найдите строку 162:**
```javascript
export default function App() {
  const [actor, setActor] = useState('artist')
```

**Замените на:**
```javascript
export default function App() {
  // 🎉 Загрузка данных из API
  const { 
    people, 
    artists, 
    galleries, 
    events: apiEvents, 
    friends: apiFriends, 
    comments: apiComments, 
    loading 
  } = useApiData();

  const [actor, setActor] = useState('artist')
```

---

## 📝 ИЗМЕНЕНИЕ 3: Инициализировать данные (после useState)

**Найдите где определяются artist, gallery, events (примерно строка 169):**
```javascript
const [artist, setArtist] = useState(INITIAL_ARTIST)
const [gallery, setGallery] = useState(INITIAL_GALLERY)
const [events, setEvents] = useState(INITIAL_EVENTS)
```

**Замените на:**
```javascript
const [artist, setArtist] = useState(null)
const [gallery, setGallery] = useState(null)
const [events, setEvents] = useState([])

// Инициализация после загрузки
useEffect(() => {
  if (artists.length > 0 && !artist) setArtist(artists[0]);
  if (galleries.length > 0 && !gallery) setGallery(galleries[0]);
  if (apiEvents.length > 0 && events.length === 0) setEvents(apiEvents);
}, [artists, galleries, apiEvents]);
```

---

## 📝 ИЗМЕНЕНИЕ 4: Добавить индикатор загрузки

**Сразу после всех useState, ПЕРЕД первым useMemo, добавьте:**
```javascript
// Индикатор загрузки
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

---

## 📝 ИЗМЕНЕНИЕ 5: Заменить константы

**Найдите строку 167:**
```javascript
const allTags = Array.from(new Set(PEOPLE.flatMap((d) => d.tags)))
```

**Замените PEOPLE на people:**
```javascript
const allTags = Array.from(new Set(people.flatMap((d) => d.tags || [])))
```

**И добавьте зависимость:**
```javascript
const allTags = useMemo(() => {
  return Array.from(new Set(people.flatMap((d) => d.tags || [])))
}, [people])
```

---

## 📝 ИЗМЕНЕНИЕ 6: Обновить filteredPeople

**Найдите filteredPeople (примерно строка 198):**
```javascript
const filteredPeople = useMemo(() => {
  const q = query.trim().toLowerCase()
  return PEOPLE.filter((d) => {
```

**Замените PEOPLE на people:**
```javascript
const filteredPeople = useMemo(() => {
  const q = query.trim().toLowerCase()
  return people.filter((d) => {
```

**И добавьте people в зависимости:**
```javascript
}, [query, activeTags, people])  // <-- добавить people!
```

---

## ✅ ГОТОВО!

После этих изменений:
1. Сохраните файл
2. Запустите `start-fullstack.bat`
3. Откройте `http://localhost:5173`

Данные будут загружаться из API! 🎉

---

## 🔍 Быстрый поиск в файле

Используйте **Ctrl+F** для поиска:
- `import { Bell }` - для изменения 1
- `export default function App()` - для изменения 2
- `useState(INITIAL_ARTIST)` - для изменения 3
- `const allTags =` - для изменения 5
- `PEOPLE.filter` - для изменения 6

---

## 📄 Альтернатива: Использовать готовый файл

Если не хотите редактировать вручную:

1. Переименуйте текущий `App.jsx` в `App.jsx.backup`
2. Используйте файл `App.jsx.new` как основу
3. Скопируйте туда весь ваш UI код

Но **рекомендуется** сделать изменения вручную - это безопаснее!

---

## ❓ Проблемы?

Если что-то не работает:
1. Проверьте консоль браузера (F12)
2. Убедитесь что backend запущен (`http://localhost:3001/api/health`)
3. Смотрите `src/api/example-usage.jsx` для примеров








