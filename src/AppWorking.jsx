import React, { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MapPin, X, ExternalLink, Filter, Tag, Users, Plus, Pencil, Trash2, Image as ImageIcon, Calendar, Send, User as UserIcon, Building2, MessageCircle, Heart, Share2, Eye, ArrowLeft, ShoppingCart, Mail, Phone, Clock, MapPin as MapPinIcon } from 'lucide-react'
import { Bell } from 'lucide-react'
import { useApiData } from './hooks/useApiData'
import ApiDebug from './components/ApiDebug'

// Генерируем аватары локально
const generateAvatar = (name) => {
  const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500']
  const colorIndex = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  return { color: colors[colorIndex], initials }
}

export default function AppWorking() {
  // Загружаем данные из API
  const { people, artists, galleries, events: apiEvents, friends: apiFriends, comments: apiComments, loading, error } = useApiData()
  
  // Основные состояния
  const [artist, setArtist] = useState(null)
  const [gallery, setGallery] = useState(null)
  const [events, setEvents] = useState([])
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [query, setQuery] = useState('')
  const [activeTags, setActiveTags] = useState([])
  const [modal, setModal] = useState(null)
  const [showWizard, setShowWizard] = useState(false)
  const [showImport, setShowImport] = useState(false)
  const [editingWork, setEditingWork] = useState(null)
  const [showOnlineOnly, setShowOnlineOnly] = useState(false)
  const [priceSort, setPriceSort] = useState(null)
  const [dateSort, setDateSort] = useState(null)
  const [showPortfolioEditor, setShowPortfolioEditor] = useState(false)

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

  // Friends и Comments с аватарами
  const FRIENDS = useMemo(() => {
    return (apiFriends || []).map(f => ({ ...f, ...generateAvatar(f.name) }))
  }, [apiFriends])
  
  const GALLERY_COMMENTS = useMemo(() => {
    return (apiComments || []).map(c => ({ ...c, avatar: generateAvatar(c.author) }))
  }, [apiComments])

  // Фильтрация людей
  const filteredPeople = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (people || []).filter((d) => {
      if (activeTags.length && !activeTags.every((t) => d.tags?.includes(t))) return false
      if (!q) return true
      return d.name?.toLowerCase().includes(q) || d.headline?.toLowerCase().includes(q) || d.city?.toLowerCase().includes(q)
    })
  }, [people, query, activeTags])

  // Все теги
  const allTags = useMemo(() => {
    const tags = new Set()
    ;(people || []).forEach(person => {
      person.tags?.forEach(tag => tags.add(tag))
    })
    return Array.from(tags).sort()
  }, [people])

  // Фильтрация галерей
  const filteredGalleries = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (galleries || []).filter((g) => {
      if (!q) return true
      return g.name?.toLowerCase().includes(q) || g.city?.toLowerCase().includes(q)
    })
  }, [galleries, query])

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
          <div className="text-xs text-gray-400 mt-2">Backend: http://localhost:3001</div>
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
          <div className="text-xs text-red-600 mb-4">
            Проверьте что backend запущен на http://localhost:3001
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
          {/* Логотип */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              🎨
            </div>
            <span className="text-xl font-bold">ArtSquare</span>
          </div>
          
          {/* Поиск */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Поиск художников, галерей..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2 rounded-lg border transition-colors duration-300 ${
                  isDarkMode 
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Уведомления */}
            <button className={`p-2 rounded-lg transition-colors duration-300 ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}>
              <Bell className="w-5 h-5" />
            </button>
            
            {/* Темная тема */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg transition-colors duration-300 ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-hidden">
        <div className="h-full flex">
          {/* Боковая панель */}
          <div className={`w-80 border-r transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
            <div className="p-6">
              {/* Фильтры */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold mb-3">Фильтры</h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={showOnlineOnly}
                      onChange={(e) => setShowOnlineOnly(e.target.checked)}
                      className="mr-2"
                    />
                    <span className="text-sm">Только онлайн</span>
                  </label>
                </div>
              </div>

              {/* Теги */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold mb-3">Теги</h3>
                <div className="flex flex-wrap gap-2">
                  {allTags.slice(0, 10).map(tag => (
                    <button
                      key={tag}
                      onClick={() => setActiveTags(prev => 
                        prev.includes(tag) 
                          ? prev.filter(t => t !== tag)
                          : [...prev, tag]
                      )}
                      className={`px-2 py-1 text-xs rounded-full transition-colors ${
                        activeTags.includes(tag)
                          ? 'bg-blue-500 text-white'
                          : isDarkMode 
                            ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Люди */}
              <div>
                <h3 className="text-sm font-semibold mb-3">Люди ({filteredPeople.length})</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {filteredPeople.slice(0, 10).map((person) => (
                    <div 
                      key={person.id} 
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                      onClick={() => setModal({ type: 'person', data: person })}
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {person.name?.charAt(0) || '?'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{person.name}</div>
                        <div className="text-sm text-gray-500 truncate">{person.role}</div>
                        <div className="text-xs text-gray-400 truncate">{person.city}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Основной контент */}
          <div className="flex-1 overflow-auto">
            <div className="p-6">
              {/* Заголовок */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Добро пожаловать в ArtSquare!</h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Платформа для художников, галерей и ценителей искусства
                </p>
              </div>

              {/* Карточки */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {/* Художник */}
                {artist && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <h3 className="text-xl font-semibold mb-4">Художник</h3>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-semibold">
                        {artist.name?.charAt(0) || '?'}
                      </div>
                      <div>
                        <div className="font-medium text-lg">{artist.name}</div>
                        <div className="text-sm text-gray-500">{artist.city}</div>
                        <div className="text-xs text-gray-400">{artist.tagline}</div>
                      </div>
                    </div>
                    <button 
                      onClick={() => setModal({ type: 'artist', data: artist })}
                      className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      Посмотреть профиль
                    </button>
                  </div>
                )}

                {/* Галерея */}
                {gallery && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <h3 className="text-xl font-semibold mb-4">Галерея</h3>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white text-xl font-semibold">
                        {gallery.name?.charAt(0) || '?'}
                      </div>
                      <div>
                        <div className="font-medium text-lg">{gallery.name}</div>
                        <div className="text-sm text-gray-500">{gallery.city}</div>
                        <div className="text-xs text-gray-400">{gallery.tagline}</div>
                      </div>
                    </div>
                    <button 
                      onClick={() => setModal({ type: 'gallery', data: gallery })}
                      className="w-full bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition-colors"
                    >
                      Посмотреть галерею
                    </button>
                  </div>
                )}

                {/* События */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-semibold mb-4">События ({events.length})</h3>
                  <div className="space-y-3">
                    {events.slice(0, 3).map((event) => (
                      <div key={event.id} className="border-l-4 border-blue-500 pl-4">
                        <div className="font-medium text-sm">{event.title}</div>
                        <div className="text-xs text-gray-500">{event.location}</div>
                        <div className="text-xs text-gray-400">{event.deadline}</div>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setModal({ type: 'events', data: events })}
                    className="w-full mt-4 bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors"
                  >
                    Все события
                  </button>
                </div>
              </div>

              {/* Статистика */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                <h3 className="font-semibold mb-4">📊 Статистика</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{people?.length || 0}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Люди</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{artists?.length || 0}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Художники</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{galleries?.length || 0}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Галереи</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{events?.length || 0}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">События</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Модальные окна */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold">
                    {modal.type === 'person' ? 'Профиль' : 
                     modal.type === 'artist' ? 'Художник' :
                     modal.type === 'gallery' ? 'Галерея' : 'События'}
                  </h3>
                  <button
                    onClick={() => setModal(null)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {modal.type === 'person' && (
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-semibold">
                        {modal.data.name?.charAt(0) || '?'}
                      </div>
                      <div>
                        <div className="font-medium text-lg">{modal.data.name}</div>
                        <div className="text-sm text-gray-500">{modal.data.role}</div>
                        <div className="text-xs text-gray-400">{modal.data.city}</div>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{modal.data.headline}</p>
                  </div>
                )}
                
                {modal.type === 'events' && (
                  <div className="space-y-3">
                    {modal.data.map((event) => (
                      <div key={event.id} className="border-l-4 border-blue-500 pl-4 py-2">
                        <div className="font-medium">{event.title}</div>
                        <div className="text-sm text-gray-500">{event.location}</div>
                        <div className="text-xs text-gray-400">{event.deadline}</div>
                        <p className="text-sm text-gray-600 mt-2">{event.brief}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}







