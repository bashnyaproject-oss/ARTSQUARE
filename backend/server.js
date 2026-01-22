import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// База данных (в реальном проекте используйте MongoDB или PostgreSQL)
let db = {
  people: [],
  artists: [],
  galleries: [],
  events: [],
  comments: [],
  friends: []
};

// Загрузка данных из файла
async function loadData() {
  try {
    const data = await fs.readFile(path.join(__dirname, 'data', 'db.json'), 'utf-8');
    db = JSON.parse(data);
    console.log('✅ Данные загружены');
  } catch (error) {
    console.log('⚠️  Файл базы данных не найден, используем пустую базу');
    await saveData();
  }
}

// Сохранение данных в файл
async function saveData() {
  try {
    await fs.mkdir(path.join(__dirname, 'data'), { recursive: true });
    await fs.writeFile(
      path.join(__dirname, 'data', 'db.json'),
      JSON.stringify(db, null, 2)
    );
  } catch (error) {
    console.error('❌ Ошибка сохранения данных:', error);
  }
}

// ============================================
// API ENDPOINTS - PEOPLE (Artists, Galleries, Spaces, Designers)
// ============================================

// Получить всех людей/организации
app.get('/api/people', (req, res) => {
  const { role, city, search } = req.query;
  let filtered = [...db.people];

  if (role) {
    filtered = filtered.filter(p => p.role === role);
  }
  if (city) {
    filtered = filtered.filter(p => p.city.toLowerCase().includes(city.toLowerCase()));
  }
  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(s) || 
      p.headline?.toLowerCase().includes(s) ||
      p.tags?.some(tag => tag.toLowerCase().includes(s))
    );
  }

  res.json(filtered);
});

// Получить одного человека/организацию
app.get('/api/people/:id', (req, res) => {
  const person = db.people.find(p => p.id === req.params.id);
  if (!person) {
    return res.status(404).json({ error: 'Не найдено' });
  }
  res.json(person);
});

