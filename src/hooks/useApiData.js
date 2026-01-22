import { useState, useEffect } from 'react';
import api from '../api/client';

export function useApiData() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState({
    people: [],
    artists: [],
    galleries: [],
    events: [],
    friends: [],
    comments: []
  });

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        console.log('🔍 Начинаем загрузку данных из API...');

        // Проверяем доступность API
        const healthCheck = await fetch('/api/health');
        if (!healthCheck.ok) {
          throw new Error(`API недоступен: ${healthCheck.status}`);
        }
        console.log('✅ API доступен, загружаем данные...');

        const [people, artists, galleries, events, friends, comments] = await Promise.all([
          api.getPeople(),
          api.getArtists(),
          api.getGalleries(),
          api.getEvents(),
          api.getFriends(),
          api.getComments()
        ]);

        console.log('✅ Данные загружены:', {
          people: people?.length || 0,
          artists: artists?.length || 0,
          galleries: galleries?.length || 0,
          events: events?.length || 0,
          friends: friends?.length || 0,
          comments: comments?.length || 0
        });

        setData({
          people,
          artists,
          galleries,
          events,
          friends,
          comments
        });
        setError(null);
      } catch (err) {
        console.error('❌ Ошибка загрузки данных:', err);
        setError(err.message || 'Неизвестная ошибка подключения к API');

        // Устанавливаем fallback данные при ошибке
        console.log('🔄 Используем fallback данные...');
        setData({
          people: [
            { id: 'a1', name: 'Anna Petrova', role: 'artist', city: 'Москва', country: 'Россия', headline: 'Живопись и современная графика', tags: ['живопись', 'графика'], avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Golde33443.jpg/220px-Golde33443.jpg' }
          ],
          artists: [
            { id: 'artist-1', name: 'Anna Petrova', avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Golde33443.jpg/220px-Golde33443.jpg', city: 'Москва', tagline: 'Живопись, графика, эксперимент' }
          ],
          galleries: [
            { id: 'g1', name: 'Galerie Nevsky', role: 'gallery', city: 'Санкт-Петербург', country: 'Россия', headline: 'Кураторские выставки молодых авторов', avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Banana-and-orange.jpg/220px-Banana-and-orange.jpg' }
          ],
          events: [
            { id: 'e1', title: 'Выставка современного искусства', date: '2024-01-15', location: 'Москва' }
          ],
          friends: [],
          comments: []
        });
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);
  
  return { ...data, loading, error };
}