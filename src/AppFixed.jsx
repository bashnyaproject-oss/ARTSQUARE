import React, { useState, useEffect } from 'react'
import { useApiData } from './hooks/useApiData'
import ApiDebug from './components/ApiDebug'

export default function AppFixed() {
  // Загружаем данные из API
  const { people, artists, galleries, events: apiEvents, friends: apiFriends, comments: apiComments, loading, error } = useApiData()
  
  // Простые состояния
  const [artist, setArtist] = useState(null)
  const [gallery, setGallery] = useState(null)
  const [events, setEvents] = useState([])
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Инициализируем данные когда API загрузился
  useEffect(() => {
    if (artists && artists.length > 0 && !artist) {
      setArtist(artists[0])
    }
    if (galleries && galleries.length > 0 && !gallery) {
      setGallery(galleries[0])
    }
    if (apiEvents && apiEvents.length > 0 && events.length === 0) {
      setEvents(apiEvents)
    }
  }, [artists, galleries, apiEvents, artist, gallery, events])

  // Индикатор загрузки
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
            <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-2">🎨 Загрузка ArtSquare</div>
          <div className="text-sm text-gray-500">Подключаемся к API...</div>
        </div>
      </div>
    )
  }

  // Обработка ошибки
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-red-100">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">⚠️</div>
          <div className="text-2xl font-bold text-red-900 mb-2">Ошибка подключения</div>
          <div className="text-sm text-red-700 mb-4">
            Не удается подключиться к API: {error}
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            🔄 Перезагрузить
          </button>
        </div>
      </div>
    )
  }

  // Проверка данных
  if (!people || people.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-50 to-yellow-100">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">📭</div>
          <div className="text-2xl font-bold text-yellow-900 mb-2">Нет данных</div>
          <div className="text-sm text-yellow-700 mb-4">
            API вернул пустые данные
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors"
          >
            🔄 Перезагрузить
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`h-screen overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-gray-50'}`}>
      <ApiDebug />
      
      <header className={`sticky top-0 z-40 backdrop-blur border-b transition-colors duration-300 w-full ${isDarkMode ? 'bg-black/95 border-gray-900' : 'bg-white/80 border-gray-200'}`}>
        <div className="w-full px-6 py-3 flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              🎨
            </div>
            <span className="text-xl font-bold">ArtSquare</span>
          </div>
          
          <div className="flex-1"></div>
          
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-hidden">
        <div className="h-full flex">
          {/* Боковая панель */}
          <div className={`w-80 border-r transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
            <div className="p-6">
              <h2 className="text-lg font-semibold mb-4">Люди ({people.length})</h2>
              <div className="space-y-3">
                {people.slice(0, 5).map((person) => (
                  <div key={person.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {person.name?.charAt(0) || '?'}
                    </div>
                    <div>
                      <div className="font-medium">{person.name}</div>
                      <div className="text-sm text-gray-500">{person.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Основной контент */}
          <div className="flex-1 overflow-auto">
            <div className="p-6">
              <h1 className="text-3xl font-bold mb-6">Добро пожаловать в ArtSquare!</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Карточка художника */}
                {artist && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <h3 className="text-xl font-semibold mb-3">Художник</h3>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {artist.name?.charAt(0) || '?'}
                      </div>
                      <div>
                        <div className="font-medium">{artist.name}</div>
                        <div className="text-sm text-gray-500">{artist.city}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Карточка галереи */}
                {gallery && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <h3 className="text-xl font-semibold mb-3">Галерея</h3>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {gallery.name?.charAt(0) || '?'}
                      </div>
                      <div>
                        <div className="font-medium">{gallery.name}</div>
                        <div className="text-sm text-gray-500">{gallery.city}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* События */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-semibold mb-3">События ({events.length})</h3>
                  <div className="space-y-2">
                    {events.slice(0, 3).map((event) => (
                      <div key={event.id} className="text-sm">
                        <div className="font-medium">{event.title}</div>
                        <div className="text-gray-500">{event.location}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold mb-2">✅ Статус подключения:</h3>
                <ul className="text-sm space-y-1">
                  <li>• Люди: {people?.length || 0}</li>
                  <li>• Художники: {artists?.length || 0}</li>
                  <li>• Галереи: {galleries?.length || 0}</li>
                  <li>• События: {events?.length || 0}</li>
                  <li>• Друзья: {apiFriends?.length || 0}</li>
                  <li>• Комментарии: {apiComments?.length || 0}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}