// Создать нового
app.post('/api/people', async (req, res) => {
  const newPerson = {
    id: `person-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  db.people.push(newPerson);
  await saveData();
  res.status(201).json(newPerson);
});

// Обновить
app.put('/api/people/:id', async (req, res) => {
  const index = db.people.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Не найдено' });
  }
  db.people[index] = { ...db.people[index], ...req.body };
  await saveData();
  res.json(db.people[index]);
});

// Удалить
app.delete('/api/people/:id', async (req, res) => {
  const index = db.people.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Не найдено' });
  }
  db.people.splice(index, 1);
  await saveData();
  res.json({ message: 'Удалено' });
});

// ============================================
// API ENDPOINTS - ARTISTS
// ============================================

app.get('/api/artists', (req, res) => {
  res.json(db.artists);
});

app.get('/api/artists/:id', (req, res) => {
  const artist = db.artists.find(a => a.id === req.params.id);
  if (!artist) {
    return res.status(404).json({ error: 'Художник не найден' });
  }
  res.json(artist);
});

app.post('/api/artists', async (req, res) => {
  const newArtist = {
    id: `artist-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  db.artists.push(newArtist);
  await saveData();
  res.status(201).json(newArtist);
});

app.put('/api/artists/:id', async (req, res) => {
  const index = db.artists.findIndex(a => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Художник не найден' });
  }
  db.artists[index] = { ...db.artists[index], ...req.body };
  await saveData();
  res.json(db.artists[index]);
});

// ============================================
// API ENDPOINTS - GALLERIES
// ============================================

app.get('/api/galleries', (req, res) => {
  res.json(db.galleries);
});

app.get('/api/galleries/:id', (req, res) => {
  const gallery = db.galleries.find(g => g.id === req.params.id);
  if (!gallery) {
    return res.status(404).json({ error: 'Галерея не найдена' });
  }
  res.json(gallery);
});

app.post('/api/galleries', async (req, res) => {
  const newGallery = {
    id: `gallery-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  db.galleries.push(newGallery);
  await saveData();
  res.status(201).json(newGallery);
});

// ============================================
// API ENDPOINTS - EVENTS
// ============================================

app.get('/api/events', (req, res) => {
  res.json(db.events);
});

app.get('/api/events/:id', (req, res) => {
  const event = db.events.find(e => e.id === req.params.id);
  if (!event) {
    return res.status(404).json({ error: 'Событие не найдено' });
  }
  res.json(event);
});

app.post('/api/events', async (req, res) => {
  const newEvent = {
    id: `event-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  db.events.push(newEvent);
  await saveData();
  res.status(201).json(newEvent);
});

app.put('/api/events/:id', async (req, res) => {
  const index = db.events.findIndex(e => e.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Событие не найдено' });
  }
  db.events[index] = { ...db.events[index], ...req.body };
  await saveData();
  res.json(db.events[index]);
});

app.delete('/api/events/:id', async (req, res) => {
  const index = db.events.findIndex(e => e.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Событие не найдено' });
  }
  db.events.splice(index, 1);
  await saveData();
  res.json({ message: 'Событие удалено' });
});

// ============================================
// API ENDPOINTS - COMMENTS
// ============================================

app.get('/api/comments', (req, res) => {
  const { targetType, targetId } = req.query;
  let filtered = [...db.comments];
  
  if (targetType) {
    filtered = filtered.filter(c => c.targetType === targetType);
  }
  if (targetId) {
    filtered = filtered.filter(c => c.targetId === targetId);
  }
  
  res.json(filtered);
});

app.post('/api/comments', async (req, res) => {
  const newComment = {
    id: `comment-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString(),
    likes: 0
  };
  db.comments.push(newComment);
  await saveData();
  res.status(201).json(newComment);
});

app.post('/api/comments/:id/like', async (req, res) => {
  const comment = db.comments.find(c => c.id === req.params.id);
  if (!comment) {
    return res.status(404).json({ error: 'Комментарий не найден' });
  }
  comment.likes = (comment.likes || 0) + 1;
  await saveData();
  res.json(comment);
});

// ============================================
// API ENDPOINTS - FRIENDS
// ============================================

app.get('/api/friends', (req, res) => {
  res.json(db.friends);
});

app.post('/api/friends', async (req, res) => {
  const newFriend = {
    id: `friend-${Date.now()}`,
    ...req.body
  };
  db.friends.push(newFriend);
  await saveData();
  res.status(201).json(newFriend);
});

app.delete('/api/friends/:id', async (req, res) => {
  const index = db.friends.findIndex(f => f.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Друг не найден' });
  }
  db.friends.splice(index, 1);
  await saveData();
  res.json({ message: 'Друг удален' });
});

// ============================================
// PORTFOLIO/WORKS ENDPOINTS
// ============================================

app.get('/api/works', (req, res) => {
  const { artistId } = req.query;
  // В реальной БД это был бы отдельный collection
  // Пока возвращаем портфолио из artists
  const artist = db.artists.find(a => a.id === artistId);
  if (!artist) {
    return res.json([]);
  }
  res.json(artist.portfolio || []);
});

app.post('/api/works', async (req, res) => {
  const { artistId, ...workData } = req.body;
  const artist = db.artists.find(a => a.id === artistId);
  if (!artist) {
    return res.status(404).json({ error: 'Художник не найден' });
  }
  
  const newWork = {
    id: `work-${Date.now()}`,
    ...workData
  };
  
  if (!artist.portfolio) {
    artist.portfolio = [];
  }
  artist.portfolio.push(newWork);
  await saveData();
  res.status(201).json(newWork);
});

// ============================================
// HEALTH CHECK
// ============================================

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: {
      people: db.people.length,
      artists: db.artists.length,
      galleries: db.galleries.length,
      events: db.events.length,
      comments: db.comments.length,
      friends: db.friends.length
    }
  });
});

// ============================================
// SERVER START
// ============================================

await loadData();

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   🎨 ArtSquare Backend Server         ║
║   ✓ Сервер запущен на порту ${PORT}      ║
║   ✓ http://localhost:${PORT}             ║
║   ✓ API: http://localhost:${PORT}/api    ║
╚════════════════════════════════════════╝
  `);
});








