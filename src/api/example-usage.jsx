/* 
  ПРИМЕР ИСПОЛЬЗОВАНИЯ API В REACT КОМПОНЕНТАХ
  
  Этот файл показывает как использовать API клиент в ваших компонентах.
  Скопируйте нужные примеры в ваш App.jsx или другие компоненты.
*/

import { useState, useEffect } from 'react';
import api from './client';

// ============================================
// ПРИМЕР 1: Загрузка списка художников
// ============================================

export function ArtistsList() {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadArtists() {
      try {
        const data = await api.getArtists();
        setArtists(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    
    loadArtists();
  }, []);

  if (loading) return <div>Загрузка художников...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <div className="grid grid-cols-3 gap-4">
      {artists.map(artist => (
        <div key={artist.id} className="p-4 border rounded">
          <img src={artist.avatar} alt={artist.name} className="w-20 h-20 rounded-full" />
          <h3 className="font-bold">{artist.name}</h3>
          <p className="text-sm text-gray-600">{artist.city}</p>
          <p className="text-xs">{artist.tagline}</p>
        </div>
      ))}
    </div>
  );
}

// ============================================
// ПРИМЕР 2: Поиск людей с фильтрами
// ============================================

export function PeopleSearch() {
  const [results, setResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [role, setRole] = useState('');
  const [city, setCity] = useState('');

  const handleSearch = async () => {
    try {
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (role) params.role = role;
      if (city) params.city = city;

      const data = await api.getPeople(params);
      setResults(data);
    } catch (error) {
      console.error('Ошибка поиска:', error);
    }
  };

  return (
    <div>
      <div className="mb-4 space-x-2">
        <input
          type="text"
          placeholder="Поиск..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 border rounded"
        />
        <select value={role} onChange={(e) => setRole(e.target.value)} className="px-4 py-2 border rounded">
          <option value="">Все роли</option>
          <option value="artist">Художник</option>
          <option value="gallery">Галерея</option>
          <option value="space">Пространство</option>
          <option value="designer">Дизайнер</option>
        </select>
        <input
          type="text"
          placeholder="Город"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="px-4 py-2 border rounded"
        />
        <button onClick={handleSearch} className="px-4 py-2 bg-blue-500 text-white rounded">
          Искать
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {results.map(person => (
          <div key={person.id} className="p-4 border rounded">
            <h3>{person.name}</h3>
            <p className="text-sm">{person.role} • {person.city}</p>
            <p className="text-xs text-gray-600">{person.headline}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// ПРИМЕР 3: Создание нового художника
// ============================================

export function CreateArtistForm() {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    tagline: '',
    socials: {
      instagram: '',
      website: ''
    }
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newArtist = await api.createArtist({
        ...formData,
        portfolio: []
      });
      console.log('Создан новый художник:', newArtist);
      setSuccess(true);
      // Очистить форму
      setFormData({
        name: '',
        city: '',
        tagline: '',
        socials: { instagram: '', website: '' }
      });
    } catch (error) {
      console.error('Ошибка создания:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-4">
      <input
        type="text"
        placeholder="Имя"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        className="w-full px-4 py-2 border rounded"
        required
      />
      <input
        type="text"
        placeholder="Город"
        value={formData.city}
        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
        className="w-full px-4 py-2 border rounded"
        required
      />
      <input
        type="text"
        placeholder="Описание"
        value={formData.tagline}
        onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
        className="w-full px-4 py-2 border rounded"
      />
      <input
        type="url"
        placeholder="Instagram"
        value={formData.socials.instagram}
        onChange={(e) => setFormData({ 
          ...formData, 
          socials: { ...formData.socials, instagram: e.target.value }
        })}
        className="w-full px-4 py-2 border rounded"
      />
      <button type="submit" className="px-6 py-2 bg-green-500 text-white rounded">
        Создать художника
      </button>
      {success && <p className="text-green-600">✓ Художник успешно создан!</p>}
    </form>
  );
}

// ============================================
// ПРИМЕР 4: События с возможностью создания
// ============================================

export function EventsManager() {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    host: '',
    deadline: '',
    location: '',
    brief: ''
  });

  // Загрузить события
  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const data = await api.getEvents();
      setEvents(data);
    } catch (error) {
      console.error('Ошибка загрузки событий:', error);
    }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      await api.createEvent(newEvent);
      setNewEvent({ title: '', host: '', deadline: '', location: '', brief: '' });
      setShowForm(false);
      loadEvents(); // Перезагрузить список
    } catch (error) {
      console.error('Ошибка создания события:', error);
    }
  };

  const handleDeleteEvent = async (id) => {
    try {
      await api.deleteEvent(id);
      loadEvents(); // Перезагрузить список
    } catch (error) {
      console.error('Ошибка удаления события:', error);
    }
  };

  return (
    <div>
      <div className="mb-4">
        <button 
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          {showForm ? 'Отмена' : '+ Создать событие'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreateEvent} className="mb-6 p-4 border rounded space-y-3">
          <input
            type="text"
            placeholder="Название"
            value={newEvent.title}
            onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
            className="w-full px-3 py-2 border rounded"
            required
          />
          <input
            type="text"
            placeholder="Организатор"
            value={newEvent.host}
            onChange={(e) => setNewEvent({ ...newEvent, host: e.target.value })}
            className="w-full px-3 py-2 border rounded"
            required
          />
          <input
            type="date"
            value={newEvent.deadline}
            onChange={(e) => setNewEvent({ ...newEvent, deadline: e.target.value })}
            className="w-full px-3 py-2 border rounded"
            required
          />
          <input
            type="text"
            placeholder="Локация"
            value={newEvent.location}
            onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
            className="w-full px-3 py-2 border rounded"
            required
          />
          <textarea
            placeholder="Описание"
            value={newEvent.brief}
            onChange={(e) => setNewEvent({ ...newEvent, brief: e.target.value })}
            className="w-full px-3 py-2 border rounded"
            rows={3}
          />
          <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded">
            Создать
          </button>
        </form>
      )}

      <div className="space-y-4">
        {events.map(event => (
          <div key={event.id} className="p-4 border rounded">
            <h3 className="font-bold">{event.title}</h3>
            <p className="text-sm text-gray-600">Организатор: {event.host}</p>
            <p className="text-sm">📍 {event.location}</p>
            <p className="text-sm">📅 Дедлайн: {event.deadline}</p>
            <p className="text-xs mt-2">{event.brief}</p>
            <button 
              onClick={() => handleDeleteEvent(event.id)}
              className="mt-2 px-3 py-1 text-sm bg-red-500 text-white rounded"
            >
              Удалить
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// ПРИМЕР 5: Комментарии
// ============================================

export function CommentsSection({ targetType, targetId }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState({ author: '', text: '' });

  useEffect(() => {
    loadComments();
  }, [targetType, targetId]);

  const loadComments = async () => {
    try {
      const data = await api.getComments({ targetType, targetId });
      setComments(data);
    } catch (error) {
      console.error('Ошибка загрузки комментариев:', error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    try {
      await api.createComment({
        ...newComment,
        targetType,
        targetId,
        role: 'Посетитель'
      });
      setNewComment({ author: '', text: '' });
      loadComments();
    } catch (error) {
      console.error('Ошибка добавления комментария:', error);
    }
  };

  const handleLike = async (commentId) => {
    try {
      await api.likeComment(commentId);
      loadComments();
    } catch (error) {
      console.error('Ошибка лайка:', error);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-lg">Комментарии</h3>

      <form onSubmit={handleAddComment} className="space-y-2">
        <input
          type="text"
          placeholder="Ваше имя"
          value={newComment.author}
          onChange={(e) => setNewComment({ ...newComment, author: e.target.value })}
          className="w-full px-3 py-2 border rounded"
          required
        />
        <textarea
          placeholder="Ваш комментарий"
          value={newComment.text}
          onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
          className="w-full px-3 py-2 border rounded"
          rows={3}
          required
        />
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
          Отправить
        </button>
      </form>

      <div className="space-y-3">
        {comments.map(comment => (
          <div key={comment.id} className="p-3 border rounded">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold">{comment.author}</p>
                <p className="text-xs text-gray-500">{comment.role}</p>
              </div>
              <button 
                onClick={() => handleLike(comment.id)}
                className="text-sm text-gray-600 hover:text-red-500"
              >
                ❤️ {comment.likes || 0}
              </button>
            </div>
            <p className="mt-2">{comment.text}</p>
            <p className="text-xs text-gray-400 mt-1">{comment.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// ПРИМЕР 6: Health Check
// ============================================

export function HealthCheck() {
  const [health, setHealth] = useState(null);

  useEffect(() => {
    async function checkHealth() {
      try {
        const data = await api.getHealth();
        setHealth(data);
      } catch (error) {
        console.error('Backend недоступен:', error);
      }
    }
    checkHealth();
  }, []);

  if (!health) return <div>Проверка backend...</div>;

  return (
    <div className="p-4 border rounded bg-green-50">
      <h3 className="font-bold text-green-700">✓ Backend работает</h3>
      <p className="text-sm">Статус: {health.status}</p>
      <div className="text-xs mt-2">
        <p>Художников: {health.database.artists}</p>
        <p>Галерей: {health.database.galleries}</p>
        <p>Событий: {health.database.events}</p>
        <p>Комментариев: {health.database.comments}</p>
      </div>
    </div>
  );
}








