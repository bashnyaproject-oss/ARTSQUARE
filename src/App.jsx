/* eslint-disable react/prop-types */
import React, { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MapPin, X, ExternalLink, Filter, Tag, Users, Plus, Pencil, Trash2, Image as ImageIcon, Calendar, Send, User as UserIcon, Building2, MessageCircle, Heart, Share2, Eye, ArrowLeft, ShoppingCart, Mail, Phone, Clock, MapPin as MapPinIcon } from 'lucide-react'
import { Bell } from 'lucide-react'

// 🎨 DESIGN SYSTEM - Modern UI Components & Styles
const DESIGN_SYSTEM = {
  colors: {
    primary: {
      50: '#eff6ff',
      100: '#dbeafe', 
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      900: '#1e3a8a'
    },
    secondary: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a'
    },
    accent: {
      purple: '#8b5cf6',
      pink: '#ec4899',
      green: '#10b981',
      orange: '#f59e0b',
      red: '#ef4444'
    },
    semantic: {
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6'
    }
  },
  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'monospace']
    },
    fontSize: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px
      base: '1rem',     // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',  // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem'  // 36px
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700'
    }
  },
  spacing: {
    xs: '0.25rem',  // 4px
    sm: '0.5rem',   // 8px
    md: '1rem',     // 16px
    lg: '1.5rem',   // 24px
    xl: '2rem',     // 32px
    '2xl': '3rem',  // 48px
    '3xl': '4rem'   // 64px
  },
  borderRadius: {
    none: '0',
    sm: '0.125rem',  // 2px
    md: '0.375rem',  // 6px
    lg: '0.5rem',    // 8px
    xl: '0.75rem',   // 12px
    '2xl': '1rem',   // 16px
    '3xl': '1.5rem', // 24px
    full: '9999px'
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)'
  },
  transitions: {
    fast: '150ms ease-in-out',
    normal: '200ms ease-in-out',
    slow: '300ms ease-in-out'
  }
}

// 🎨 Design System Helper Functions
const getColor = (color, shade = 500, opacity = 1) => {
  const colorValue = DESIGN_SYSTEM.colors[color]?.[shade] || color
  return opacity < 1 ? `${colorValue}${Math.round(opacity * 255).toString(16).padStart(2, '0')}` : colorValue
}

const getSpacing = (size) => DESIGN_SYSTEM.spacing[size] || size
const getBorderRadius = (size) => DESIGN_SYSTEM.borderRadius[size] || size
const getShadow = (size) => DESIGN_SYSTEM.shadows[size] || 'none'
const getTransition = (speed = 'normal') => DESIGN_SYSTEM.transitions[speed]

// The component source was provided as a single file. A few internal references
// had suffixed names (ArtistPage$1 etc). We wire them properly below.

// -------------------------------------------------
// Demo data
// -------------------------------------------------

// Реальные изображения картин из Wikimedia Commons (ДОЛЖЕН БЫТЬ ПЕРВЫМ!)
const ART_IMAGES = [
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/800px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg', // 0 - Мона Лиза
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/800px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg', // 1 - Звёздная ночь
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/VanGogh-starry_night_ballance1.jpg/800px-VanGogh-starry_night_ballance1.jpg', // 2 - Звёздная ночь 2
  'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/The_Scream.jpg/800px-The_Scream.jpg', // 3 - Крик
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg/800px-Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg', // 4 - Рождение Венеры
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg/800px-Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg', // 5 - Сотворение Адама
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg/600px-Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg', // 6 - Сотворение Адама 2
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Vassily_Kandinsky%2C_1913_-_Composition_7.jpg/800px-Vassily_Kandinsky%2C_1913_-_Composition_7.jpg', // 7 - Кандинский
  'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Meisje_met_de_parel.jpg/800px-Meisje_met_de_parel.jpg', // 8 - Девушка с жемчужной серёжкой
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Aivazovsky%2C_Ivan_-_The_Ninth_Wave.jpg/800px-Aivazovsky%2C_Ivan_-_The_Ninth_Wave.jpg', // 9 - Девятый вал
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Banana-and-orange.jpg/800px-Banana-and-orange.jpg', // 10 - Натюрморт
  'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Vincent_Willem_van_Gogh_128.jpg/800px-Vincent_Willem_van_Gogh_128.jpg', // 11 - Ван Гог подсолнухи
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Vincent_van_Gogh_-_Self-portrait_with_grey_felt_hat_-_Google_Art_Project.jpg/600px-Vincent_van_Gogh_-_Self-portrait_with_grey_felt_hat_-_Google_Art_Project.jpg', // 12 - Автопортрет Ван Гога
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Tsunami_by_hokusai_19th_century.jpg/800px-Tsunami_by_hokusai_19th_century.jpg', // 13 - Волна Хокусай
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Tsunami_by_hokusai_19th_century.jpg/600px-Tsunami_by_hokusai_19th_century.jpg', // 14 - Волна Хокусай 2
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Gustav_Klimt_046.jpg/600px-Gustav_Klimt_046.jpg', // 15 - Климт
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Pskov_Kremlin.jpg/800px-Pskov_Kremlin.jpg', // 16 - Псков
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Claude_Monet_-_Water_Lilies_-_Google_Art_Project.jpg/800px-Claude_Monet_-_Water_Lilies_-_Google_Art_Project.jpg', // 17 - Кувшинки Моне
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Rembrandt_-_Self-Portrait_-_WGA19221.jpg/600px-Rembrandt_-_Self-Portrait_-_WGA19221.jpg', // 18 - Рембрандт
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Claude_Monet_-_Water_Lilies_-_Google_Art_Project.jpg/600px-Claude_Monet_-_Water_Lilies_-_Google_Art_Project.jpg', // 19 - Кувшинки 2
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Edgar_Degas_-_The_Dance_Class_-_Google_Art_Project.jpg/600px-Edgar_Degas_-_The_Dance_Class_-_Google_Art_Project.jpg', // 20 - Дега
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Rembrandt_-_Self-Portrait_-_WGA19221.jpg/800px-Rembrandt_-_Self-Portrait_-_WGA19221.jpg', // 21 - Рембрандт 2
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Gustav_Klimt_046.jpg/800px-Gustav_Klimt_046.jpg', // 22 - Климт 2
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Pskov_Kremlin.jpg/600px-Pskov_Kremlin.jpg', // 23 - Псков 2
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/600px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg', // 24 - Звёздная ночь 3
  'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/The_Scream.jpg/600px-The_Scream.jpg', // 25 - Крик 2
  'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Meisje_met_de_parel.jpg/600px-Meisje_met_de_parel.jpg', // 26 - Девушка 2
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Aivazovsky%2C_Ivan_-_The_Ninth_Wave.jpg/600px-Aivazovsky%2C_Ivan_-_The_Ninth_Wave.jpg', // 27 - Девятый вал 2
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Vassily_Kandinsky%2C_1913_-_Composition_7.jpg/600px-Vassily_Kandinsky%2C_1913_-_Composition_7.jpg', // 28 - Кандинский 2
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg/600px-Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg', // 29 - Венера 2
]

const PEOPLE = [
  { id: 'a1', name: 'Anna Petrova', role: 'artist', city: 'Москва', country: 'Россия', lat: 55.7558, lon: 37.6173, headline: 'Живопись и современная графика', tags: ['живопись', 'графика', 'современное искусство'], avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Golde33443.jpg/220px-Golde33443.jpg', works: [ART_IMAGES[0], ART_IMAGES[1]], links: { behance: 'https://www.behance.net/', instagram: 'https://www.instagram.com/', website: 'https://example.com' } },
  { id: 'g1', name: 'Galerie Nevsky', role: 'gallery', city: 'Санкт‑Петербург', country: 'Россия', lat: 59.9343, lon: 30.3351, headline: 'Кураторские выставки молодых авторов', tags: ['галерея', 'курация', 'выставки'], avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Banana-and-orange.jpg/220px-Banana-and-orange.jpg', works: [ART_IMAGES[4], ART_IMAGES[5]], links: { instagram: 'https://www.instagram.com/', website: 'https://example.com' } },
  { id: 's1', name: 'Cube Art Space', role: 'space', city: 'Казань', country: 'Россия', lat: 55.7963, lon: 49.1088, headline: 'Независимое пространство и резиденции', tags: ['пространство', 'резиденция', 'ивенты'], avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Monet_-_Impression%2C_Sunrise.jpg/220px-Monet_-_Impression%2C_Sunrise.jpg', works: [ART_IMAGES[12]], links: { website: 'https://example.com', telegram: 'https://t.me/' } },
  { id: 'd1', name: 'Kirill Volk', role: 'designer', city: 'Берлин', country: 'Германия', lat: 52.52, lon: 13.405, headline: 'Брендинг и постерный дизайн', tags: ['дизайн', 'типографика', 'постер'], avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Mondrian_Composition_II_in_Red%2C_Blue%2C_and_Yellow.jpg/220px-Mondrian_Composition_II_in_Red%2C_Blue%2C_and_Yellow.jpg', works: [ART_IMAGES[14], ART_IMAGES[7]], links: { dribbble: 'https://dribbble.com/', website: 'https://example.com' } },
]

const INITIAL_ARTIST = { id: 'artist-1', name: 'Anna Petrova', avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Golde33443.jpg/220px-Golde33443.jpg', city: 'Москва', tagline: 'Живопись, графика, эксперимент', socials: { instagram: 'https://www.instagram.com/', behance: 'https://www.behance.net/', website: 'https://example.com' }, portfolio: [ 
  { id: 'w1', title: 'Серия: Тишина', src: ART_IMAGES[0], desc: 'Акрил по холсту, 2023', price: '$600', lat: 55.7558, lon: 37.6173 }, 
  { id: 'w2', title: 'Город-слой', src: ART_IMAGES[1], desc: 'Микс-медиа, 2024', price: '$480', lat: 55.7649, lon: 37.6204 },
  { id: 'w3', title: 'Абстракция #1', src: ART_IMAGES[7], desc: 'Масло, холст', price: '$720', lat: 55.7458, lon: 37.6073 },
  { id: 'w4', title: 'Портрет в синем', src: ART_IMAGES[8], desc: 'Акрил, 2024', price: '$550', lat: 55.7358, lon: 37.5973 },
  { id: 'w5', title: 'Городской пейзаж', src: ART_IMAGES[9], desc: 'Акварель', price: '$390', lat: 55.7658, lon: 37.6373 },
  { id: 'w6', title: 'Натюрморт', src: ART_IMAGES[10], desc: 'Масло, 2023', price: '$820', lat: 55.7258, lon: 37.5873 },
  { id: 'w7', title: 'Минимализм', src: ART_IMAGES[14], desc: 'Микс-медиа', price: '$670', lat: 55.7758, lon: 37.6473 },
  { id: 'w8', title: 'Композиция в красном', src: ART_IMAGES[3], desc: 'Акрил, 2024', price: '$490', lat: 55.7158, lon: 37.5773 },
  { id: 'w9', title: 'Геометрия', src: ART_IMAGES[14], desc: 'Холст, масло', price: '$580', lat: 55.7858, lon: 37.6573 },
  { id: 'w10', title: 'Свет и тень', src: ART_IMAGES[5], desc: 'Графика, 2023', price: '$430', lat: 55.7058, lon: 37.5673 },
  { id: 'w11', title: 'Урбанистика', src: ART_IMAGES[12], desc: 'Акрил', price: '$640', lat: 55.7958, lon: 37.6673 },
  { id: 'w12', title: 'Морской бриз', src: ART_IMAGES[9], desc: 'Акварель, 2024', price: '$510', lat: 55.6958, lon: 37.5573 },
  { id: 'w13', title: 'Ночной город', src: ART_IMAGES[2], desc: 'Масло, холст', price: '$780', lat: 55.8058, lon: 37.6773 },
  { id: 'w14', title: 'Весенняя палитра', src: ART_IMAGES[19], desc: 'Акрил, 2023', price: '$530', lat: 55.6858, lon: 37.5473 },
  { id: 'w15', title: 'Контраст', src: ART_IMAGES[20], desc: 'Микс-медиа', price: '$690', lat: 55.8158, lon: 37.6873 },
  { id: 'w16', title: 'Эмоции', src: ART_IMAGES[15], desc: 'Холст, масло', price: '$620', lat: 55.6758, lon: 37.5373 },
  { id: 'w17', title: 'Ритм', src: ART_IMAGES[7], desc: 'Акрил, 2024', price: '$570', lat: 55.8258, lon: 37.6973 },
  { id: 'w18', title: 'Пространство', src: ART_IMAGES[6], desc: 'Графика', price: '$460', lat: 55.6658, lon: 37.5273 },
  { id: 'w19', title: 'Движение', src: ART_IMAGES[13], desc: 'Масло, 2023', price: '$740', lat: 55.8358, lon: 37.7073 },
  { id: 'w20', title: 'Гармония', src: ART_IMAGES[24], desc: 'Акрил, холст', price: '$590', lat: 55.6558, lon: 37.5173 },
  { id: 'w21', title: 'Отражение', src: ART_IMAGES[22], desc: 'Акварель', price: '$410', lat: 55.8458, lon: 37.7173 },
  { id: 'w22', title: 'Энергия', src: ART_IMAGES[3], desc: 'Микс-медиа, 2024', price: '$660', lat: 55.6458, lon: 37.5073 },
  { id: 'w23', title: 'Баланс', src: ART_IMAGES[26], desc: 'Масло, холст', price: '$710', lat: 55.8558, lon: 37.7273 },
  { id: 'w24', title: 'Текстура', src: ART_IMAGES[27], desc: 'Акрил, 2023', price: '$540', lat: 55.6358, lon: 37.4973 },
  { id: 'w25', title: 'Город-слой', src: ART_IMAGES[25], desc: 'Масло на холсте, 2024', price: '$480', lat: 55.8658, lon: 37.7373 },
  { id: 'w26', title: 'Цвет', src: ART_IMAGES[29], desc: 'Холст, масло', price: '$790', lat: 55.6258, lon: 37.4873 },
  { id: 'w27', title: 'Линия', src: ART_IMAGES[4], desc: 'Акрил, 2024', price: '$610', lat: 55.8758, lon: 37.7473 },
  { id: 'w28', title: 'Контур', src: ART_IMAGES[18], desc: 'Микс-медиа', price: '$520', lat: 55.6158, lon: 37.4773 },
  { id: 'w29', title: 'Объём', src: ART_IMAGES[17], desc: 'Масло, холст', price: '$750', lat: 55.8858, lon: 37.7573 },
  { id: 'w30', title: 'Перспектива', src: ART_IMAGES[11], desc: 'Акрил, 2023', price: '$630', lat: 55.6058, lon: 37.4673 }
] }

const INITIAL_GALLERY = { id: 'gallery-1', name: 'Galerie Nevsky', avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Banana-and-orange.jpg/220px-Banana-and-orange.jpg', city: 'Санкт‑Петербург', tagline: 'Кураторские выставки молодых авторов', socials: { website: 'https://example.com', instagram: 'https://www.instagram.com/', email: 'hello@nevsky.gallery' }, portfolio: [ { id: 'ex1', title: 'Новая графика', src: ART_IMAGES[4], desc: 'Групповая выставка, 2024', price: '$1,200', lat: 59.9343, lon: 30.3351 }, { id: 'ex2', title: 'Свет и форма', src: ART_IMAGES[5], desc: 'Соло, 2025', price: '$950', lat: 59.9443, lon: 30.3451 } ] }

const INITIAL_EVENTS = [
  { id: 'e1', title: 'Open Call: Новая графика', host: 'Galerie Nevsky', deadline: '2025-11-30', location: 'Санкт‑Петербург', brief: 'Принимаем портфолио молодых авторов. 3–5 работ, PDF или ссылка.' },
  { id: 'e2', title: 'Резиденция: Зимний свет', host: 'Cube Art Space', deadline: '2026-01-15', location: 'Казань', brief: '4 недели резиденции, покрытие материалов. Нужен проект и резюме.' },
]

// Генерируем аватары локально
const generateAvatar = (name) => {
  const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500']
  const colorIndex = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  return { color: colors[colorIndex], initials }
}

const FRIENDS = [
  { id: 'f1', name: 'Galerie Nevsky', role: 'Галерея', city: 'СПб', ...generateAvatar('Galerie Nevsky') },
  { id: 'f2', name: 'Cube Art Space', role: 'Пространство', city: 'Казань', ...generateAvatar('Cube Art Space') },
  { id: 'f3', name: 'Kirill Volk', role: 'Дизайнер', city: 'Берлин', ...generateAvatar('Kirill Volk') },
  { id: 'f4', name: 'Maria Petrova', role: 'Художник', city: 'Москва', ...generateAvatar('Maria Petrova') },
  { id: 'f5', name: 'Alex Chen', role: 'Куратор', city: 'Токио', ...generateAvatar('Alex Chen') },
  { id: 'f6', name: 'Sofia Art', role: 'Галерея', city: 'Лондон', ...generateAvatar('Sofia Art') },
  { id: 'f7', name: 'David Kim', role: 'Фотограф', city: 'Сеул', ...generateAvatar('David Kim') },
  { id: 'f8', name: 'Elena Volkov', role: 'Скульптор', city: 'Прага', ...generateAvatar('Elena Volkov') },
  { id: 'f9', name: 'Modern Gallery', role: 'Галерея', city: 'Нью-Йорк', ...generateAvatar('Modern Gallery') },
  { id: 'f10', name: 'Tom Wilson', role: 'Художник', city: 'Париж', ...generateAvatar('Tom Wilson') },
  { id: 'f11', name: 'Anna Lee', role: 'Критик', city: 'Сингапур', ...generateAvatar('Anna Lee') },
  { id: 'f12', name: 'Creative Hub', role: 'Студия', city: 'Амстердам', ...generateAvatar('Creative Hub') },
  { id: 'f13', name: 'Max Brown', role: 'Художник', city: 'Барселона', ...generateAvatar('Max Brown') },
  { id: 'f14', name: 'Luna Gallery', role: 'Галерея', city: 'Рим', ...generateAvatar('Luna Gallery') },
  { id: 'f15', name: 'Ivan Petrov', role: 'Дизайнер', city: 'Минск', ...generateAvatar('Ivan Petrov') },
]

// Комментарии галереи (обновляются раз в день)
const GALLERY_COMMENTS = [
  {
    id: 1,
    author: 'Анна Кураторова',
    role: 'Куратор',
    avatar: generateAvatar('Анна Кураторова'),
    text: 'Отличная выставка современного искусства! Особенно впечатлила интерактивная инсталляция.',
    time: '2 часа назад',
    likes: 12
  },
  {
    id: 2,
    author: 'Михаил Коллекционер',
    role: 'Коллекционер',
    avatar: generateAvatar('Михаил Коллекционер'),
    text: 'Качество работ на высшем уровне. Рекомендую всем ценителям современного искусства.',
    time: '5 часов назад',
    likes: 8
  },
  {
    id: 3,
    author: 'Елена Художница',
    role: 'Художник',
    avatar: generateAvatar('Елена Художница'),
    text: 'Прекрасное пространство для экспозиции. Свет и архитектура идеально подходят для работ.',
    time: '1 день назад',
    likes: 15
  }
]

const mapCfg = { minLon: -10, maxLon: 160, minLat: 35, maxLat: 75, width: 900, height: 420 }
const project = (lon, lat) => ({
  x: ((lon - mapCfg.minLon) / (mapCfg.maxLon - mapCfg.minLon)) * mapCfg.width,
  y: (1 - (lat - mapCfg.minLat) / (mapCfg.maxLat - mapCfg.minLat)) * mapCfg.height,
})

const Field = ({ label, children }) => (
  <div className="space-y-1">
    <div className="text-sm text-gray-600">{label}</div>
    {children}
  </div>
)

const Badge = ({ children, onClick, active }) => (
  <button onClick={onClick} className={`px-3 py-1 rounded-full border text-sm transition hover:shadow-sm ${active ? 'bg-black text-white border-gray-900' : 'bg-white border-gray-300 text-gray-700'}`}>{children}</button>
)

const RoleLabel = ({ role }) => <span>{{ artist: 'Художник', designer: 'Дизайнер', gallery: 'Галерея', space: 'Пространство' }[role] || role}</span>

function ModalShell({ title, onClose, children }) {
  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm grid place-items-center p-4" onClick={onClose}>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }} className="bg-white rounded-3xl shadow-xl w-full max-w-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between p-4 border-b">
            <div className="font-semibold">{title}</div>
            <button onClick={onClose} className="rounded-full p-2 hover:bg-gray-100" aria-label="Закрыть">
              <X className="w-5 h-5" />
            </button>
          </div>
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  const [actor, setActor] = useState('artist')
  const [tab, setTab] = useState('home')
  const [query, setQuery] = useState('')
  const [homeView, setHomeView] = useState('people') // people | events | galleries | map | works
  const [showFilters, setShowFilters] = useState(false) // Скрыть/показать фильтры
  const allTags = Array.from(new Set(PEOPLE.flatMap((d) => d.tags)))
  const [activeTags, setActiveTags] = useState([])
  const [artist, setArtist] = useState(INITIAL_ARTIST)
  const [gallery, setGallery] = useState(INITIAL_GALLERY)
  const [events, setEvents] = useState(INITIAL_EVENTS)
  const [modal, setModal] = useState(null)
  const [showWizard, setShowWizard] = useState(false)
  const [showImport, setShowImport] = useState(false)
  const [editingWork, setEditingWork] = useState(null)
  const [selectedArtwork, setSelectedArtwork] = useState(null)
  const [selectedGallery, setSelectedGallery] = useState(null)
  const [editingAbout, setEditingAbout] = useState(null) // {kind:'artist'|'gallery', text:string}
  const [ruGalleries, setRuGalleries] = useState([])
  const [loadingRuGalleries, setLoadingRuGalleries] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const [notifications, setNotifications] = useState([
    { id:'n1', text:'Ваша заявка в «La Cour Intérieure» получена', read:false },
    { id:'n2', text:'Zoé Martin приняла запрос в друзья', read:false },
  ])
  const [isPreviewMode, setIsPreviewMode] = useState(false)
  const [currentEvent, setCurrentEvent] = useState(null) // Текущее создаваемое мероприятие
  const [eventFlowStep, setEventFlowStep] = useState(null) // 'create' | 'addPeople' | 'addArtworks' | 'selectVenue' | 'review'
  const [artworkSelectionMode, setArtworkSelectionMode] = useState(null) // null | { type: 'event', onComplete: (artworks) => void }
  const [tempSelectedArtworks, setTempSelectedArtworks] = useState([]) // Временно выбранные работы
  // Фильтры и сортировка
  const [showOnlineOnly, setShowOnlineOnly] = useState(false)
  const [priceSort, setPriceSort] = useState(null) // null | 'asc' | 'desc'
  const [dateSort, setDateSort] = useState(null) // null | 'newest' | 'oldest'
  const [showPortfolioEditor, setShowPortfolioEditor] = useState(false)

  const filteredPeople = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PEOPLE.filter((d) => {
      if (activeTags.length && !activeTags.every((t) => d.tags?.includes(t))) return false
      if (!q) return true
      const hay = [d.name, d.city, d.country, d.headline, ...(d.tags || [])].join(' ').toLowerCase()
      return hay.includes(q)
    })
  }, [query, activeTags])

  const filteredGalleries = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PEOPLE.filter((d) => d.role === 'gallery').filter((d) => {
      if (activeTags.length && !activeTags.every((t) => d.tags?.includes(t))) return false
      if (!q) return true
      const hay = [d.name, d.city, d.country, d.headline, ...(d.tags || [])].join(' ').toLowerCase()
      return hay.includes(q)
    })
  }, [query, activeTags])

  const filteredEventsHome = useMemo(() => {
    const k = query.trim().toLowerCase()
    return events.filter((e) => (e.title + e.host + e.location + e.brief).toLowerCase().includes(k))
  }, [query, events])

  // When user switches role, open corresponding portfolio directly
  useEffect(() => {
    if (actor === 'artist') setTab('artist')
    else if (actor === 'gallery') setTab('gallery')
  }, [actor])

  const homeWorks = useMemo(() => {
    const items = []
    for (const w of artist.portfolio || []) {
      if (!w.src) continue
      items.push({ 
        id: `a-${w.id}`, 
        title: w.title || 'Без названия',
        owner: { name: artist.name, role: 'artist', city: artist.city, online: Math.random() > 0.5 }, 
        src: w.src, 
        price: w.price,
        priceNum: w.price ? parseInt(w.price.replace(/[^0-9]/g, '')) : 0,
        createdAt: w.createdAt || new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)).getTime()
      })
    }
    for (const w of gallery.portfolio || []) {
      if (!w.src) continue
      items.push({ 
        id: `g-${w.id}`, 
        title: w.title || 'Без названия',
        owner: { name: gallery.name, role: 'gallery', city: gallery.city, online: Math.random() > 0.7 }, 
        src: w.src, 
        price: w.price,
        priceNum: w.price ? parseInt(w.price.replace(/[^0-9]/g, '')) : 0,
        createdAt: w.createdAt || new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)).getTime()
      })
    }
    
    // Фильтрация
    const q = query.trim().toLowerCase()
    let filtered = items.filter((it) => !q || (it.owner.name + it.owner.city + (it.price || '') + it.title).toLowerCase().includes(q))
    
    
    // Сортировка по цене
    if (priceSort === 'asc') {
      filtered.sort((a, b) => a.priceNum - b.priceNum)
    } else if (priceSort === 'desc') {
      filtered.sort((a, b) => b.priceNum - a.priceNum)
    }
    
    // Сортировка по дате
    if (dateSort === 'newest') {
      filtered.sort((a, b) => b.createdAt - a.createdAt)
    } else if (dateSort === 'oldest') {
      filtered.sort((a, b) => a.createdAt - b.createdAt)
    }
    
    return filtered
  }, [artist, gallery, query, showOnlineOnly, priceSort, dateSort])

  const mapItems = useMemo(() => {
    return [
      ...filteredPeople,
      ...ruGalleries.map((g) => ({ id: g.id, name: g.name, role: 'gallery', city: g.city || 'Россия', country: 'Россия', lat: g.lat, lon: g.lon }))
    ]
  }, [filteredPeople, ruGalleries])

  async function loadRUGalleries() {
    try {
      setLoadingRuGalleries(true)
      const query = `[out:json][timeout:25];area["ISO3166-1"="RU"][admin_level=2]->.ru;(node["tourism"="gallery"](area.ru);node["amenity"="arts_centre"](area.ru););out body;`;
      const res = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' }, body: new URLSearchParams({ data: query }) })
      const data = await res.json()
      const items = (data.elements || []).filter(el => el.lat && el.lon && el.tags && el.tags.name).slice(0, 500).map((el) => ({ id: `osm-${el.id}`, name: el.tags.name, lat: el.lat, lon: el.lon, city: el.tags['addr:city'] || '' }))
      setRuGalleries(items)
    } catch (e) {
      console.error('Overpass error', e)
    } finally {
      setLoadingRuGalleries(false)
    }
  }

  // Persistence
  useEffect(() => {
    const stored = localStorage.getItem('artsquare-state')
    if (stored) {
      try {
        const obj = JSON.parse(stored)
        if (obj.artist) setArtist(obj.artist)
        if (obj.gallery) setGallery(obj.gallery)
        if (obj.events) setEvents(obj.events)
      } catch {}
    }
  }, [])
  useEffect(() => {
    localStorage.setItem('artsquare-state', JSON.stringify({ artist, gallery, events }))
  }, [artist, gallery, events])

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-gray-50'}`}>
      <header className={`sticky top-0 z-40 backdrop-blur-lg border-b transition-all duration-300 ${isDarkMode ? 'bg-black/90 border-gray-800 shadow-2xl' : 'bg-white/90 border-gray-200 shadow-lg'}`}>
        <div className="mx-auto max-w-[95%] px-6 py-4 flex items-center gap-6">
          {/* Burger Menu */}
          <button 
            onClick={() => setModal({ type: 'burgerMenu' })}
            className={`p-3 rounded-xl transition-all duration-200 ${isDarkMode ? 'hover:bg-gray-800 text-white' : 'hover:bg-gray-100 text-gray-900'}`}
            aria-label="Меню"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>

          {/* Logo */}
          <button 
            onClick={() => { setTab('home'); setHomeView('works') }}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 rounded-xl bg-red-600 text-white grid place-items-center font-bold">A</div>
            <div className={`font-semibold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>ART.SQUARE</div>
          </button>
          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative group">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  tab === 'events'
                    ? 'Поиск событий...'
                    : tab === 'services'
                      ? 'Поиск сервисов...'
                      : tab === 'network'
                        ? 'Поиск друзей...'
                        : tab === 'about'
                          ? 'Поиск информации...'
                          : homeView === 'events'
                            ? 'Поиск событий...'
                            : homeView === 'galleries'
                              ? 'Поиск галерей...'
                              : homeView === 'works'
                                ? 'Поиск работ...'
                                : 'Поиск людей, городов, тегов...'
                }
                className={`w-full h-12 pl-5 pr-14 rounded-2xl border-2 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 group-hover:shadow-xl ${
                  isDarkMode 
                    ? 'bg-gray-900/50 border-gray-700 text-white placeholder-gray-400 backdrop-blur-sm' 
                    : 'bg-white/80 border-gray-200 text-gray-900 placeholder-gray-500 backdrop-blur-sm'
                }`}
              />
              <button className={`absolute right-1 top-1 h-10 w-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-105 shadow-lg ${
                isDarkMode 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}>
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>
          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            {/* Create/Editor Button */}
            <button 
              onClick={() => setShowPortfolioEditor(true)} 
              className={`px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-200 hover:scale-105 shadow-lg ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700' 
                  : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Создать
            </button>

            {/* Global Map */}
            <button 
              onClick={() => setModal({ type: 'worldMap' })}
              className={`relative p-3 rounded-xl transition-all duration-200 hover:scale-105 ${isDarkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
              title="Карта мира"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            {/* Language Switch */}
            <button 
              onClick={() => setModal({ type: 'languageSwitch' })}
              className={`relative p-3 rounded-xl transition-all duration-200 hover:scale-105 ${isDarkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
              title="Язык"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
            </button>

            {/* Notifications */}
            <button 
              onClick={() => setModal({ type:'notifications' })} 
              className={`relative p-2 rounded-full ${
                isDarkMode ? 'hover:bg-black' : 'hover:bg-gray-100'
              }`}
              aria-label="Уведомления"
            >
              <Bell className="w-6 h-6" />
              {notifications.some(n=>!n.read) && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-600 text-white text-xs grid place-items-center">
                  {notifications.filter(n=>!n.read).length}
                </span>
              )}
            </button>

            {/* User Avatar - переход в портфолио */}
            <button 
              onClick={() => setTab(actor === 'artist' ? 'artist' : 'gallery')}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm transition-all duration-200 hover:scale-110 hover:ring-2 hover:ring-offset-2 ${
                actor === 'artist' ? 'bg-blue-600 hover:ring-blue-400' : 'bg-purple-600 hover:ring-purple-400'
              }`}
              title="Перейти в портфолио"
            >
              {actor === 'artist' ? 'A' : 'G'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[95%] p-4">
        {(tab === 'home' || tab === 'map') && (
          <div className="space-y-4">
            {/* Плавающая кнопка фильтра */}
            <div className="fixed top-24 left-6 z-30">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-4 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-110 ${
                  isDarkMode 
                    ? 'bg-black/90 border border-gray-800 hover:bg-black/90' 
                    : 'bg-white/90 border border-gray-200 hover:bg-white'
                }`}
              >
                <Filter className={`w-6 h-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`} />
              </button>
            </div>

            {/* Ближайшие выставки - блок сверху */}
            <div className={`rounded-2xl border p-6 ${isDarkMode ? 'bg-transparent border-gray-800' : 'bg-transparent border-gray-200'}`}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Ближайшие выставки</h2>
                </div>
                <button className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                  Все выставки
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { 
                    id: 1, 
                    title: 'New Light 2025', 
                    gallery: 'Galerie Nevsky', 
                    deadline: '30 ноября', 
                    location: 'Санкт-Петербург', 
                    color: 'bg-blue-500',
                    image: ART_IMAGES[12],
                    ticketUrl: 'https://example.com/tickets/new-light-2025',
                    galleryUrl: '#gallery-nevsky'
                  },
                  { 
                    id: 2, 
                    title: 'Зимняя экспозиция', 
                    gallery: 'Galerie Nevsky', 
                    deadline: '15 декабря', 
                    location: 'Санкт-Петербург', 
                    color: 'bg-green-500',
                    image: ART_IMAGES[25],
                    ticketUrl: 'https://example.com/tickets/winter-expo',
                    galleryUrl: '#gallery-nevsky'
                  },
                  { 
                    id: 3, 
                    title: 'Cube Art Residency', 
                    gallery: 'Cube Art Space', 
                    deadline: 'Янв-фев 2026', 
                    location: 'Казань', 
                    color: 'bg-purple-500',
                    image: ART_IMAGES[7],
                    ticketUrl: 'https://example.com/tickets/cube-residency',
                    galleryUrl: '#cube-art-space'
                  },
                  { 
                    id: 4, 
                    title: 'Street Art Moscow', 
                    gallery: 'Modern Gallery', 
                    deadline: '20 января', 
                    location: 'Москва', 
                    color: 'bg-orange-500',
                    image: ART_IMAGES[13],
                    ticketUrl: 'https://example.com/tickets/street-art',
                    galleryUrl: '#modern-gallery'
                  },
                ].map(event => (
                  <div key={event.id} className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl ${isDarkMode ? 'bg-gray-900 border border-gray-700' : 'bg-white'} shadow-lg`}>
                    {/* Картинка */}
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img 
                        src={event.image} 
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                        alt={event.title}
                        onError={(e) => { e.target.src = ART_IMAGES[event.id % ART_IMAGES.length]; }}
                      />
                      {/* Постоянный затемняющий overlay для читаемости */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      {/* Дополнительный overlay при hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    
                    {/* Контент поверх картинки */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="text-white font-bold text-lg mb-2">{event.title}</div>
                      <div className="flex items-center gap-2 text-sm text-white/90 mb-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {event.location}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-white/90 mb-3">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        {event.gallery}
                      </div>
                    </div>

                    {/* Hover кнопки */}
                    <div className="absolute bottom-16 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <div className="flex gap-2">
                        <button 
                          onClick={(e) => { e.stopPropagation(); setModal({ type: 'buyTickets', event }); }}
                          className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                          </svg>
                          Купить билеты
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setModal({ type: 'galleryPreview', gallery: event.gallery }); }}
                          className="flex-1 bg-white/90 text-gray-900 py-2 px-3 rounded-lg text-sm font-medium hover:bg-white transition-colors flex items-center justify-center gap-2"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          В галерею
                        </button>
                      </div>
                    </div>

                    {/* Дата при hover */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="w-3 h-3 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      До {event.deadline}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Основной контент */}
            <div className="grid md:grid-cols-12 gap-4">
              {/* Боковая панель с фильтрами */}
              {showFilters && (
                <aside className="md:col-span-3 space-y-4">
                  <div className={`rounded-2xl border-2 p-6 shadow-lg transition-all duration-300 hover:shadow-xl ${isDarkMode ? 'bg-gray-900/50 border-gray-700 backdrop-blur-sm' : 'bg-white/80 border-gray-200 backdrop-blur-sm'}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <Filter className="w-4 h-4" />
                      <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Теги</div>
                    </div>
                <div className="flex flex-wrap gap-2">
                  {allTags.map((t) => (
                    <Badge key={t} onClick={() => setActiveTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))} active={activeTags.includes(t)}>
                      #{t}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className={`rounded-2xl border-2 p-6 shadow-lg transition-all duration-300 hover:shadow-xl ${isDarkMode ? 'bg-gray-900/50 border-gray-700 backdrop-blur-sm' : 'bg-white/80 border-gray-200 backdrop-blur-sm'}`}>
                <div className={`font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Новости</div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className={`mt-1 block w-1.5 h-1.5 rounded-full ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
                    <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>Открыт прием заявок на «New Light 2025» до 30 ноя.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className={`mt-1 block w-1.5 h-1.5 rounded-full ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
                    <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>Галерея «Nevsky» ищет авторов для зимней экспозиции.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className={`mt-1 block w-1.5 h-1.5 rounded-full ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
                    <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>Набор в резиденцию «Cube Art Space» (янв–фев 2026).</span>
                  </li>
                </ul>
              </div>
              <div className={`rounded-2xl border-2 p-6 shadow-lg transition-all duration-300 hover:shadow-xl ${isDarkMode ? 'bg-gray-900/50 border-gray-700 backdrop-blur-sm' : 'bg-white/80 border-gray-200 backdrop-blur-sm'}`}>
                <div className={`text-sm flex items-center gap-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  <Users className="w-4 h-4" /> Найдено: <b>{homeView === 'people' ? filteredPeople.length : homeView === 'galleries' ? filteredGalleries.length : filteredEventsHome.length}</b>
                </div>
              </div>

              <div className={`rounded-2xl border-2 p-6 space-y-3 shadow-lg transition-all duration-300 hover:shadow-xl ${isDarkMode ? 'bg-gray-900/50 border-gray-700 backdrop-blur-sm' : 'bg-white/80 border-gray-200 backdrop-blur-sm'}`}>
                <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Быстрые действия</div>
                {actor === 'artist' ? (
                  <>
                    <button onClick={() => setTab('artist')} className={`w-full px-3 py-2 rounded-xl transition-colors ${isDarkMode ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-black text-white hover:bg-black'}`}>Перейти в портфолио</button>
                    <button onClick={() => setTab('events')} className={`w-full px-3 py-2 rounded-xl border transition-colors ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'border-gray-300 hover:bg-gray-50'}`}>Откликнуться на событие</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => setTab('gallery')} className={`w-full px-3 py-2 rounded-xl transition-colors ${isDarkMode ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-black text-white hover:bg-black'}`}>Профиль галереи</button>
                    <button onClick={() => setModal({ type: 'openCall' })} className={`w-full px-3 py-2 rounded-xl border transition-colors ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'border-gray-300 hover:bg-gray-50'}`}>Разместить конкурс</button>
                  </>
                )}
              </div>
            </aside>
              )}
            <section className={`${showFilters ? 'md:col-span-9' : 'md:col-span-12'} space-y-4`}>
              {
                <>
                  {/* Основные кнопки навигации */}
                  <div className="flex gap-3 flex-wrap mb-4">
                    {[
                      { k: 'people', t: 'Люди' },
                      { k: 'works', t: 'Работы' },
                      { k: 'videos', t: 'Видео' },
                      { k: 'events', t: 'События' },
                      { k: 'galleries', t: 'Галереи' },
                      { k: 'map', t: 'Карта' },
                    ].map((x) => (
                      <button key={x.k} onClick={() => setHomeView(x.k)} className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 border ${homeView === x.k ? (isDarkMode ? 'bg-blue-600 text-white border-blue-600' : 'bg-blue-600 text-white border-blue-600') : (isDarkMode ? 'bg-transparent text-gray-300 hover:bg-gray-800 border-gray-700' : 'bg-transparent text-gray-700 hover:bg-gray-100 border-gray-300')}`}>{x.t}</button>
                    ))}
                  </div>

                  {/* Фильтры-чипы (менее круглые) */}
                  <div className="flex gap-2 flex-wrap mb-4">
                    {[
                      { id: 'all', label: 'Все' },
                      { id: 'painting', label: 'Живопись' },
                      { id: 'sculpture', label: 'Скульптура' },
                      { id: 'design', label: 'Дизайн' },
                      { id: 'visualization', label: 'Визуализация' },
                      { id: 'photography', label: 'Фотография' },
                      { id: 'digital', label: 'Цифровое искусство' },
                      { id: 'mixed', label: 'Смешанная техника' },
                    ].map((chip) => (
                      <button
                        key={chip.id}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                          chip.id === 'all'
                            ? isDarkMode
                              ? 'bg-red-600 text-white'
                              : 'bg-red-600 text-white'
                            : isDarkMode
                              ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                  {homeView === 'works' && (
                    <>

                      {/* Compact Horizontal Filters */}
                      <div className={`rounded-2xl border-2 shadow-lg p-6 mb-6 transition-all duration-300 hover:shadow-xl ${isDarkMode ? 'bg-gray-900/50 border-gray-700 backdrop-blur-sm' : 'bg-white/80 border-gray-200 backdrop-blur-sm'}`}>
                        <div className="flex flex-wrap items-end gap-3">
                          <div className="flex-1 min-w-0">
                            <label className={`block text-xs font-medium mb-1 transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Материал</label>
                            <select className={`w-full px-2 py-1.5 border rounded text-sm transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'}`}>
                              <option>Все материалы</option>
                              <option>Холст</option>
                              <option>Бумага</option>
                              <option>Металл</option>
                              <option>Дерево</option>
                              <option>Стекло</option>
                            </select>
                          </div>
                          <div className="flex-1 min-w-0">
                            <label className={`block text-xs font-medium mb-1 transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Размер</label>
                            <select className={`w-full px-2 py-1.5 border rounded text-sm transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'}`}>
                              <option>Любой размер</option>
                              <option>Малый (до 30см)</option>
                              <option>Средний (30-100см)</option>
                              <option>Большой (100см+)</option>
                            </select>
                          </div>
                          <div className="w-24">
                            <label className={`block text-xs font-medium mb-1 transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Цена от</label>
                            <input type="number" placeholder="0" className={`w-full px-2 py-1.5 border rounded text-sm transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-700 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'}`} />
                          </div>
                          <div className="w-24">
                            <label className={`block text-xs font-medium mb-1 transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Цена до</label>
                            <input type="number" placeholder="100000" className={`w-full px-2 py-1.5 border rounded text-sm transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-700 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <label className={`block text-xs font-medium mb-1 transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Сортировка по цене</label>
                            <select value={priceSort || ''} onChange={(e) => setPriceSort(e.target.value || null)} className={`w-full px-2 py-1.5 border rounded text-sm transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'}`}>
                              <option value="">Не важно</option>
                              <option value="asc">По возрастанию</option>
                              <option value="desc">По убыванию</option>
                            </select>
                          </div>
                          <div className="flex-1 min-w-0">
                            <label className={`block text-xs font-medium mb-1 transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>По дате добавления</label>
                            <select value={dateSort || ''} onChange={(e) => setDateSort(e.target.value || null)} className={`w-full px-2 py-1.5 border rounded text-sm transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'}`}>
                              <option value="">Не важно</option>
                              <option value="newest">Сначала новые</option>
                              <option value="oldest">Сначала старые</option>
                            </select>
                          </div>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => {
                                setPriceSort(null)
                                setDateSort(null)
                              }}
                              className="px-3 py-1.5 border text-gray-700 rounded text-sm hover:bg-gray-50"
                            >
                              Сбросить
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="p-4">
                        {/* Режим выбора работ */}
                        {artworkSelectionMode && (
                          <div className="mb-4 flex items-center justify-between bg-blue-50 border border-blue-200 rounded-lg p-3">
                            <div>
                              <div className="font-semibold text-blue-900">Режим выбора работ для мероприятия</div>
                              <div className="text-sm text-blue-700">Выбрано: {tempSelectedArtworks.length}</div>
                            </div>
                            <div className="flex gap-2">
                              <button 
                                onClick={() => {
                                  artworkSelectionMode.onComplete(tempSelectedArtworks)
                                  setArtworkSelectionMode(null)
                                  setTempSelectedArtworks([])
                                }}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                              >
                                Подтвердить выбор
                              </button>
                              <button 
                                onClick={() => {
                                  setArtworkSelectionMode(null)
                                  setTempSelectedArtworks([])
                                }}
                                className="px-4 py-2 border border-blue-300 text-blue-700 rounded-lg hover:bg-blue-100"
                              >
                                Отменить
                              </button>
                            </div>
                          </div>
                        )}
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
                  {homeWorks.map((w, index)=> {
                        // Разные пропорции для разнообразия
                        const aspectRatios = ['aspect-square', 'aspect-[4/3]', 'aspect-[3/4]', 'aspect-[16/9]', 'aspect-[9/16]']
                        const aspectRatio = aspectRatios[index % aspectRatios.length]
                        const isSelected = tempSelectedArtworks.find(a => a.id === w.id)
                        
                        return (
                        <div 
                          key={w.id} 
                          className={`overflow-hidden group relative cursor-pointer ${isSelected ? 'ring-4 ring-blue-500' : ''}`}
                          onClick={() => {
                            if (artworkSelectionMode) {
                              if (isSelected) {
                                setTempSelectedArtworks(tempSelectedArtworks.filter(a => a.id !== w.id))
                              } else {
                                setTempSelectedArtworks([...tempSelectedArtworks, w])
                              }
                            }
                          }}
                        >
                          <div className={`${aspectRatio} w-full`}>
                            <img src={w.src} className="w-full h-full object-cover" />
                          </div>
                          
                          {/* Checkbox для режима выбора */}
                          {artworkSelectionMode && (
                            <div className="absolute top-2 right-2 z-10">
                              <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center ${
                                isSelected ? 'bg-blue-600 border-blue-600' : 'bg-white/80 border-white'
                              }`}>
                                {isSelected && (
                                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                  </svg>
                                )}
                              </div>
                            </div>
                          )}
                          
                          {/* Hover overlay with text */}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2">
                            <div className="text-white">
                              {w.price && <div className="text-sm font-semibold">{w.price}</div>}
                              {w.title && <div className="text-xs font-medium leading-tight mb-1">{w.title}</div>}
                              <div className="flex items-center gap-1">
                                <div className={`w-3 h-3 ${w.owner.role === 'gallery' ? 'rounded-sm' : 'rounded-full'} bg-white/30 flex items-center justify-center`}>
                                  {w.owner.online && <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>}
                                </div>
                                <div className="text-xs text-white/90">{w.owner.name}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )})}
                    </div>
                      </div>
                    </>
                  )}

                  {homeView === 'people' && (
                    <div className="p-6">
                      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                        {filteredPeople.map((p) => (
                          <PersonCard key={p.id} item={p} onOpen={(it) => setModal({ type: 'profile', payload: it })} />
                        ))}
                      </div>
                    </div>
                  )}

                  {homeView === 'videos' && (
                    <div className="p-6">
                      <div className={`rounded-2xl border p-4 mb-6 transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-800' : 'bg-white'}`}>
                        <div className="flex items-center gap-3 mb-4">
                          <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Видео и фильмы</h3>
                        </div>
                        <div className="flex gap-2 flex-wrap mb-4">
                          {[
                            { id: 'all', label: 'Все' },
                            { id: 'vertical', label: 'Вертикальные' },
                            { id: 'horizontal', label: 'Горизонтальные' },
                            { id: 'stories', label: 'Сторисы' },
                            { id: 'tutorials', label: 'Туториалы' },
                            { id: 'documentary', label: 'Документальные' },
                          ].map((chip) => (
                            <button
                              key={chip.id}
                              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                                chip.id === 'all'
                                  ? isDarkMode
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-blue-600 text-white'
                                  : isDarkMode
                                    ? 'bg-black text-gray-300 hover:bg-black'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {chip.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Видео контент - смешанный */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Вертикальные видео (как Stories) */}
                        <div className={`rounded-2xl border-2 overflow-hidden transition-all duration-300 hover:shadow-xl ${isDarkMode ? 'bg-gray-900/50 border-gray-700 backdrop-blur-sm' : 'bg-white/80 border-gray-200 backdrop-blur-sm'}`}>
                          <div className="aspect-[9/16] relative">
                            <img 
                              src={ART_IMAGES[0]}
                              className="w-full h-full object-cover"
                              alt="Сторис художника"
                            />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                              <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z"/>
                                </svg>
                              </div>
                            </div>
                            <div className="absolute bottom-4 left-4 right-4">
                              <div className="text-white text-sm font-medium">Anna Petrova</div>
                              <div className="text-white/80 text-xs">Создание картины</div>
                            </div>
                          </div>
                        </div>

                        {/* Горизонтальные видео */}
                        <div className={`rounded-2xl border-2 overflow-hidden transition-all duration-300 hover:shadow-xl ${isDarkMode ? 'bg-gray-900/50 border-gray-700 backdrop-blur-sm' : 'bg-white/80 border-gray-200 backdrop-blur-sm'}`}>
                          <div className="aspect-video relative">
                            <img 
                              src={ART_IMAGES[7]}
                              className="w-full h-full object-cover"
                              alt="Туториал живописи"
                            />
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                                <svg className="w-8 h-8 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z"/>
                                </svg>
                              </div>
                            </div>
                            <div className="absolute bottom-4 left-4 right-4">
                              <div className={`text-white text-sm font-medium ${isDarkMode ? 'text-white' : 'text-white'}`}>Мастер-класс: Акриловая живопись</div>
                              <div className="text-white/80 text-xs">Kirill Volk • 12 мин</div>
                            </div>
                          </div>
                        </div>

                        {/* Еще вертикальный */}
                        <div className={`rounded-2xl border-2 overflow-hidden transition-all duration-300 hover:shadow-xl ${isDarkMode ? 'bg-gray-900/50 border-gray-700 backdrop-blur-sm' : 'bg-white/80 border-gray-200 backdrop-blur-sm'}`}>
                          <div className="aspect-[9/16] relative">
                            <img 
                              src={ART_IMAGES[8]}
                              className="w-full h-full object-cover"
                              alt="Сторис галереи"
                            />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                              <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z"/>
                                </svg>
                              </div>
                            </div>
                            <div className="absolute bottom-4 left-4 right-4">
                              <div className="text-white text-sm font-medium">Galerie Nevsky</div>
                              <div className="text-white/80 text-xs">Подготовка к выставке</div>
                            </div>
                          </div>
                        </div>

                        {/* Горизонтальный документальный */}
                        <div className={`rounded-2xl border-2 overflow-hidden transition-all duration-300 hover:shadow-xl ${isDarkMode ? 'bg-gray-900/50 border-gray-700 backdrop-blur-sm' : 'bg-white/80 border-gray-200 backdrop-blur-sm'}`}>
                          <div className="aspect-video relative">
                            <img 
                              src={ART_IMAGES[9]}
                              className="w-full h-full object-cover"
                              alt="Документальный фильм"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                                <svg className="w-8 h-8 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z"/>
                                </svg>
                              </div>
                            </div>
                            <div className="absolute bottom-4 left-4 right-4">
                              <div className="text-white text-sm font-medium">Искусство улиц</div>
                              <div className="text-white/80 text-xs">Документальный фильм • 45 мин</div>
                            </div>
                          </div>
                        </div>

                        {/* Еще вертикальный сторис */}
                        <div className={`rounded-2xl border-2 overflow-hidden transition-all duration-300 hover:shadow-xl ${isDarkMode ? 'bg-gray-900/50 border-gray-700 backdrop-blur-sm' : 'bg-white/80 border-gray-200 backdrop-blur-sm'}`}>
                          <div className="aspect-[9/16] relative">
                            <img 
                              src={ART_IMAGES[13]}
                              className="w-full h-full object-cover"
                              alt="Сторис процесса"
                            />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                              <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z"/>
                                </svg>
                              </div>
                            </div>
                            <div className="absolute bottom-4 left-4 right-4">
                              <div className="text-white text-sm font-medium">Cube Art Space</div>
                              <div className="text-white/80 text-xs">За кулисами резиденции</div>
                            </div>
                          </div>
                        </div>

                        {/* Последний горизонтальный */}
                        <div className={`rounded-2xl border-2 overflow-hidden transition-all duration-300 hover:shadow-xl ${isDarkMode ? 'bg-gray-900/50 border-gray-700 backdrop-blur-sm' : 'bg-white/80 border-gray-200 backdrop-blur-sm'}`}>
                          <div className="aspect-video relative">
                            <img 
                              src={ART_IMAGES[19]}
                              className="w-full h-full object-cover"
                              alt="Интервью с художником"
                            />
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                                <svg className="w-8 h-8 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z"/>
                                </svg>
                              </div>
                            </div>
                            <div className="absolute bottom-4 left-4 right-4">
                              <div className="text-white text-sm font-medium">Интервью с художником</div>
                              <div className="text-white/80 text-xs">Творческий процесс • 8 мин</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {homeView === 'galleries' && (
                    <div className="p-6">
                      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                        {filteredGalleries.map((g) => (
                          <PersonCard key={g.id} item={g} onOpen={(it) => setSelectedGallery(it)} />
                        ))}
                      </div>
                    </div>
                  )}

                  {homeView === 'events' && (
                    <div className="bg-white p-6 shadow-lg rounded-2xl">
                      <div className="space-y-4">
                        {filteredEventsHome.map((e) => (
                          <div key={e.id} className="rounded-2xl border shadow-lg hover:shadow-xl transition-shadow p-5">
                            <div className="flex items-center justify-between gap-4">
                              <div>
                                <div className="text-sm text-gray-600">{e.host} • {e.location}</div>
                                <div className="text-lg font-semibold text-gray-900">{e.title}</div>
                                <div className="text-sm text-gray-600 flex items-center gap-2 mt-1"><Calendar className="w-4 h-4" /> Дедлайн: {e.deadline}</div>
                              </div>
                              <button onClick={() => setModal({ type: 'apply', payload: { ev: e, artist } })} className="px-4 py-2 rounded-xl bg-black text-white hover:bg-black transition-colors">Откликнуться</button>
                            </div>
                            <p className="text-gray-700 mt-3 line-clamp-2">{e.brief}</p>
                          </div>
                        ))}
                        {filteredEventsHome.length === 0 && (
                          <div className="text-center text-gray-500">Событий не найдено</div>
                        )}
                      </div>
                    </div>
                  )}

                  {homeView === 'map' && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <button onClick={loadRUGalleries} className="px-3 py-2 border text-sm">Добавить галереи РФ (OSM)</button>
                        {loadingRuGalleries && <div className="text-sm text-gray-500">Загрузка...</div>}
                        <button onClick={()=> window.__artsquare_toggleTheme && window.__artsquare_toggleTheme()} className="ml-auto px-3 py-2 border text-sm">Тёмная тема</button>
                      </div>
                      <MapView items={mapItems} onPick={(it) => setModal({ type: 'profile', payload: it })} />
                    </div>
                  )}
                </>
              }
            </section>
            </div>
          </div>
        )}

        {tab === 'artist' && (
          <div className="md:col-span-12 w-full">
            <ArtistPage artist={artist} setArtist={setArtist} onEditLinks={() => setModal({ type: 'editLinksArtist' })} onAddWork={() => setModal({ type: 'addWorkArtist' })} isDarkMode={isDarkMode} isMusicPlaying={isMusicPlaying} setIsMusicPlaying={setIsMusicPlaying} isPreviewMode={isPreviewMode} setIsPreviewMode={setIsPreviewMode} setModal={setModal} />
          </div>
        )}

        {tab === 'gallery' && (
          <div className="md:col-span-12 w-full">
            <GalleryPage gallery={gallery} setGallery={setGallery} onEditLinks={() => setModal({ type: 'editLinksGallery' })} onAddWork={() => setModal({ type: 'addWorkGallery' })} onCreateEvent={() => setModal({ type: 'createEvent' })} isPreviewMode={isPreviewMode} setIsPreviewMode={setIsPreviewMode} isDarkMode={isDarkMode} />
          </div>
        )}

        {tab === 'events' && (
          <div className="md:col-span-12 w-full">
            <EventsPage events={events} onApply={(ev) => setModal({ type: 'apply', payload: { ev, artist } })} />
          </div>
        )}

        {tab === 'network' && (
          <div className="md:col-span-12 w-full">
            <NetworkPage onMessage={(who) => setModal({ type: 'message', payload: who })} />
          </div>
        )}

        {selectedArtwork && (
          <div className="md:col-span-12 w-full">
            <ArtworkDetailPage artwork={selectedArtwork} onBack={() => setSelectedArtwork(null)} />
          </div>
        )}

        {selectedGallery && (
          <div className="md:col-span-12 w-full">
            <GalleryDetailPage gallery={selectedGallery} onBack={() => setSelectedGallery(null)} />
          </div>
        )}

        {tab === 'services' && (
          <div className="md:col-span-12 w-full space-y-6">
            {/* Hero Section */}
            <div className={`text-center py-12 rounded-2xl border transition-colors duration-300 ${isDarkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-800' : 'bg-gradient-to-br from-gray-50 to-white'}`}>
              <h1 className={`text-4xl font-bold mb-4 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Профессиональные сервисы для художников</h1>
              <p className={`text-xl max-w-3xl mx-auto transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Все необходимые инструменты для защиты, продвижения и монетизации вашего творчества
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Insurance Service */}
              <div className={`p-6 border-2 rounded-2xl transition-all hover:shadow-xl cursor-pointer ${isDarkMode ? 'bg-gray-900/50 border-gray-700 hover:border-blue-500 backdrop-blur-sm' : 'bg-white/80 hover:border-blue-500 backdrop-blur-sm'}`}>
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Страхование работ</h3>
                <p className={`mb-4 text-sm transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Защитите свои произведения от повреждений, кражи и утраты во время транспортировки и выставок
                </p>
                <ul className={`space-y-2 text-sm mb-4 transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Страхование до $1M
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Международная доставка
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Быстрые выплаты
                  </li>
                </ul>
                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Оформить
                </button>
              </div>

              {/* Documentation Service */}
              <div className={`p-6 border-2 rounded-2xl transition-all hover:shadow-xl cursor-pointer ${isDarkMode ? 'bg-gray-900/50 border-gray-700 hover:border-purple-500 backdrop-blur-sm' : 'bg-white/80 hover:border-purple-500 backdrop-blur-sm'}`}>
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Создание документов</h3>
                <p className={`mb-4 text-sm transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Сертификаты подлинности, договоры купли-продажи, NFT-токены для ваших работ
                </p>
                <ul className={`space-y-2 text-sm mb-4 transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Сертификаты с QR-кодом
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Юридические договоры
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    NFT-минтинг
                  </li>
                </ul>
                <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                  Создать документ
                </button>
              </div>

              {/* Export to Platforms */}
              <div className={`p-6 border-2 rounded-2xl transition-all hover:shadow-xl cursor-pointer ${isDarkMode ? 'bg-gray-900/50 border-gray-700 hover:border-green-500 backdrop-blur-sm' : 'bg-white/80 hover:border-green-500 backdrop-blur-sm'}`}>
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Экспорт на платформы</h3>
                <p className={`mb-4 text-sm transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Автоматическая публикация работ на ведущие арт-маркетплейсы и галереи
                </p>
                <ul className={`space-y-2 text-sm mb-4 transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Artsy, Saatchi Art
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    OpenSea, Foundation
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Единое управление
                  </li>
                </ul>
                <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  Подключить
                </button>
              </div>

              {/* Legal Services */}
              <div className={`p-6 border-2 rounded-2xl transition-all hover:shadow-xl cursor-pointer ${isDarkMode ? 'bg-gray-900/50 border-gray-700 hover:border-orange-500 backdrop-blur-sm' : 'bg-white/80 hover:border-orange-500 backdrop-blur-sm'}`}>
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                </div>
                <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Юридическая защита</h3>
                <p className={`mb-4 text-sm transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Защита авторских прав, патенты, консультации по интеллектуальной собственности
                </p>
                <ul className={`space-y-2 text-sm mb-4 transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Регистрация авторских прав
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Патентование
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Юридические консультации
                  </li>
                </ul>
                <button className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                  Узнать больше
                </button>
              </div>
            </div>

            {/* Marketplace Integration */}
            <div className={`rounded-2xl border-2 shadow-xl p-8 transition-all duration-300 hover:shadow-2xl ${isDarkMode ? 'bg-gray-900/50 border-gray-700 backdrop-blur-sm' : 'bg-white/80 border-gray-200 backdrop-blur-sm'}`}>
              <h2 className={`text-2xl font-bold mb-4 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Интеграция с маркетплейсами</h2>
              <p className={`mb-6 transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Подключите свой профиль к ведущим арт-платформам и управляйте всеми продажами из одного места
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {['Artsy', 'Saatchi Art', 'Artnet', 'OpenSea', 'Foundation', 'SuperRare'].map((platform) => (
                  <div key={platform} className={`p-4 border rounded-xl text-center transition-all hover:shadow-md cursor-pointer ${isDarkMode ? 'border-gray-800 hover:border-purple-500' : 'hover:border-purple-500'}`}>
                    <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg"></div>
                    <div className={`text-sm font-medium transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{platform}</div>
                  </div>
                ))}
              </div>
              <button className={`mt-6 w-full md:w-auto px-6 py-3 rounded-xl font-medium transition-colors ${isDarkMode ? 'bg-purple-600 text-white hover:bg-purple-700' : 'bg-purple-600 text-white hover:bg-purple-700'}`}>
                Подключить все платформы
              </button>
            </div>
          </div>
        )}

        {tab === 'about' && (
          <div className="md:col-span-12 w-full space-y-8">
            {/* Hero Section */}
            <div className="text-center py-12 bg-gradient-to-br from-gray-50 to-white rounded-2xl border">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">О ArtSquare</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Платформа для художников, галерей и арт-пространств. Создавайте портфолио, 
                находите выставки, продавайте работы и стройте профессиональные связи в мире искусства.
              </p>
            </div>

            {/* Statistics */}
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl border shadow-lg p-6 text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">2,500+</div>
                <div className="text-gray-600">Активных художников</div>
              </div>
              <div className="bg-white rounded-2xl border shadow-lg p-6 text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">150+</div>
                <div className="text-gray-600">Галерей и пространств</div>
              </div>
              <div className="bg-white rounded-2xl border shadow-lg p-6 text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">8,000+</div>
                <div className="text-gray-600">Работ в каталоге</div>
              </div>
              <div className="bg-white rounded-2xl border shadow-lg p-6 text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
                <div className="text-gray-600">Выставок и событий</div>
              </div>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl border shadow-lg p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Для художников</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-blue-500 rounded-full"></span>Создание профессионального портфолио</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-blue-500 rounded-full"></span>Поиск выставок и конкурсов</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-blue-500 rounded-full"></span>Продажа работ онлайн</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-blue-500 rounded-full"></span>Связи с галереями</li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl border shadow-lg p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Для галерей</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-green-500 rounded-full"></span>Поиск талантливых художников</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-green-500 rounded-full"></span>Размещение открытых конкурсов</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-green-500 rounded-full"></span>Управление выставками</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 bg-green-500 rounded-full"></span>Маркетинг и продвижение</li>
                </ul>
              </div>
            </div>

            {/* New Collection Section */}
            <div className="bg-white rounded-2xl border shadow-lg p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Новая подборка: Современная фотография</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <div className="aspect-[4/5] bg-gray-100 rounded-xl overflow-hidden">
                    <img src="https://via.placeholder.com/300x400?text=Фото1" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Портретная серия</div>
                    <div className="text-sm text-gray-600">Анна Петрова</div>
                    <div className="text-lg font-semibold text-gray-900 mt-1">$1,200</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="aspect-[4/5] bg-gray-100 rounded-xl overflow-hidden">
                    <img src="https://via.placeholder.com/300x400?text=Фото2" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Уличная фотография</div>
                    <div className="text-sm text-gray-600">Михаил Козлов</div>
                    <div className="text-lg font-semibold text-gray-900 mt-1">$800</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="aspect-[4/5] bg-gray-100 rounded-xl overflow-hidden">
                    <img src="https://via.placeholder.com/300x400?text=Фото3" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Концептуальная серия</div>
                    <div className="text-sm text-gray-600">Елена Волкова</div>
                    <div className="text-lg font-semibold text-gray-900 mt-1">$1,500</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="mx-auto max-w-7xl p-6 text-center text-xs text-gray-500">ArtSquareMinimalism3 · Главная · Карта · Профили · События · Друзья</footer>

      {modal && (
        <>
          {modal.type === 'profile' && (
            <ModalShell title="Просмотр профиля" onClose={() => setModal(null)}>
              <ProfilePreview item={modal.payload} />
            </ModalShell>
          )}

          {modal.type === 'addWorkArtist' && (
            <ModalShell title="Добавить работу (Художник)" onClose={() => setModal(null)}>
              <AddWorkForm onSave={(w) => { setArtist((a) => ({ ...a, portfolio: [{ id: `w${Date.now()}`, ...w }, ...a.portfolio] })); setModal(null) }} />
            </ModalShell>
          )}

          {modal.type === 'editLinksArtist' && (
            <ModalShell title="Ссылки художника" onClose={() => setModal(null)}>
              <EditLinksForm current={artist.socials} onSave={(vals) => { setArtist((a) => ({ ...a, socials: vals })); setModal(null) }} />
            </ModalShell>
          )}

          {modal.type === 'addWorkGallery' && (
            <ModalShell title="Добавить кейс (Галерея)" onClose={() => setModal(null)}>
              <AddWorkForm onSave={(w) => { setGallery((g) => ({ ...g, portfolio: [{ id: `ex${Date.now()}`, ...w }, ...g.portfolio] })); setModal(null) }} />
            </ModalShell>
          )}

          {modal.type === 'editLinksGallery' && (
            <ModalShell title="Ссылки галереи" onClose={() => setModal(null)}>
              <EditLinksForm current={gallery.socials} onSave={(vals) => { setGallery((g) => ({ ...g, socials: vals })); setModal(null) }} />
            </ModalShell>
          )}

          {modal.type === 'addSocialLink' && (
            <ModalShell title={`Подключить ${modal.platform}`} onClose={() => setModal(null)}>
              <div className="p-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">URL профиля</label>
                  <input
                    type="url"
                    placeholder={`https://${modal.platform}.com/your-username`}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Описание (необязательно)</label>
                  <textarea
                    placeholder="Краткое описание профиля..."
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="3"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setModal(null)}
                    className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Отмена
                  </button>
                  <button
                    onClick={() => {
                      // Здесь будет логика сохранения ссылки
                      setModal(null);
                    }}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Подключить
                  </button>
                </div>
              </div>
            </ModalShell>
          )}

          {modal.type === 'createStory' && (
            <ModalShell title="Создать историю" onClose={() => setModal(null)}>
              <div className="p-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Заголовок</label>
                  <input
                    type="text"
                    placeholder="Название истории..."
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Описание</label>
                  <textarea
                    placeholder="Описание истории..."
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="4"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Изображение</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <svg className="w-12 h-12 mx-auto text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-gray-500">Перетащите изображение или нажмите для выбора</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setModal(null)}
                    className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Отмена
                  </button>
                  <button
                    onClick={() => {
                      // Здесь будет логика создания истории
                      setModal(null);
                    }}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Создать историю
                  </button>
                </div>
              </div>
            </ModalShell>
          )}

          {modal.type === 'createEvent' && (
            <ModalShell title="Создать мероприятие" onClose={() => setModal(null)}>
              <EventFlowManager 
                gallery={gallery} 
                onClose={() => setModal(null)}
                onComplete={(eventData) => { 
                  setEvents((evts) => [eventData, ...evts]); 
                  setModal(null);
                }} 
                setNotifications={setNotifications}
                setTab={setTab}
                setHomeView={setHomeView}
                setArtworkSelectionMode={setArtworkSelectionMode}
                setTempSelectedArtworks={setTempSelectedArtworks}
                setModal={setModal}
              />
            </ModalShell>
          )}

          {modal.type === 'createEventArtist' && (
            <ModalShell title="Создать мероприятие художника" onClose={() => setModal(null)}>
              <ArtistEventForm 
                artist={artist}
                onClose={() => setModal(null)}
                onComplete={(eventData) => { 
                  setEvents((evts) => [eventData, ...evts]); 
                  setModal(null);
                  setNotifications(prev => [...prev, {
                    id: `notif-${Date.now()}`,
                    type: 'event',
                    title: 'Мероприятие создано!',
                    body: `"${eventData.title}" добавлено в календарь`,
                    time: 'Только что',
                    read: false
                  }]);
                }} 
              />
            </ModalShell>
          )}

          {modal.type === 'viewPost' && modal.post && (
            <ModalShell title="" onClose={() => setModal(null)}>
              <div className="max-w-2xl">
                {/* Post Image */}
                <div className="aspect-square w-full max-h-[60vh] overflow-hidden rounded-xl mb-4">
                  <img 
                    src={modal.post.src} 
                    alt={modal.post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Post Info */}
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src={artist?.avatar || ART_IMAGES[0]} 
                    alt="avatar"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{artist?.name || 'Anna Petrova'}</div>
                    <div className="text-sm text-gray-500">{modal.post.time}</div>
                  </div>
                </div>
                
                {/* Post Title & Description */}
                <h3 className="text-xl font-bold mb-2">{modal.post.icon} {modal.post.title}</h3>
                <p className="text-gray-600 mb-4">{modal.post.desc}</p>
                
                {/* Actions */}
                <div className="flex items-center gap-4 pt-4 border-t">
                  <button className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors">
                    <Heart className="w-6 h-6" /> 124
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-6 h-6" /> 18
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 hover:text-green-500 transition-colors">
                    <Share2 className="w-6 h-6" /> Поделиться
                  </button>
                </div>
              </div>
            </ModalShell>
          )}

          {modal.type === 'viewStory' && modal.story && (
            <div className="fixed inset-0 bg-black z-50 flex items-center justify-center" onClick={() => setModal(null)}>
              <button 
                onClick={() => setModal(null)}
                className="absolute top-4 right-4 text-white hover:text-gray-300 z-50"
              >
                <X className="w-8 h-8" />
              </button>
              
              {/* Story Progress Bar */}
              <div className="absolute top-4 left-4 right-16 flex gap-1">
                {[1, 2, 3, 4].map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-1 flex-1 rounded-full ${i <= (modal.story.id - 1) ? 'bg-white' : 'bg-white/30'}`}
                  />
                ))}
              </div>
              
              {/* Story Header */}
              <div className="absolute top-10 left-4 flex items-center gap-3">
                <img 
                  src={artist?.avatar || ART_IMAGES[0]} 
                  alt="avatar"
                  className="w-10 h-10 rounded-full object-cover border-2 border-white"
                />
                <div>
                  <div className="font-semibold text-white">{artist?.name || 'Anna Petrova'}</div>
                  <div className="text-sm text-white/70">{modal.story.time}</div>
                </div>
              </div>
              
              {/* Story Image */}
              <img 
                src={modal.story.src}
                alt={modal.story.title}
                className="max-h-[80vh] max-w-[90vw] object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
              
              {/* Story Info */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                <div className="text-3xl mb-2">{modal.story.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-1">{modal.story.title}</h3>
                <p className="text-white/80">{modal.story.desc}</p>
              </div>
              
              {/* Navigation Arrows */}
              <button 
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white p-2"
                onClick={(e) => { e.stopPropagation(); }}
              >
                <ArrowLeft className="w-8 h-8" />
              </button>
            </div>
          )}

          {modal.type === 'manageEvent' && (
            <ModalShell title={`Управление: ${modal.payload.title}`} onClose={() => setModal(null)}>
              <ManageEventForm event={modal.payload} onClose={() => setModal(null)} />
            </ModalShell>
          )}

          {modal.type === 'openCall' && (
            <ModalShell title="Разместить конкурс / open call (Галерея)" onClose={() => setModal(null)}>
              <OpenCallForm onSave={(oc) => { setEvents((evts) => [{ id: `e${Date.now()}`, ...oc }, ...evts]); setTab('events'); setModal(null) }} defaults={{ host: gallery.name, location: gallery.city }} />
            </ModalShell>
          )}

          {modal.type === 'apply' && (
            <ModalShell title="Подача заявки" onClose={() => setModal(null)}>
              <ApplyForm eventItem={modal.payload.ev} artist={modal.payload.artist} onDone={() => setModal(null)} />
            </ModalShell>
          )}

          {modal.type === 'message' && (
            <ModalShell title={`Сообщение: ${modal.payload.name}`} onClose={() => setModal(null)}>
              <MessageForm who={modal.payload} onDone={() => setModal(null)} />
            </ModalShell>
          )}

          {modal.type === 'burgerMenu' && (
            <>
              {/* Overlay */}
              <div 
                className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
                onClick={() => setModal(null)}
              />
              
              {/* Sidebar */}
              <div className={`fixed top-0 left-0 h-full w-64 z-50 shadow-2xl transform transition-transform duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
                <div className="flex flex-col h-full">
                  {/* Header */}
                  <div className={`flex items-center justify-between p-4 border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
                    <button onClick={() => { setTab('home'); setHomeView('works') }} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                      <div className="w-8 h-8 rounded-xl bg-red-600 text-white grid place-items-center font-bold">A</div>
                      <div className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>ART.SQUARE</div>
                    </button>
                    <button onClick={() => setModal(null)} className={`p-2 rounded-full ${isDarkMode ? 'hover:bg-black' : 'hover:bg-gray-100'}`}>
                      <svg className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  
                  {/* Navigation */}
                  <nav className="flex-1 overflow-y-auto p-2">
                    {[
                      { k: 'home', t: 'Главная' },
                      { k: 'events', t: 'События' },
                      { k: 'services', t: 'Сервисы' },
                      { k: 'network', t: 'Друзья' },
                      { k: 'about', t: 'О нас' },
                    ].map((x) => (
                      <button 
                        key={x.k} 
                        onClick={() => { setTab(x.k); setModal(null) }} 
                        className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors mb-1 ${
                          tab === x.k 
                            ? isDarkMode 
                              ? 'bg-black text-white' 
                              : 'bg-gray-100 text-gray-900'
                            : isDarkMode 
                              ? 'text-gray-300 hover:bg-black' 
                              : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {x.t}
                      </button>
                    ))}
                  </nav>
                  
                  {/* Bottom Section */}
                  <div className={`p-4 border-t space-y-3 ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => { setActor('artist'); setModal(null) }}
                        className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          actor === 'artist' 
                            ? 'bg-blue-600 text-white' 
                            : isDarkMode 
                              ? 'bg-black text-gray-300 hover:bg-black' 
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Художник
                      </button>
                      <button 
                        onClick={() => { setActor('gallery'); setModal(null) }}
                        className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          actor === 'gallery' 
                            ? 'bg-purple-600 text-white' 
                            : isDarkMode 
                              ? 'bg-black text-gray-300 hover:bg-black' 
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Галерея
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => { setIsDarkMode(!isDarkMode); setModal(null) }}
                      className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isDarkMode 
                          ? 'bg-black text-white hover:bg-black' 
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {isDarkMode ? 'Светлая тема' : 'Темная тема'}
                    </button>
                    
                    <button 
                      onClick={() => { setShowWizard(true); setModal(null) }}
                      className="w-full px-4 py-2 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition-colors"
                    >
                      Регистрация
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {modal.type === 'notifications' && (
            <ModalShell title="Уведомления" onClose={() => setModal(null)}>
              <div className="p-4 space-y-3">
                {notifications.map((n)=> (
                  <div key={n.id} className={`border rounded-xl p-3 ${n.read? 'bg-white' : 'bg-yellow-50'}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="text-sm font-medium">{n.text}</div>
                        {(n.type === 'event_invite' || n.type === 'artwork_added') && n.galleryName && (
                          <div className="text-xs text-gray-500 mt-1">От: {n.galleryName}</div>
                        )}
                      </div>
                      {!n.read && (
                        <button 
                          onClick={()=> setNotifications((arr)=> arr.map(x=> x.id===n.id? { ...x, read:true }: x))} 
                          className="text-xs px-2 py-1 rounded-lg border ml-2"
                        >
                          Прочитано
                        </button>
                      )}
                    </div>
                    {(n.type === 'event_invite' || n.type === 'artwork_added') && (
                      <div className="flex gap-2 mt-2">
                        <button 
                          onClick={() => setModal({ type: 'messages' })}
                          className="flex-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs hover:bg-blue-700 flex items-center justify-center gap-1"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                          Связаться с куратором
                        </button>
                        <button className="px-3 py-1.5 border rounded-lg text-xs hover:bg-gray-50">
                          Посмотреть событие
                        </button>
                      </div>
                    )}
                  </div>
                ))}
                {notifications.length===0 && <div className="text-sm text-gray-500 text-center py-4">Нет уведомлений</div>}
              </div>
            </ModalShell>
          )}

          {modal.type === 'worldMap' && (
            <ModalShell title="Карта мира - Художники и галереи" onClose={() => setModal(null)}>
              <div className="p-4">
                <div className="flex gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Художники</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">Галереи</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Уличное искусство</span>
                  </div>
                </div>
                
                {/* Mock World Map */}
                <div className="relative bg-gray-100 rounded-lg h-96 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <svg className="w-32 h-32 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-gray-600 font-medium">Интерактивная карта мира</p>
                      <p className="text-sm text-gray-500">Кликните на точку для просмотра художника или галереи</p>
                    </div>
                  </div>
                  
                  {/* Mock artists around the world */}
                  <div className="absolute top-20 left-32 w-3 h-3 bg-blue-500 rounded-full cursor-pointer hover:scale-150 transition-transform" title="Anna Petrova - Москва"></div>
                  <div className="absolute top-24 left-28 w-3 h-3 bg-purple-500 rounded-full cursor-pointer hover:scale-150 transition-transform" title="Galerie Nevsky - СПб"></div>
                  <div className="absolute top-16 left-40 w-3 h-3 bg-green-500 rounded-full cursor-pointer hover:scale-150 transition-transform" title="Street Art - Москва"></div>
                  <div className="absolute top-32 left-25 w-3 h-3 bg-blue-500 rounded-full cursor-pointer hover:scale-150 transition-transform" title="Cube Art Space - Казань"></div>
                  
                  {/* Europe */}
                  <div className="absolute top-20 left-20 w-3 h-3 bg-blue-500 rounded-full cursor-pointer hover:scale-150 transition-transform" title="Kirill Volk - Берлин"></div>
                  <div className="absolute top-24 left-18 w-3 h-3 bg-purple-500 rounded-full cursor-pointer hover:scale-150 transition-transform" title="Gallery Modern - Париж"></div>
                  
                  {/* USA */}
                  <div className="absolute top-28 left-8 w-3 h-3 bg-blue-500 rounded-full cursor-pointer hover:scale-150 transition-transform" title="John Artist - NYC"></div>
                  <div className="absolute top-32 left-12 w-3 h-3 bg-green-500 rounded-full cursor-pointer hover:scale-150 transition-transform" title="Street Art - LA"></div>
                </div>
                
                <div className="mt-4 text-sm text-gray-600">
                  <p>🌍 <strong>Исследуйте искусство по всему миру:</strong></p>
                  <ul className="mt-2 space-y-1 ml-4">
                    <li>• Кликайте на точки для быстрого просмотра</li>
                    <li>• Переходите к профилям художников и галерей</li>
                    <li>• Находите уличное искусство в вашем городе</li>
                    <li>• Связывайтесь с художниками напрямую</li>
                  </ul>
                </div>
              </div>
            </ModalShell>
          )}

          {modal.type === 'languageSwitch' && (
            <ModalShell title="Выбор языка" onClose={() => setModal(null)}>
              <div className="p-4">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
                    { code: 'en', name: 'English', flag: '🇺🇸' },
                    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
                    { code: 'fr', name: 'Français', flag: '🇫🇷' },
                    { code: 'es', name: 'Español', flag: '🇪🇸' },
                    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
                    { code: 'zh', name: '中文', flag: '🇨🇳' },
                    { code: 'ja', name: '日本語', flag: '🇯🇵' },
                  ].map(lang => (
                    <button
                      key={lang.code}
                      className="p-3 border rounded-lg hover:bg-gray-50 transition-colors text-left"
                      onClick={() => {
                        // Language switch logic here
                        setModal(null)
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{lang.flag}</span>
                        <span className="font-medium">{lang.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </ModalShell>
          )}

          {modal.type === 'reorderBlocks' && (
            <ModalShell title="Перестановка блоков" onClose={() => setModal(null)}>
              <div className="p-4">
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 mb-4">Перетащите блоки для изменения их порядка:</p>
                  
                  {[
                    { id: 'instagram', name: 'Instagram', icon: '📱' },
                    { id: 'video', name: 'Видео', icon: '🎥' },
                    { id: 'portfolio', name: 'Портфолио', icon: '🖼️' },
                    { id: 'map', name: 'Карта работ', icon: '🗺️' },
                  ].map((block, index) => (
                    <div key={block.id} className="flex items-center justify-between p-3 border rounded-lg bg-gray-50">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{block.icon}</span>
                        <span className="font-medium">{block.name}</span>
                      </div>
                      <div className="flex gap-1">
                        <button 
                          disabled={index === 0}
                          className="p-1 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Вверх"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                          </svg>
                        </button>
                        <button 
                          disabled={index === 3}
                          className="p-1 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Вниз"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ModalShell>
          )}

          {modal.type === 'portfolioBackground' && (
            <ModalShell title="Настройка фона портфолио" onClose={() => setModal(null)}>
              <div className="p-4">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-3">Цветовые схемы</h3>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { name: 'Белый', class: 'bg-white border-2 border-gray-300' },
                        { name: 'Серый', class: 'bg-gray-100 border-2 border-gray-400' },
                        { name: 'Темный', class: 'bg-black border-2 border-gray-700' },
                        { name: 'Синий', class: 'bg-blue-50 border-2 border-blue-300' },
                        { name: 'Розовый', class: 'bg-pink-50 border-2 border-pink-300' },
                        { name: 'Зеленый', class: 'bg-green-50 border-2 border-green-300' },
                      ].map((scheme) => (
                        <button
                          key={scheme.name}
                          className={`h-16 rounded-lg ${scheme.class} hover:scale-105 transition-transform`}
                          title={scheme.name}
                        >
                          <span className="text-xs font-medium">{scheme.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-3">Градиенты</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { name: 'Синий-Фиолетовый', class: 'bg-gradient-to-br from-blue-400 to-purple-500' },
                        { name: 'Розовый-Оранжевый', class: 'bg-gradient-to-br from-pink-400 to-orange-500' },
                        { name: 'Зеленый-Синий', class: 'bg-gradient-to-br from-green-400 to-blue-500' },
                        { name: 'Фиолетовый-Розовый', class: 'bg-gradient-to-br from-purple-400 to-pink-500' },
                      ].map((gradient) => (
                        <button
                          key={gradient.name}
                          className={`h-16 rounded-lg ${gradient.class} hover:scale-105 transition-transform text-white`}
                          title={gradient.name}
                        >
                          <span className="text-xs font-medium drop-shadow">{gradient.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-3">Текстуры</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { name: 'Холст', class: 'bg-gradient-to-br from-amber-100 to-amber-200', pattern: 'bg-[radial-gradient(circle_at_1px_1px,_rgba(139,69,19,0.15)_1px,_transparent_0)]' },
                        { name: 'Бумага', class: 'bg-gradient-to-br from-gray-50 to-gray-100', pattern: 'bg-[linear-gradient(45deg,_rgba(0,0,0,0.02)_25%,_transparent_25%)]' },
                        { name: 'Мрамор', class: 'bg-gradient-to-br from-gray-200 to-gray-300', pattern: 'bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.3)_0%,_transparent_50%)]' },
                        { name: 'Металл', class: 'bg-gradient-to-br from-gray-300 to-gray-400', pattern: 'bg-[linear-gradient(90deg,_rgba(255,255,255,0.1)_1px,_transparent_1px)]' },
                      ].map((texture) => (
                        <button
                          key={texture.name}
                          className={`h-16 rounded-lg ${texture.class} ${texture.pattern} hover:scale-105 transition-transform`}
                          title={texture.name}
                        >
                          <span className="text-xs font-medium">{texture.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ModalShell>
          )}

          {modal.type === 'imageGallery' && (
            <ModalShell title="Галерея работ" onClose={() => setModal(null)}>
              <div className="p-4">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold mb-2">{modal.payload.work.title}</h3>
                  <p className="text-sm text-gray-600">{modal.payload.work.desc}</p>
                  {modal.payload.work.price && (
                    <p className="text-lg font-bold text-blue-600 mt-2">{modal.payload.work.price}</p>
                  )}
                </div>
                
                {/* Main image */}
                <div className="relative mb-4">
                  <img 
                    src={modal.payload.work.src} 
                    alt={modal.payload.work.title}
                    className="w-full h-96 object-cover rounded-lg"
                  />
                </div>
                
                {/* Thumbnail grid */}
                <div className="grid grid-cols-4 gap-2">
                  {modal.payload.portfolio.slice(0, 8).map((work) => (
                    <img
                      key={work.id}
                      src={work.src}
                      alt={work.title}
                      className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => {
                        setModal(prev => ({
                          ...prev,
                          payload: { ...prev.payload, work }
                        }))
                      }}
                    />
                  ))}
                </div>
                
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    Купить
                  </button>
                  <button 
                    onClick={() => setModal({ type: 'tryInInterior', payload: modal.payload.work })}
                    className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-black transition-colors"
                  >
                    Примерка в интерьере
                  </button>
                </div>
              </div>
            </ModalShell>
          )}

          {modal.type === 'tryInInterior' && (
            <ModalShell title="Примерка в интерьере" onClose={() => setModal(null)}>
              <div className="p-4">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold mb-2">{modal.payload.title}</h3>
                  <p className="text-sm text-gray-600">Выберите стену или загрузите фото своего интерьера</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {/* Wall colors */}
                  <div>
                    <h4 className="font-medium mb-2">Цвета стен</h4>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { name: 'Белый', class: 'bg-white border-2 border-gray-300' },
                        { name: 'Кремовый', class: 'bg-amber-50 border-2 border-amber-300' },
                        { name: 'Серый', class: 'bg-gray-200 border-2 border-gray-400' },
                        { name: 'Бежевый', class: 'bg-stone-200 border-2 border-stone-400' },
                        { name: 'Синий', class: 'bg-blue-100 border-2 border-blue-300' },
                        { name: 'Зеленый', class: 'bg-green-100 border-2 border-green-300' },
                        { name: 'Розовый', class: 'bg-pink-100 border-2 border-pink-300' },
                        { name: 'Темный', class: 'bg-black border-2 border-gray-700' },
                      ].map((color) => (
                        <button
                          key={color.name}
                          className={`h-12 rounded ${color.class} hover:scale-105 transition-transform`}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Textures */}
                  <div>
                    <h4 className="font-medium mb-2">Текстуры</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { name: 'Гладкая', class: 'bg-gray-200' },
                        { name: 'Штукатурка', class: 'bg-gradient-to-br from-gray-200 to-gray-300' },
                        { name: 'Кирпич', class: 'bg-red-100' },
                        { name: 'Дерево', class: 'bg-amber-200' },
                      ].map((texture) => (
                        <button
                          key={texture.name}
                          className={`h-12 rounded border ${texture.class} hover:scale-105 transition-transform`}
                          title={texture.name}
                        >
                          <span className="text-xs font-medium">{texture.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Upload photo */}
                <div className="mb-4">
                  <h4 className="font-medium mb-2">Загрузить фото интерьера</h4>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors cursor-pointer">
                    <svg className="w-12 h-12 mx-auto text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="text-sm text-gray-600">Кликните для загрузки фото</p>
                  </div>
                </div>
                
                {/* Preview area */}
                <div className="relative bg-gray-100 rounded-lg h-64 mb-4 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <img 
                        src={modal.payload.src} 
                        alt={modal.payload.title}
                        className="w-32 h-32 object-cover rounded-lg shadow-lg"
                      />
                      <p className="text-sm text-gray-600 mt-2">Предпросмотр</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    Сохранить примерку
                  </button>
                  <button className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-black transition-colors">
                    Купить
                  </button>
                </div>
              </div>
            </ModalShell>
          )}

          {/* Buy Tickets Modal */}
          {modal.type === 'buyTickets' && modal.event && (
            <ModalShell title={`Билеты: ${modal.event.title}`} onClose={() => setModal(null)}>
              <div className="p-4 space-y-4">
                <div className="flex gap-4">
                  <img 
                    src={modal.event.image} 
                    alt={modal.event.title}
                    className="w-32 h-24 object-cover rounded-lg"
                    onError={(e) => { e.target.src = ART_IMAGES[0]; }}
                  />
                  <div>
                    <h3 className="font-bold text-lg">{modal.event.title}</h3>
                    <p className="text-sm text-gray-600">{modal.event.location}</p>
                    <p className="text-sm text-gray-500">{modal.event.gallery}</p>
                    <p className="text-sm font-medium mt-1">До {modal.event.deadline}</p>
                  </div>
                </div>
                
                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3">Выберите тип билета:</h4>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <input type="radio" name="ticket" defaultChecked className="w-4 h-4 text-blue-600" />
                        <div>
                          <p className="font-medium">Стандартный</p>
                          <p className="text-xs text-gray-500">Вход на выставку</p>
                        </div>
                      </div>
                      <span className="font-bold">500 ₽</span>
                    </label>
                    <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <input type="radio" name="ticket" className="w-4 h-4 text-blue-600" />
                        <div>
                          <p className="font-medium">С экскурсией</p>
                          <p className="text-xs text-gray-500">Вход + экскурсия с куратором</p>
                        </div>
                      </div>
                      <span className="font-bold">1200 ₽</span>
                    </label>
                    <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <input type="radio" name="ticket" className="w-4 h-4 text-blue-600" />
                        <div>
                          <p className="font-medium">VIP</p>
                          <p className="text-xs text-gray-500">Вход + экскурсия + каталог</p>
                        </div>
                      </div>
                      <span className="font-bold">2500 ₽</span>
                    </label>
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <button 
                    onClick={() => { alert('Переход к оплате...'); setModal(null); }}
                    className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Купить билет
                  </button>
                  <button 
                    onClick={() => setModal(null)}
                    className="px-4 py-3 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Отмена
                  </button>
                </div>
              </div>
            </ModalShell>
          )}

          {/* Gallery Preview Modal */}
          {modal.type === 'galleryPreview' && (
            <ModalShell title={`Галерея: ${modal.gallery}`} onClose={() => setModal(null)}>
              <div className="p-4 space-y-4">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">{modal.gallery?.charAt(0) || 'G'}</span>
                  </div>
                  <h3 className="font-bold text-xl">{modal.gallery}</h3>
                  <p className="text-gray-600">Галерея современного искусства</p>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { color: '3b82f6', text: 'Работа 1' },
                    { color: '8b5cf6', text: 'Работа 2' },
                    { src: ART_IMAGES[7], text: 'Работа 3' },
                    { src: ART_IMAGES[9], text: 'Работа 4' },
                    { src: ART_IMAGES[13], text: 'Работа 5' },
                    { src: ART_IMAGES[3], text: 'Работа 6' }
                  ].map((item, i) => (
                    <img 
                      key={i}
                      src={item.src}
                      alt={item.text}
                      className="w-full aspect-square object-cover rounded-lg"
                    />
                  ))}
                </div>
                
                <div className="flex flex-col gap-2 pt-4 border-t">
                  <button 
                    onClick={() => { setTab('gallery'); setModal(null); }}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Перейти в галерею
                  </button>
                  <button 
                    onClick={() => setModal(null)}
                    className="w-full px-4 py-3 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Закрыть
                  </button>
                </div>
              </div>
            </ModalShell>
          )}
        </>
      )}

      {showWizard && (
        <ModalShell title="Регистрация" onClose={() => setShowWizard(false)}>
          <OnboardingWizard
            onFinish={(profile) => {
              if (profile.kind === 'artist') {
                setArtist((a) => ({ ...a, ...profile.data }))
                setActor('artist')
              } else if (profile.kind === 'gallery') {
                setGallery((g) => ({ ...g, ...profile.data }))
                setActor('gallery')
              }
              setShowWizard(false)
            }}
          />
        </ModalShell>
      )}

      {showPortfolioEditor && (
        <ModalShell title="Редактор портфолио" onClose={() => setShowPortfolioEditor(false)}>
          <PortfolioEditor 
            artist={artist} 
            setArtist={setArtist}
            gallery={gallery}
            setGallery={setGallery}
            onClose={() => setShowPortfolioEditor(false)}
          />
        </ModalShell>
      )}

      {showImport && (
        <ModalShell title="Импортировать работы" onClose={() => setShowImport(false)}>
          <ImportSources
            onClose={() => setShowImport(false)}
            onAddLinks={(links) => setArtist((a)=> ({ ...a, socials: { ...a.socials, ...links } }))}
            onMockFetch={(items) => setArtist((a)=> ({ ...a, portfolio: [ ...items, ...a.portfolio ] }))}
            onUpload={(items) => setArtist((a)=> ({ ...a, portfolio: [ ...items, ...a.portfolio ] }))}
          />
        </ModalShell>
      )}

      {editingAbout && (
        <ModalShell title={editingAbout.kind==='artist'?'О себе':'О галерее'} onClose={()=> setEditingAbout(null)}>
          <div className="p-4 space-y-3">
            <textarea defaultValue={editingAbout.text} className="w-full border p-3 min-h-[160px]" id="about-text" />
            <div className="flex justify-end gap-2">
              <button onClick={()=> setEditingAbout(null)} className="px-3 py-2 border">Отмена</button>
              <button onClick={()=> {
                const text = document.getElementById('about-text').value
                if (editingAbout.kind==='artist') setArtist((a)=> ({ ...a, about:text }))
                else setGallery((g)=> ({ ...g, about:text }))
                setEditingAbout(null)
              }} className="px-4 py-2 bg-black text-white">Сохранить</button>
            </div>
          </div>
        </ModalShell>
      )}
    </div>
  )
}

function PersonCard({ item, onOpen }) {
  const works = item.works || []
  const [isSubscribed, setIsSubscribed] = React.useState(false)
  
  const handleSubscribe = (e) => {
    e.stopPropagation()
    setIsSubscribed(!isSubscribed)
  }
  
  return (
    <div 
      className="bg-white p-4 rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
      onClick={() => onOpen && onOpen(item)}
    >
      {/* Header with avatar, name, location */}
      <div className="mb-3">
        <div className="flex items-center gap-2 mb-2">
          <img 
            src={item.avatar} 
            alt={item.name} 
            className={`w-8 h-8 ${item.role === 'gallery' ? 'rounded-lg' : 'rounded-full'} object-cover`}
            onError={(e) => { e.target.src = ART_IMAGES[0]; }}
          />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-gray-900 truncate">{item.name}</div>
            <div className="text-xs text-gray-600 truncate">
              <RoleLabel role={item.role} /> • {item.city}
            </div>
          </div>
        </div>
      </div>

      {/* Works preview - stacked layout */}
      {works.length > 0 && (
        <div className="mb-3">
          <div className="text-xs text-gray-500 mb-2">Работы ({works.length})</div>
          <div className="grid grid-cols-2 gap-2">
            {works.slice(0, 2).map((work, index) => (
              <div key={index} className="relative aspect-video rounded-lg overflow-hidden">
                <img 
                  src={work} 
                  alt={`Работа ${index + 1}`} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                  onError={(e) => { e.target.src = ART_IMAGES[index % ART_IMAGES.length]; }}
                />
              </div>
            ))}
          </div>
          {works.length > 2 && (
            <div className="text-xs text-blue-600 mt-1 text-center">+{works.length - 2} ещё</div>
          )}
        </div>
      )}

      {/* Subscribe button at bottom */}
      <button 
        onClick={handleSubscribe}
        className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          isSubscribed 
            ? 'bg-green-500 text-white hover:bg-green-600' 
            : 'bg-black text-white hover:bg-gray-800'
        }`}
      >
        {isSubscribed ? '✓ Подписан' : 'Подписаться'}
      </button>
    </div>
  )
}

function MapView({ items, onPick }) {
  return (
    <div className="border bg-white">
      <div className="p-3 flex items-center gap-2 border-b">
        <MapPin className="w-4 h-4" />
        <div className="font-medium">Карта</div>
        <div className="text-sm text-gray-500">(Яндекс.Карты, кликабельные метки)</div>
      </div>
      <YandexMap items={items} onPick={onPick} height={420} artist={null} gallery={null} />
    </div>
  )
}

// Lazy-load Yandex Maps API
let ymapsLoading = false
function ensureYandex() {
  return new Promise((resolve) => {
    if (window.ymaps && window.ymaps.Map) return window.ymaps.ready(()=> resolve(window.ymaps))
    if (!ymapsLoading) {
      ymapsLoading = true
      const script = document.createElement('script')
      script.src = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU'
      script.onload = () => window.ymaps.ready(()=> resolve(window.ymaps))
      document.body.appendChild(script)
    } else {
      const wait = () => (window.ymaps && window.ymaps.Map) ? window.ymaps.ready(()=> resolve(window.ymaps)) : setTimeout(wait, 50)
      wait()
    }
  })
}

function YandexMap({ items, onPick, height = 360, artist, gallery }) {
  const containerRef = React.useRef(null)
  const mapRef = React.useRef(null)
  const [mapId] = React.useState(() => `map-${Math.random().toString(36).substr(2, 9)}`)
  
  useEffect(() => {
    let map
    ensureYandex().then((ymaps) => {
      if (!containerRef.current) return
      
      // Destroy existing map if it exists
      if (mapRef.current) {
        mapRef.current.destroy()
        mapRef.current = null
      }
      
      map = new ymaps.Map(containerRef.current, {
        center: [55.7558, 37.6173],
        zoom: 4,
        controls: ['zoomControl','typeSelector','fullscreenControl']
      })
      
      const collection = new ymaps.GeoObjectCollection({}, { preset: 'islands#blackIcon' })
      
      items.forEach((it) => {
        if (typeof it.lat !== 'number' || typeof it.lon !== 'number') return
        
        // Find work image for preview
        const workImage = it.role === 'artist' && artist ? 
          (artist.portfolio || []).find(w => w.title === it.name)?.src :
          it.role === 'gallery' && gallery ? 
          (gallery.portfolio || []).find(w => w.title === it.name)?.src : null
        
        const balloonContent = `
          <div style="padding: 12px; min-width: 250px; max-width: 300px;">
            ${workImage ? `
              <div style="margin-bottom: 10px;">
                <img src="${workImage}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 6px;" />
              </div>
            ` : ''}
            <h4 style="margin: 0 0 6px 0; font-weight: bold; font-size: 16px;">${it.name || ''}</h4>
            <p style="margin: 0 0 10px 0; color: #666; font-size: 14px;">${it.city ? it.city : ''}</p>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              <button onclick="window.open('https://yandex.ru/maps/?rtext=~${it.lat},${it.lon}&rtt=auto', '_blank')" 
                      style="padding: 6px 10px; background: #007cba; color: white; border: none; border-radius: 4px; font-size: 11px; cursor: pointer;">
                Построить маршрут
              </button>
              ${it.role === 'artist' || it.role === 'gallery' ? `
                <button onclick="window.open('https://www.avito.ru/moskva/remont_i_stroitelstvo?q=искусство+${encodeURIComponent(it.name || '')}', '_blank')" 
                        style="padding: 6px 10px; background: #00d4aa; color: white; border: none; border-radius: 4px; font-size: 11px; cursor: pointer;">
                  Купить на Avito
                </button>
              ` : ''}
              ${it.role === 'event' || it.type === 'event' ? `
                <button onclick="window.open('https://tickets.yandex.ru/', '_blank')" 
                        style="padding: 6px 10px; background: #ff6b35; color: white; border: none; border-radius: 4px; font-size: 11px; cursor: pointer;">
                  Купить билеты
                </button>
              ` : ''}
            </div>
          </div>
        `
        
        const placemark = new ymaps.Placemark([it.lat, it.lon], {
          balloonContent: balloonContent
        })
        placemark.events.add('click', () => onPick && onPick(it))
        collection.add(placemark)
      })
      
      map.geoObjects.add(collection)
      if (collection.getLength()) {
        map.setBounds(collection.getBounds(), { checkZoomRange: true, zoomMargin: 40 })
      }
      mapRef.current = map
    })
    
    return () => { 
      if (mapRef.current) { 
        mapRef.current.destroy()
        mapRef.current = null 
      } 
    }
  }, [items, artist, gallery]) // Re-create map when items change
  
  return <div key={mapId} ref={containerRef} style={{ width: '100%', height }} />
}

function ArtworkDetailPage({ artwork, onBack }) {
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
        <ArrowLeft className="w-4 h-4" />
        Назад
      </button>
      
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
            <img src={artwork.src} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[1,2,3,4].map(i => (
              <div key={i} className="aspect-square rounded-lg overflow-hidden">
                <img src={artwork.src} className="w-full h-full object-cover opacity-70" />
              </div>
            ))}
          </div>
        </div>

        {/* Artwork Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{artwork.title}</h1>
            <p className="text-lg text-gray-600">{artwork.owner.name}, {artwork.owner.city}</p>
          </div>

          <div className="text-3xl font-bold text-gray-900">{artwork.price}</div>

          <div className="flex gap-3">
            <button className="flex-1 px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-black transition-colors">
              <ShoppingCart className="w-5 h-5 inline mr-2" />
              Купить сейчас
            </button>
            <button className="px-6 py-3 border rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Предложить цену
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Описание</h3>
              <p className="text-gray-700 leading-relaxed">{artwork.desc || 'Подробное описание работы будет добавлено художником.'}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Размеры</h4>
                <p className="text-gray-600">80 × 60 см</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Материалы</h4>
                <p className="text-gray-600">Масло на холсте</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Год создания</h4>
                <p className="text-gray-600">2024</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Стиль</h4>
                <p className="text-gray-600">Современное искусство</p>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-2">Теги</h4>
              <div className="flex flex-wrap gap-2">
                {['живопись', 'современное искусство', 'абстракция'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">#{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Artist Info */}
          <div className="border-t pt-6">
            <div className="flex items-center gap-4 mb-4">
              <img src={artwork.owner.avatar || 'https://via.placeholder.com/60'} className={`w-15 h-15 ${artwork.owner.role === 'gallery' ? 'rounded-lg' : 'rounded-full'} object-cover`} />
              <div>
                <h3 className="font-semibold text-gray-900">{artwork.owner.name}</h3>
                <p className="text-gray-600">{artwork.owner.city}</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">Художник, работающий в области современного искусства. Изучает взаимодействие цвета и формы.</p>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                Посмотреть профиль
              </button>
              <button className="px-4 py-2 border text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <Mail className="w-4 h-4 inline mr-2" />
                Написать
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function GalleryDetailPage({ gallery, onBack }) {
  const [isSubscribed, setIsSubscribed] = React.useState(false)
  const works = gallery?.works || []
  
  const featuredArtists = [
    { name: 'Анна Петрова', avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Golde33443.jpg/220px-Golde33443.jpg' },
    { name: 'Михаил Козлов', avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Meisje_met_de_parel.jpg/220px-Meisje_met_de_parel.jpg' },
    { name: 'Елена Волкова', avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg/220px-Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg' }
  ]
  
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Назад к списку
      </button>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Gallery Header */}
          <div className="flex items-start gap-6 bg-white rounded-2xl p-6 shadow-lg">
            <img 
              src={gallery?.avatar || ART_IMAGES[14]} 
              className="w-20 h-20 rounded-lg object-cover" 
              onError={(e) => { e.target.src = ART_IMAGES[14]; }}
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{gallery?.name || 'Галерея'}</h1>
              <p className="text-lg text-gray-600 mb-2">{gallery?.city}{gallery?.country ? `, ${gallery.country}` : ''}</p>
              <p className="text-gray-700">{gallery?.headline || 'Современная галерея искусства'}</p>
              <div className="flex gap-2 mt-3">
                {(gallery?.tags || ['галерея', 'искусство']).map(tag => (
                  <span key={tag} className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full">#{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery Images */}
          <div className="grid grid-cols-2 gap-4">
            {works.length > 0 ? works.slice(0, 2).map((work, i) => (
              <div key={i} className="aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden">
                <img 
                  src={work} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                  alt={`Работа ${i + 1}`}
                  onError={(e) => { e.target.src = ART_IMAGES[i % ART_IMAGES.length]; }}
                />
              </div>
            )) : (
              <>
                <div className="aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden">
                  <img src={ART_IMAGES[16]} className="w-full h-full object-cover" alt="Интерьер" />
                </div>
                <div className="aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden">
                  <img src={ART_IMAGES[17]} className="w-full h-full object-cover" alt="Выставка" />
                </div>
              </>
            )}
          </div>

          {/* About Gallery */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">О галерее</h2>
            <p className="text-gray-700 leading-relaxed">
              {gallery?.about || 'Современная галерея, специализирующаяся на поддержке молодых художников и продвижении актуального искусства. Мы организуем выставки, кураторские проекты и образовательные программы.'}
            </p>
          </div>

          {/* Current Exhibitions */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Текущие выставки</h2>
            <div className="space-y-4">
              <div className="border rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  <img src={ART_IMAGES[12]} className="w-24 h-18 rounded-lg object-cover" alt="Выставка" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">"Новые горизонты"</h3>
                    <p className="text-gray-600 text-sm mb-2">15 января - 28 февраля 2026</p>
                    <p className="text-gray-700 text-sm">Групповая выставка молодых художников, исследующих границы современного искусства.</p>
                  </div>
                </div>
              </div>
              <div className="border rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  <img src={ART_IMAGES[19]} className="w-24 h-18 rounded-lg object-cover" alt="Выставка" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">"Цвет и форма"</h3>
                    <p className="text-gray-600 text-sm mb-2">1 марта - 15 апреля 2026</p>
                    <p className="text-gray-700 text-sm">Персональная выставка Анны Петровой, посвященная абстрактной живописи.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Info */}
          <div className="bg-white rounded-2xl border shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Контактная информация</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPinIcon className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700">{gallery?.city || 'Санкт-Петербург'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700">+7 (812) 123-45-67</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700">{gallery?.socials?.email || 'info@gallery.ru'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700">Вт-Вс: 11:00-20:00</span>
              </div>
            </div>
            
            {/* Social Links */}
            {gallery?.links && Object.keys(gallery.links).length > 0 && (
              <div className="mt-4 pt-4 border-t">
                <div className="flex gap-2">
                  {Object.entries(gallery.links).map(([key, url]) => (
                    <a key={key} href={url} target="_blank" rel="noreferrer" className="px-3 py-1 bg-gray-100 rounded-full text-sm hover:bg-gray-200 transition-colors capitalize">
                      {key}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button 
              onClick={() => alert('Открыто окно связи с галереей')}
              className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Связаться с галереей
            </button>
            <button 
              onClick={() => setIsSubscribed(!isSubscribed)}
              className={`w-full px-4 py-3 rounded-lg font-medium transition-colors ${
                isSubscribed 
                  ? 'bg-green-500 text-white hover:bg-green-600' 
                  : 'border hover:bg-gray-50'
              }`}
            >
              {isSubscribed ? '✓ Подписан на новости' : 'Подписаться на новости'}
            </button>
          </div>

          {/* Featured Artists */}
          <div className="bg-white rounded-2xl border shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Представленные художники</h3>
            <div className="space-y-3">
              {featuredArtists.map(artist => (
                <div key={artist.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <img 
                    src={artist.avatar} 
                    className="w-10 h-10 rounded-full object-cover" 
                    alt={artist.name}
                  />
                  <span className="text-gray-700">{artist.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProfilePreview({ item }) {
  const [isSubscribed, setIsSubscribed] = React.useState(false)
  
  return (
    <div className="p-4 grid md:grid-cols-3 gap-4">
      <div className="md:col-span-2">
        <div className="flex items-center gap-3 mb-3">
          <img 
            src={item.avatar} 
            className={`w-12 h-12 ${item.role === 'gallery' ? 'rounded-lg' : 'rounded-full'} object-cover`}
            onError={(e) => { e.target.src = ART_IMAGES[0]; }}
          />
          <div>
            <div className="font-semibold text-lg">{item.name}</div>
            <div className="text-sm text-gray-600"><RoleLabel role={item.role} /> • {item.city}{item.country ? `, ${item.country}` : ''}</div>
          </div>
        </div>
        <p className="text-gray-700 mb-3">{item.headline}</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {(item.works || []).map((src, i) => (
            <img 
              key={i} 
              src={src} 
              className="w-full h-32 object-cover rounded-xl hover:scale-105 transition-transform cursor-pointer" 
              alt={`Работа ${i + 1}`}
              onError={(e) => { e.target.src = ART_IMAGES[i % ART_IMAGES.length]; }}
            />
          ))}
        </div>
      </div>
      <div className="md:col-span-1">
        <div className="mb-3 flex flex-wrap gap-2">
          {(item.tags || []).map((t) => (
            <span key={t} className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full">#{t}</span>
          ))}
        </div>
        <div className="space-y-2 mb-4">
          {Object.entries(item.links || {}).map(([k, v]) => (
            <a key={k} href={v} target="_blank" rel="noreferrer" className="group flex items-center justify-between w-full border rounded-xl px-3 py-2 hover:shadow-sm hover:bg-gray-50 transition-colors">
              <span className="capitalize">{k}</span>
              <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100" />
            </a>
          ))}
        </div>
        <button 
          onClick={() => setIsSubscribed(!isSubscribed)}
          className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
            isSubscribed 
              ? 'bg-green-500 text-white hover:bg-green-600' 
              : 'bg-black text-white hover:bg-gray-800'
          }`}
        >
          {isSubscribed ? '✓ Подписан' : 'Подписаться'}
        </button>
      </div>
    </div>
  )
}

function ProfileHeader({ avatar, name, city, tagline, socials }) {
  return (
    <div className="rounded-3xl border bg-white p-5 flex items-center gap-4">
      <img src={avatar} className="w-16 h-16 rounded-full object-cover" />
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-lg truncate">{name}</div>
        <div className="text-sm text-gray-600">{city}</div>
        {tagline && <div className="text-sm text-gray-700 mt-1 truncate">{tagline}</div>}
        {socials && (
          <div className="mt-2 flex flex-wrap gap-2">
            {Object.entries(socials).map(([k,v]) => (
              <a key={k} href={v} target="_blank" rel="noreferrer" className="text-xs px-2 py-1 rounded-full border hover:bg-gray-50 capitalize">
                {k}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function FollowersBlock({ isDarkMode, profileType }) {
  const [showAllFollowers, setShowAllFollowers] = useState(false)
  const [selectedPerson, setSelectedPerson] = useState(null)
  
  // Mock data - в реальном приложении это будет из state
  const allFollowers = FRIENDS.slice(0, 15)
  const displayedFollowers = showAllFollowers ? allFollowers : allFollowers.slice(0, 8)
  const mutualFriends = Math.floor(allFollowers.length * 0.4) // 40% общих друзей
  
  const handleViewProfile = (person) => {
    setSelectedPerson(person)
  }
  
  const handleCollaborate = (person) => {
    alert(`Предложение сотрудничества отправлено ${person.name}`)
  }
  
  const handleAddToEvent = (person) => {
    setSelectedPerson(null)
    alert(`${person.name} добавлен в список для приглашения на мероприятие`)
  }
  
  return (
    <>
      <div className={`border-t pt-4 mt-4`}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className={`text-sm font-semibold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Подписчики и друзья
            </h3>
            <p className={`text-xs mt-1 transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {allFollowers.length} подписчиков • {mutualFriends} общих
            </p>
          </div>
          {allFollowers.length > 8 && (
            <button 
              onClick={() => setShowAllFollowers(!showAllFollowers)} 
              className={`text-xs transition-colors ${isDarkMode ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-700'}`}
            >
              {showAllFollowers ? 'Скрыть' : 'Показать всех'}
            </button>
          )}
        </div>
        
        <div className="flex gap-2 justify-start flex-wrap">
          {displayedFollowers.map((person) => (
            <div 
              key={person.id} 
              className="cursor-pointer group"
              onClick={() => handleViewProfile(person)}
            >
              <div className={`w-8 h-8 rounded-full ${person.color} flex items-center justify-center text-white text-xs font-bold group-hover:scale-110 transition-transform duration-200`}>
                {person.initials}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Person Detail Modal */}
      {selectedPerson && (
        <ModalShell 
          title={selectedPerson.name} 
          onClose={() => setSelectedPerson(null)}
        >
          <div className="p-4 space-y-4">
            <div className="flex items-start gap-4">
              <div className={`w-20 h-20 rounded-full ${selectedPerson.color} flex items-center justify-center text-white text-lg font-bold`}>
                {selectedPerson.initials}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{selectedPerson.name}</h3>
                <p className="text-sm text-gray-600">{selectedPerson.role} • {selectedPerson.city}</p>
                {selectedPerson.headline && (
                  <p className="text-sm text-gray-700 mt-2">{selectedPerson.headline}</p>
                )}
                {selectedPerson.tags && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {selectedPerson.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-gray-100 rounded-full text-xs text-gray-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            
            {/* Works Preview */}
            {selectedPerson.works && selectedPerson.works.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold mb-2">Работы</h4>
                <div className="grid grid-cols-3 gap-2">
                  {selectedPerson.works.slice(0, 6).map((work, idx) => (
                    <div key={idx} className="aspect-square rounded-lg overflow-hidden">
                      <img src={work} className="w-full h-full object-cover" alt={`Work ${idx + 1}`} />
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-3 border-t">
              <button 
                onClick={() => handleCollaborate(selectedPerson)}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg text-sm hover:bg-purple-600 transition-colors flex items-center justify-center gap-2"
              >
                <Users className="w-4 h-4" />
                Сотрудничество
              </button>
              <button 
                onClick={() => handleAddToEvent(selectedPerson)}
                className="px-4 py-2 bg-black text-white rounded-lg text-sm hover:bg-black transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Добавить на событие
              </button>
            </div>
            
            {/* Links */}
            {selectedPerson.links && Object.keys(selectedPerson.links).length > 0 && (
              <div className="pt-3 border-t">
                <h4 className="text-sm font-semibold mb-2">Ссылки</h4>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(selectedPerson.links).map(([key, url]) => (
                    <a 
                      key={key} 
                      href={url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 border rounded-lg text-xs hover:bg-gray-50 transition-colors capitalize flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      {key}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </ModalShell>
      )}
    </>
  )
}

function ArtistPage({ artist, setArtist, onEditLinks, onAddWork, isDarkMode, isMusicPlaying, setIsMusicPlaying, isPreviewMode, setIsPreviewMode, setModal }) {
  return (
    <div className="space-y-6">
      {/* Preview Toggle and Control Buttons */}
      <div className="flex items-center justify-between">
        <div></div>
        <div className="flex gap-2">
          <button 
            onClick={() => setModal({ type: 'reorderBlocks' })}
            className={`px-3 py-2 border rounded-lg transition-colors flex items-center gap-2 text-sm ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'hover:bg-gray-50'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            </svg>
            Переставить блоки
          </button>
          <button 
            onClick={() => setModal({ type: 'portfolioBackground' })}
            className={`px-3 py-2 border rounded-lg transition-colors flex items-center gap-2 text-sm ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'hover:bg-gray-50'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
            </svg>
            Фон портфолио
          </button>
          <button 
            onClick={() => setIsPreviewMode(!isPreviewMode)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isPreviewMode 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {isPreviewMode ? 'Выйти из превью' : 'Превью'}
          </button>
        </div>
      </div>
      {/* Artist Profile Header - Different layouts for preview and normal mode */}
      {isPreviewMode ? (
        /* Preview Mode: 2-column layout with About and Followers on the right */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Profile Info Card (2/3 width) */}
          <div className="lg:col-span-2">
            <div className={`rounded-2xl border shadow-lg p-6 transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-800' : 'bg-white'}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <img src={artist.avatar} className="w-32 h-32 rounded-full object-cover" />
                  <div className="flex-1">
                  <h1 className={`text-xl font-bold mb-1 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{artist.name}</h1>
                  <p className={`mb-3 text-sm transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{artist.tagline} · {artist.city}</p>
                  
                  {/* Add to Friends Button */}
                  <div className="mb-3">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                      </svg>
                      Добавить в друзья
                    </button>
                  </div>
                  
                  {/* Social Links */}
                  <div className="flex gap-2 mb-3">
                    {artist.socials?.instagram && (
                      <a href={artist.socials.instagram} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-pink-500 text-white rounded-lg text-xs font-medium hover:bg-pink-600 transition-colors">
                        IG
                      </a>
                    )}
                    {artist.socials?.behance && (
                      <a href={artist.socials.behance} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-blue-500 text-white rounded-lg text-xs font-medium hover:bg-blue-600 transition-colors">
                        BE
                      </a>
                    )}
                    {artist.socials?.website && (
                      <a href={artist.socials.website} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-black text-white rounded-lg text-xs font-medium hover:bg-black transition-colors">
                        WEB
                      </a>
                    )}
                  </div>
                  
                  </div>
                </div>
                
                {/* Stats - moved to right */}
                <div className="flex gap-6">
                  <div className="text-center">
                    <div className={`text-2xl font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{artist.portfolio.length}</div>
                    <div className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Работ</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{FRIENDS.length}</div>
                    <div className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Друзья</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{INITIAL_EVENTS.length}</div>
                    <div className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Заявки</div>
                  </div>
                </div>
                
              </div>

              {/* Music Block - below photo */}
              <div className={`mt-4 rounded-xl border p-4 transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-700' : 'bg-white border-gray-200'}`}>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/168px-Spotify_logo_without_text.svg.png" 
                      className="w-16 h-16 rounded-lg object-cover shadow-lg bg-green-500 p-2"
                      alt="Album cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg flex items-center justify-center">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className={`text-lg font-semibold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Ambient Painting</div>
                    <div className={`text-sm transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Lo-Fi Beats for Artists</div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Spotify</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button className={`p-3 rounded-full transition-colors ${isDarkMode ? 'bg-green-600 hover:bg-green-500 text-white' : 'bg-green-500 hover:bg-green-600 text-white'}`}>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </button>
                    <button className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* About Section - below photo */}
              <div className={`mt-3 rounded-xl border p-4 transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-semibold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>О себе</h3>
                </div>
                <div className={`leading-5 whitespace-pre-wrap text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {(artist.about) || `${artist.tagline}. Изучаю различные техники живописи и графики, экспериментирую с материалами и формами.`}
                </div>
              </div>

            </div>
          </div>

          {/* Right: Followers (1/3 width) */}
          <div className="lg:col-span-1 space-y-6">

            {/* Friends/Followers Section */}
            <div className={`rounded-2xl border shadow-lg p-6 transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-800' : 'bg-white'}`}>
              <FollowersBlock isDarkMode={isDarkMode} profileType="artist" />
            </div>
          </div>
        </div>
      ) : (
        /* Normal Mode: Original 2-column layout */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Profile Info Card */}
          <div className={`rounded-2xl border shadow-lg p-6 transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-800' : 'bg-white'}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <img src={artist.avatar} className="w-32 h-32 rounded-full object-cover" />
                <div className="flex-1">
                <h1 className={`text-xl font-bold mb-1 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Вы — {artist.name}</h1>
                <p className={`mb-3 text-sm transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{artist.tagline} · {artist.city}</p>
                
                {/* Social Links */}
                <div className="flex gap-2 mb-3">
                  {artist.socials?.instagram && (
                    <a href={artist.socials.instagram} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-pink-500 text-white rounded-lg text-xs font-medium hover:bg-pink-600 transition-colors">
                      IG
                    </a>
                  )}
                  {artist.socials?.behance && (
                    <a href={artist.socials.behance} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-blue-500 text-white rounded-lg text-xs font-medium hover:bg-blue-600 transition-colors">
                      BE
                    </a>
                  )}
                  {artist.socials?.website && (
                    <a href={artist.socials.website} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-black text-white rounded-lg text-xs font-medium hover:bg-black transition-colors">
                      WEB
                    </a>
                  )}
                </div>
                
                </div>
              </div>
              
              {/* Stats - moved to right */}
              <div className="flex gap-6">
                <div className="text-center">
                  <div className={`text-2xl font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{artist.portfolio.length}</div>
                  <div className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Работ</div>
                </div>
                <div className="text-center">
                  <div className={`text-2xl font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{FRIENDS.length}</div>
                  <div className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Друзья</div>
                </div>
                <div className="text-center">
                  <div className={`text-2xl font-bold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{INITIAL_EVENTS.length}</div>
                  <div className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Заявки</div>
                </div>
              </div>

            </div>

            {/* Music Block - below photo in edit mode */}
            <div className={`mt-4 rounded-xl border p-4 transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-700' : 'bg-white border-gray-200'}`}>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/168px-Spotify_logo_without_text.svg.png" 
                    className="w-16 h-16 rounded-lg object-cover shadow-lg bg-green-500 p-2"
                    alt="Album cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg flex items-center justify-center">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className={`text-lg font-semibold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Ambient Painting</div>
                  <div className={`text-sm transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Lo-Fi Beats for Artists</div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Spotify</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button className={`p-3 rounded-full transition-colors ${isDarkMode ? 'bg-green-600 hover:bg-green-500 text-white' : 'bg-green-500 hover:bg-green-600 text-white'}`}>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </button>
                  <button className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>


            {/* About Section */}
            <div className="border-t pt-4 mt-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className={`text-sm font-semibold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>О себе</h3>
                <button onClick={()=> setEditingAbout({ kind:'artist', text: artist.about || '' })} className={`px-2 py-1 border rounded-lg transition-colors flex items-center gap-1 text-xs ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'hover:bg-gray-50'}`}>
                  <Pencil className="w-3 h-3" /> 
                  Редактировать
                </button>
              </div>
              <div className={`leading-5 whitespace-pre-wrap text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {(artist.about) || `${artist.tagline}. Добавьте историю, темы, выставки.`}
              </div>
            </div>

            {/* Friends/Followers Section */}
            <FollowersBlock isDarkMode={isDarkMode} profileType="artist" />
          </div>

        {/* Middle: Your Portfolio Card */}
        {!isPreviewMode && (
        <div className={`rounded-2xl border shadow-lg p-6 transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Добавить контент</h3>
          <p className={`mb-4 text-sm transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Импортируйте работы или загрузите новые</p>
          
          {/* Upload buttons */}
          <div className="flex flex-wrap gap-2 mb-4">
            <button className={`px-3 py-2 border rounded-lg transition-colors text-sm ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'hover:bg-gray-50'}`}>
              <Plus className="w-4 h-4 inline mr-1" />
              Загрузить
            </button>
            <button className="px-3 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors text-sm">
              Синхронизация
            </button>
          </div>
          
          {/* Create Event Button */}
          <button 
            onClick={() => setModal({ type: 'createEventArtist' })}
            className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all text-sm font-semibold flex items-center justify-center gap-2 mb-4"
          >
            <Calendar className="w-5 h-5" />
            Создать мероприятие
          </button>

          {/* Connect Sources */}
          <div className={`border-t pt-4 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h4 className={`text-sm font-semibold mb-3 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Подключить источники</h4>
            <div className="space-y-2">
              <div className={`flex items-center justify-between p-2 border rounded-lg ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">IG</span>
                  </div>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Instagram</span>
                </div>
                <button 
                  onClick={() => setModal({ type: 'addSocialLink', platform: 'instagram' })}
                  className="px-2 py-1 bg-pink-500 text-white text-xs rounded hover:bg-pink-600 transition-colors"
                >
                  OAuth
                </button>
              </div>
              <div className={`flex items-center justify-between p-2 border rounded-lg ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">BE</span>
                  </div>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Behance</span>
                </div>
                <button 
                  onClick={() => setModal({ type: 'addSocialLink', platform: 'behance' })}
                  className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
                >
                  OAuth
                </button>
              </div>
              <div className={`flex items-center justify-between p-2 border rounded-lg ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-pink-400 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">DR</span>
                  </div>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Dribbble</span>
                </div>
                <button 
                  onClick={() => setModal({ type: 'addSocialLink', platform: 'dribbble' })}
                  className="px-2 py-1 bg-pink-400 text-white text-xs rounded hover:bg-pink-500 transition-colors"
                >
                  OAuth
                </button>
              </div>
              <div className={`flex items-center justify-between p-2 border rounded-lg ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded flex items-center justify-center ${isDarkMode ? 'bg-gray-700' : 'bg-black'}`}>
                    <span className="text-white text-xs font-bold">AS</span>
                  </div>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>ArtStation</span>
                </div>
                <button 
                  onClick={() => setModal({ type: 'addSocialLink', platform: 'artstation' })}
                  className={`px-2 py-1 text-white text-xs rounded hover:opacity-80 transition-colors ${isDarkMode ? 'bg-gray-700' : 'bg-black'}`}
                >
                  OAuth
                </button>
              </div>
            </div>
            <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>OAuth: только просмотр медиа и профили</p>
          </div>
          
          {/* Messengers */}
          <div className={`border-t pt-4 mt-4 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h4 className={`text-sm font-semibold mb-3 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Мессенджеры</h4>
            <div className="space-y-2">
              <div className={`flex items-center justify-between p-2 border rounded-lg ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>WhatsApp</span>
                </div>
                <button 
                  onClick={() => setModal({ type: 'addSocialLink', platform: 'whatsapp' })}
                  className="px-2 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600 transition-colors"
                >
                  Добавить
                </button>
              </div>
              <div className={`flex items-center justify-between p-2 border rounded-lg ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                    </svg>
                  </div>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Telegram</span>
                </div>
                <button 
                  onClick={() => setModal({ type: 'addSocialLink', platform: 'telegram' })}
                  className="px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition-colors"
                >
                  Добавить
                </button>
              </div>
            </div>
          </div>

          {/* Video & Stories */}
          <div className={`border-t pt-4 mt-4 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h4 className={`text-sm font-semibold mb-3 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Видео и сторис</h4>
            <div className="space-y-2">
              <div className={`flex items-center justify-between p-2 border rounded-lg ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-red-500 rounded flex items-center justify-center">
                    <span className="text-white text-xs">📹</span>
                  </div>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>YouTube</span>
                </div>
                <button 
                  onClick={() => setModal({ type: 'addSocialLink', platform: 'youtube' })}
                  className="px-2 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 transition-colors"
                >
                  Подключить
                </button>
              </div>
              <div className={`flex items-center justify-between p-2 border rounded-lg ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center">
                    <span className="text-white text-xs">📱</span>
                  </div>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Stories</span>
                </div>
                <button 
                  onClick={() => setModal({ type: 'createStory' })}
                  className="px-3 py-1.5 bg-purple-600 text-white text-xs rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Создать
                </button>
              </div>
            </div>
          </div>
        </div>
        )}
        </div>
      )}

      {/* Instagram Posts & Stories */}
      <div className={`rounded-2xl border shadow-lg p-6 transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-800' : 'bg-white'}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">IG</span>
            </div>
            <h3 className={`text-lg font-semibold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Instagram</h3>
          </div>
          {!isPreviewMode && (
            <button className={`px-3 py-2 border rounded-lg transition-colors text-sm ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'hover:bg-gray-50'}`}>
              Посмотреть все
            </button>
          )}
        </div>

        {/* Posts - Horizontal Scroll */}
        <div className="mb-4">
          <h4 className={`text-sm font-medium mb-3 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Посты</h4>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { id: 1, src: ART_IMAGES[1], title: "Студия", time: "2 часа назад", icon: "📷", desc: "Процесс создания новой работы в студии" },
              { id: 2, src: ART_IMAGES[0], title: "Процесс", time: "5 часов назад", icon: "🎨", desc: "Работа над новым проектом" },
              { id: 3, src: ART_IMAGES[4], title: "Выставка", time: "1 день назад", icon: "✨", desc: "Посещение выставки современного искусства" },
              { id: 4, src: ART_IMAGES[5], title: "Музей", time: "2 дня назад", icon: "🏛️", desc: "Вдохновение в музее" },
              { id: 5, src: ART_IMAGES[9], title: "Мастерская", time: "3 дня назад", icon: "🔧", desc: "Подготовка материалов" },
              { id: 6, src: ART_IMAGES[3], title: "Интервью", time: "4 дня назад", icon: "🎤", desc: "Интервью для арт-журнала" }
            ].map((post) => (
              <div 
                key={post.id} 
                className="flex-shrink-0 relative group cursor-pointer"
                onClick={() => setModal({ type: 'viewPost', post })}
              >
                <div className="w-32 h-32 bg-gradient-to-br from-pink-500 via-purple-500 to-pink-600 rounded-xl p-1 shadow-lg">
                  <div className="w-full h-full bg-white rounded-lg p-1">
                    <div className="w-full h-full rounded-md overflow-hidden relative">
                      <img src={post.src} alt={post.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                </div>
                {/* Hover overlay with text */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                  <div className="font-medium">{post.title}</div>
                  <div className="flex items-center gap-1">
                    {post.time}
                    <span>{post.icon}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stories - Circular */}
        <div className="flex items-center justify-start gap-4">
          <h4 className={`text-sm font-medium transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Сторис</h4>
          <div className="flex gap-3">
            {[
              { id: 1, src: ART_IMAGES[8], title: "Студия", time: "2ч", icon: "📷", desc: "За кулисами в студии" },
              { id: 2, src: ART_IMAGES[0], title: "Процесс", time: "5ч", icon: "🎨", desc: "Создание нового шедевра" },
              { id: 3, src: ART_IMAGES[3], title: "Выставка", time: "1д", icon: "✨", desc: "Открытие выставки" },
              { id: 4, src: ART_IMAGES[9], title: "Музей", time: "2д", icon: "🏛️", desc: "Экскурсия в музей" }
            ].map((story) => (
              <div 
                key={story.id} 
                className="relative group cursor-pointer"
                onClick={() => setModal({ type: 'viewStory', story })}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-pink-500 via-purple-500 to-pink-600 rounded-full p-1 shadow-lg">
                  <div className="w-full h-full bg-white rounded-full p-1">
                    <div className="w-full h-full rounded-full overflow-hidden relative">
                      <img src={story.src} alt={story.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                    </div>
                  </div>
                </div>
                {/* Hover overlay with text */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                  <div className="font-medium">{story.title}</div>
                  <div className="flex items-center gap-1">
                    {story.time}
                    <span>{story.icon}</span>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Add Story Button */}
            {!isPreviewMode && (
              <div className="relative group cursor-pointer">
                <div className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center hover:border-gray-400 transition-colors">
                  <span className="text-gray-400 text-xl">+</span>
                </div>
                {/* Hover overlay with options */}
                <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white border rounded-lg shadow-lg p-2 z-10 min-w-[120px]">
                  <button className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 rounded flex items-center gap-2">
                    <span>📷</span>
                    Загрузить
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 rounded flex items-center gap-2">
                    <span>🔗</span>
                    Instagram
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Video Block */}
      <div className={`rounded-2xl border shadow-lg p-6 transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-800' : 'bg-white'}`}>
        <div className="flex items-center gap-3 mb-4">
          <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <h3 className={`text-lg font-semibold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Процесс создания искусства</h3>
        </div>
        <div className="relative rounded-lg overflow-hidden" style={{ height: '360px' }}>
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/aDqqm_gTPjc"
            title="Процесс создания искусства"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="rounded-lg"
          ></iframe>
          <div className="absolute top-4 right-4">
            <button 
              onClick={() => window.open('https://www.youtube.com/watch?v=aDqqm_gTPjc', '_blank')}
              className="px-3 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              YouTube
            </button>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button className="px-4 py-2 bg-black text-white rounded-lg hover:bg-black transition-colors">
            Смотреть все видео
          </button>
          <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            Загрузить новое
          </button>
        </div>
      </div>

      {/* Map of Works */}
      <div className={`rounded-2xl border shadow-lg p-4 transition-all duration-300 group cursor-pointer ${isDarkMode ? 'bg-black border-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-gray-50'}`}>
        <div className="flex items-center justify-between mb-3">
          <h3 className={`text-lg font-semibold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Карта работ</h3>
          <div className="flex gap-2">
            <button 
              onClick={() => setModal({ type: 'fullscreenMap' })}
              className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'border-gray-300 hover:bg-gray-100'}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
              </svg>
            </button>
            <button className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'border-gray-300 hover:bg-gray-100'}`}>
              Мои работы
            </button>
            <button className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'border-gray-300 hover:bg-gray-100'}`}>
              Работы других
            </button>
            <button className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'border-gray-300 hover:bg-gray-100'}`}>
              Галереи
            </button>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-lg">
          <YandexMap 
            items={(artist.portfolio||[]).filter(w=>w.lat&&w.lon).map((w,i)=>({ 
              id:w.id||`w${i}`, 
              name:w.title||'Работа', 
              role:'artist', 
              city:artist.city||'', 
              country:'', 
              lat:w.lat, 
              lon:w.lon 
            }))} 
            onPick={()=>{}} 
            height={200}
            artist={artist}
            gallery={null}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="text-center text-white">
              <svg className="w-8 h-8 mx-auto mb-2 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
              </svg>
              <p className="text-sm font-medium">Открыть в полноэкранном режиме</p>
            </div>
          </div>
        </div>
      </div>
      {/* Portfolio Grid */}
      <PortfolioGrid artist={artist} setArtist={setArtist} onEditLinks={onEditLinks} onAddWork={onAddWork} isDarkMode={isDarkMode} isPreviewMode={isPreviewMode} />
    </div>
  )
}

function PortfolioGrid({ artist, setArtist, onEditLinks, onAddWork, isDarkMode, isPreviewMode }) {
  const [scrollProgress, setScrollProgress] = React.useState(0)
  const containerRef = React.useRef(null)

  React.useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      
      // Calculate scroll progress: 0 at top, 1 when fully scrolled past
      const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height)))
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Calculate grid columns based on scroll: 4 -> 6 -> 8
  const getGridCols = () => {
    if (scrollProgress < 0.33) return 'xl:grid-cols-4'
    if (scrollProgress < 0.66) return 'xl:grid-cols-6'
    return 'xl:grid-cols-8'
  }

  return (
    <div ref={containerRef} className={`rounded-2xl border shadow-lg p-6 transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-800' : 'bg-white'}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className={`text-lg font-semibold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Портфолио художника</h3>
          <p className={`text-xs mt-1 transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Прокрутите вниз, чтобы увидеть больше работ в компактном виде
          </p>
        </div>
        {!isPreviewMode && (
        <div className="flex gap-2">
          <button onClick={onEditLinks} className={`px-3 py-2 border rounded-lg transition-colors flex items-center gap-2 ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'hover:bg-gray-50'}`}>
            <Pencil className="w-4 h-4" /> Ссылки
          </button>
          <button onClick={onAddWork} className="px-3 py-2 bg-black text-white rounded-lg hover:bg-black transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" /> Добавить работу
          </button>
        </div>
        )}
      </div>
      
      {isPreviewMode ? (
        /* Preview Mode: Works like main page with hover effects */
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {artist.portfolio.map((w) => (
            <div key={w.id} className="relative group cursor-pointer rounded-lg overflow-hidden">
              <div className={`relative w-full ${w.aspectRatio || 'aspect-square'} ${isDarkMode ? 'bg-black' : 'bg-gray-200'}`}>
                {w.src ? (
                  <img src={w.src} alt={w.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className={`w-8 h-8 rounded ${isDarkMode ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                  <p className="text-white text-sm font-semibold">{w.title || 'Без названия'}</p>
                  {w.price && <p className="text-white text-xs mt-1">{w.price}</p>}
                  
                  {/* Action buttons */}
                  <div className="mt-3 flex gap-2">
                    <button 
                      onClick={() => setModal({ type: 'imageGallery', payload: { work: w, portfolio: artist.portfolio } })}
                      className="flex-1 bg-white/20 backdrop-blur-sm text-white text-xs py-1.5 px-2 rounded hover:bg-white/30 transition-colors flex items-center justify-center gap-1"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                      Галерея
                    </button>
                    <button 
                      onClick={() => setModal({ type: 'tryInInterior', payload: w })}
                      className="flex-1 bg-white/20 backdrop-blur-sm text-white text-xs py-1.5 px-2 rounded hover:bg-white/30 transition-colors flex items-center justify-center gap-1"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      Примерка
                    </button>
                  </div>
                  
                  {w.price && (
                    <button className="mt-2 w-full bg-blue-600 text-white text-xs py-2 rounded hover:bg-blue-700 transition-colors flex items-center justify-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                      </svg>
                      Купить {w.price}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Normal Mode: Original portfolio display */
        <div className={`grid sm:grid-cols-2 lg:grid-cols-3 ${getGridCols()} gap-4 transition-all duration-500`}>
          {artist.portfolio.map((w) => (
            <div key={w.id} className="relative overflow-hidden transition-all duration-300 group">
              <div className="aspect-[4/3]">
                {w.src ? (
                  <img src={w.src} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full grid place-items-center text-gray-400"><ImageIcon className="w-8 h-8" /></div>
                )}
              </div>
              <div className="pt-3 space-y-2 transition-colors duration-300">
                {w.price && <div className={`text-base font-semibold transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{w.price}</div>}
                <div className={`text-[15px] font-medium leading-5 transition-colors duration-300 ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>{w.title || 'Без названия'}</div>
                {w.desc && <div className={`text-sm transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{w.desc}</div>}
              </div>
              <div className="pt-2 flex gap-2">
                <button className={`px-3 py-1 rounded-lg border text-sm flex items-center gap-2 transition-colors ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-black' : 'hover:bg-gray-50'}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Редактировать
                </button>
                <button onClick={() => setArtist((a) => ({ ...a, portfolio: a.portfolio.filter((x) => x.id !== w.id) }))} className={`px-3 py-1 rounded-lg border text-sm text-red-600 flex items-center gap-2 transition-colors ${isDarkMode ? 'border-gray-700 hover:bg-black' : 'hover:bg-gray-50'}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Удалить
                </button>
              </div>
              {w.source && (
                <div className="absolute left-2 top-2 text-[10px] px-2 py-0.5 rounded bg-white/80 border">{w.source}</div>
              )}
            </div>
          ))}
        </div>
      )}
      
      {/* Progress Indicator */}
      <div className="mt-6">
        <div className={`h-1 rounded-full transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-gray-200'}`}>
          <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300" style={{ width: `${scrollProgress * 100}%` }}></div>
        </div>
        <div className={`text-center mt-2 text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          {scrollProgress < 0.33 && '4 колонки - крупный просмотр'}
          {scrollProgress >= 0.33 && scrollProgress < 0.66 && '6 колонок - средний просмотр'}
          {scrollProgress >= 0.66 && '8 колонок - компактный просмотр'}
        </div>
      </div>
    </div>
  )
}

function QuickApply() {
  const [msg, setMsg] = useState('')
  return (
    <div className="space-y-2">
      <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Коротко о вас и подходящих работах" className="w-full border rounded-xl p-3 min-h-[90px]" />
      <button className="w-full px-3 py-2 rounded-xl bg-black text-white flex items-center justify-center gap-2"><Send className="w-4 h-4" /> Отправить</button>
      <p className="text-xs text-gray-500">Отклик отправится с ссылкой на профиль и последние 3 работы.</p>
    </div>
  )
}

function GalleryPage({ gallery, setGallery, onEditLinks, onAddWork, onCreateEvent, isPreviewMode, setIsPreviewMode, isDarkMode }) {
  return (
    <div className="space-y-6">
      {/* Preview Toggle */}
      <div className="flex items-center justify-between">
        <div></div>
        <button 
          onClick={() => setIsPreviewMode(!isPreviewMode)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            isPreviewMode 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {isPreviewMode ? 'Выйти из превью' : 'Превью'}
        </button>
      </div>
      {/* Gallery Profile Header - 2 separate cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Gallery Info Card */}
        <div className={`border p-6 rounded-2xl shadow-lg ${isDarkMode ? 'bg-black border-gray-800' : 'bg-white'}`}>
          <div className="flex items-start gap-4">
            <img src={gallery.avatar} className="w-24 h-24 rounded-lg object-cover" />
            <div className="flex-1">
              <h1 className={`text-xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Вы — {gallery.name}</h1>
              <p className={`mb-3 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{gallery.tagline} · {gallery.city}</p>
              
              {/* Social Links */}
              <div className="flex gap-2 mb-3">
                {gallery.socials?.instagram && (
                  <a href={gallery.socials.instagram} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-pink-500 text-white rounded-lg text-xs font-medium hover:bg-pink-600 transition-colors">
                    IG
                  </a>
                )}
                {gallery.socials?.website && (
                  <a href={gallery.socials.website} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-black text-white rounded-lg text-xs font-medium hover:bg-black transition-colors">
                    WEB
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Create Event Card */}
        {!isPreviewMode && (
        <div className={`border p-6 rounded-2xl shadow-lg ${isDarkMode ? 'bg-black border-gray-800' : 'bg-gradient-to-r from-purple-50 to-pink-50'}`}>
          <div className="flex flex-col h-full">
            <div className="flex-1">
              <h3 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Мероприятия галереи</h3>
              <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Создавайте выставки, open calls, приглашайте художников</p>
            </div>
            <button onClick={onCreateEvent} className="w-full px-4 py-3 bg-black text-white rounded-lg hover:bg-black transition-colors flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> Создать мероприятие
            </button>
          </div>
        </div>
        )}
      </div>
      
      <div className={`border p-5 ${isDarkMode ? 'bg-black border-gray-800' : 'bg-white'}`}>
        <div className="flex items-start justify-between mb-2">
          <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>О галерее</h3>
          {!isPreviewMode && (
            <button onClick={()=> setEditingAbout({ kind:'gallery', text: gallery.about || '' })} className="px-2 py-1 border text-sm">Редактировать</button>
          )}
        </div>
        <div className={`text-sm leading-6 whitespace-pre-wrap ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          {(gallery.about) || (isPreviewMode ? `${gallery.tagline}.` : `Кураторские интересы и ориентиры галереи. Опишите формат выставок, темы и условия open call.`)}
        </div>
      </div>

      {/* Video Block for Gallery */}
      <div className={`rounded-2xl border shadow-lg p-6 transition-colors duration-300 ${isDarkMode ? 'bg-black border-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>О нашей галерее</h3>
        <div className="relative rounded-lg overflow-hidden" style={{ height: '360px' }}>
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/x75YHx2Z8mI"
            title="О нашей галерее"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="rounded-lg"
          ></iframe>
          <div className="absolute top-4 right-4">
            <button 
              onClick={() => window.open('https://www.youtube.com/watch?v=x75YHx2Z8mI', '_blank')}
              className="px-3 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              YouTube
            </button>
          </div>
        </div>
      </div>

      {/* Instagram Stories Block for Gallery */}
      <div className={`border p-6 rounded-2xl shadow-lg ${isDarkMode ? 'bg-black border-gray-800' : 'bg-white'}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>IG Последние сторис</h3>
          <button className={`text-sm transition-colors ${isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'}`}>Посмотреть все</button>
        </div>
        
        <div className="grid grid-cols-4 gap-4">
          {/* Story 1 */}
          <div className="relative group cursor-pointer">
            <div className="aspect-square bg-gradient-to-br from-pink-500 via-purple-500 to-pink-600 rounded-2xl p-1 shadow-lg">
              <div className="w-full h-full bg-white rounded-xl p-1">
                <div className="w-full h-full rounded-lg overflow-hidden relative">
                  <img src={ART_IMAGES[4]} 
                    className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white rounded-full border-2 border-white shadow-md flex items-center justify-center">
              <span className="text-xs">🏛️</span>
            </div>
            <div className="mt-2 text-center">
              <p className="text-xs text-gray-600 line-clamp-1">Выставка</p>
            </div>
          </div>

          {/* Story 2 */}
          <div className="relative group cursor-pointer">
            <div className="aspect-square bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 rounded-2xl p-1 shadow-lg">
              <div className="w-full h-full bg-white rounded-xl p-1">
                <div className="w-full h-full rounded-lg overflow-hidden relative">
                  <img src={ART_IMAGES[7]} 
                    className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white rounded-full border-2 border-white shadow-md flex items-center justify-center">
              <span className="text-xs">🎨</span>
            </div>
            <div className="mt-2 text-center">
              <p className="text-xs text-gray-600 line-clamp-1">Художники</p>
            </div>
          </div>

          {/* Story 3 */}
          <div className="relative group cursor-pointer">
            <div className="aspect-square bg-gradient-to-br from-green-500 via-teal-500 to-green-600 rounded-2xl p-1 shadow-lg">
              <div className="w-full h-full bg-white rounded-xl p-1">
                <div className="w-full h-full rounded-lg overflow-hidden relative">
                  <img src={ART_IMAGES[12]} 
                    className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white rounded-full border-2 border-white shadow-md flex items-center justify-center">
              <span className="text-xs">✨</span>
            </div>
            <div className="mt-2 text-center">
              <p className="text-xs text-gray-600 line-clamp-1">Открытие</p>
            </div>
          </div>

          {/* Story 4 */}
          <div className="relative group cursor-pointer">
            <div className="aspect-square bg-gradient-to-br from-orange-500 via-red-500 to-orange-600 rounded-2xl p-1 shadow-lg">
              <div className="w-full h-full bg-white rounded-xl p-1">
                <div className="w-full h-full rounded-lg overflow-hidden relative">
                  <img src={ART_IMAGES[3]} 
                    className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white rounded-full border-2 border-white shadow-md flex items-center justify-center">
              <span className="text-xs">📸</span>
            </div>
            <div className="mt-2 text-center">
              <p className="text-xs text-gray-600 line-clamp-1">За кулисами</p>
            </div>
          </div>
        </div>
        
        <div className="mt-6 text-center">
          <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
            <span className="text-sm font-medium">+ Создать новую сторис</span>
          </button>
        </div>
      </div>
      
      {/* Friends/Followers Section for Gallery */}
      <FollowersBlock isDarkMode={false} profileType="gallery" />
      <div className="border bg-white p-5">
        <h3 className="font-semibold mb-3">Карта работ/кейсов</h3>
        <YandexMap 
          items={(gallery.portfolio||[]).filter(w=>w.lat&&w.lon).map((w,i)=>({ 
            id:w.id||`ex${i}`, 
            name:w.title||'Кейс', 
            role:'gallery', 
            city:gallery.city||'', 
            country:'', 
            lat:w.lat, 
            lon:w.lon 
          }))} 
          onPick={()=>{}} 
          height={300}
          artist={null}
          gallery={gallery}
        />
      </div>
      <div className="border bg-white p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Портфолио галереи</h3>
          <div className="flex gap-2">
            <button onClick={onEditLinks} className="px-3 py-2 rounded-xl border flex items-center gap-2"><Pencil className="w-4 h-4" /> Ссылки</button>
            <button onClick={onAddWork} className="px-3 py-2 rounded-xl bg-black text-white flex items-center gap-2"><Plus className="w-4 h-4" /> Добавить кейс</button>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {gallery.portfolio.map((w) => (
            <div key={w.id} className="relative overflow-hidden">
              <div className="aspect-[4/3] bg-gray-100">
                {w.img ? <img src={w.img} className="w-full h-full object-cover" /> : <div className="w-full h-full grid place-items-center text-gray-400"><ImageIcon className="w-8 h-8" /></div>}
              </div>
              <div className="pt-3 space-y-2">
                {w.price && <div className="text-base font-semibold">{w.price}</div>}
                <div className="text-[15px] font-medium leading-5">{w.title || 'Без названия'}</div>
                {w.desc && <div className="text-sm text-gray-600">{w.desc}</div>}
              </div>
              <div className="pt-2 flex gap-2">
                <button className="px-3 py-1 rounded-lg border text-sm flex items-center gap-2"><Pencil className="w-4 h-4" /> Редактировать</button>
                <button onClick={() => setGallery((g) => ({ ...g, portfolio: g.portfolio.filter((x) => x.id !== w.id) }))} className="px-3 py-1 rounded-lg border text-sm text-red-600 flex items-center gap-2"><Trash2 className="w-4 h-4" /> Удалить</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gallery Comments Section */}
      <div className="border bg-white p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Отзывы и комментарии</h3>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            Обновлено сегодня
          </div>
        </div>
        
        <div className="space-y-4">
          {GALLERY_COMMENTS.map((comment) => (
            <div key={comment.id} className="border-l-2 border-gray-200 pl-4 py-2">
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full ${comment.avatar.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {comment.avatar.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{comment.author}</span>
                    <span className="text-xs text-gray-500">{comment.role}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-400">{comment.time}</span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{comment.text}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-500 transition-colors">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                      {comment.likes}
                    </button>
                    <button className="text-xs text-gray-500 hover:text-blue-500 transition-colors">
                      Ответить
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t">
          <button className="w-full py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors">
            Показать все отзывы (24)
          </button>
        </div>
      </div>
    </div>
  )
}

function LinksPanel({ socials }) {
  return (
      <div className="border bg-white p-5">
      <h3 className="font-semibold mb-2">Ссылки</h3>
      <div className="space-y-2">
        {Object.entries(socials).map(([k, v]) => (
          <a key={k} href={v} target="_blank" rel="noreferrer" className="group flex items-center justify-between w-full border rounded-xl px-3 py-2 hover:shadow-sm">
            <span className="capitalize">{k}</span>
            <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100" />
          </a>
        ))}
      </div>
    </div>
  )
}

function TipsPanel({ kind }) {
  return (
    <div className="rounded-3xl border bg-white p-5">
      <h3 className="font-semibold mb-2">Подсказки</h3>
      {kind === 'artist' ? (
        <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
          <li>Добавьте 3–6 ключевых работ — лаконично, без лишнего.</li>
          <li>В описании укажите материал, размер, год.</li>
          <li>Ссылки: Behance/IG/сайт — проверьте, что открываются.</li>
        </ul>
      ) : (
        <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
          <li>В Open Call чётко опишите требования и дедлайн.</li>
          <li>Приложите пример экспозиций или темы.</li>
          <li>Укажите контактный email для связи.</li>
        </ul>
      )}
    </div>
  )
}

function ImportSources({ onClose, onAddLinks, onMockFetch, onUpload }) {
  const [vals, setVals] = useState({ instagram:'', behance:'', dribbble:'', artstation:'', website:'' })
  const mockFrom = (source) => {
    const pick = [
      ART_IMAGES[0],
      ART_IMAGES[1],
      ART_IMAGES[7],
      ART_IMAGES[9],
    ]
    const items = pick.slice(0,3).map((src, i)=> ({ id:`imp-${source}-${Date.now()}-${i}`, title:`Импорт из ${source}`, img:src, desc:source, price:'' , source }))
    onMockFetch(items)
  }
  const uploadLocal = (files) => {
    const items = Array.from(files).slice(0,6).map((f,i)=> ({ id:`upl-${Date.now()}-${i}`, title:f.name, img:URL.createObjectURL(f), desc:'Загружено', price:'' , source:'local' }))
    onUpload(items)
  }
  return (
    <div className="p-4 space-y-4">
      <div className="grid sm:grid-cols-2 gap-3">
        {Object.keys(vals).map((k)=> (
          <Field key={k} label={k}>
            <input value={vals[k]} onChange={(e)=> setVals({ ...vals, [k]: e.target.value })} className="w-full border rounded-xl px-3 py-2" placeholder={`https://${k}.com/...`} />
          </Field>
        ))}
      </div>
      <div className="flex gap-2">
        <button onClick={()=> onAddLinks(vals)} className="px-3 py-2 rounded-xl border">Сохранить ссылки</button>
        <button onClick={()=> mockFrom('Instagram')} className="px-3 py-2 rounded-xl border bg-pink-50">+ 3 из Instagram (демо)</button>
        <button onClick={()=> mockFrom('Behance')} className="px-3 py-2 rounded-xl border bg-blue-50">+ 3 из Behance (демо)</button>
      </div>
      <div className="space-y-2">
        <div className="font-medium">Загрузить с компьютера</div>
        <input type="file" multiple onChange={(e)=> uploadLocal(e.target.files)} />
        <div className="text-xs text-gray-500">Поддерживается мультизагрузка; превью появятся сразу, данные не покидают ваш браузер.</div>
      </div>
    </div>
  )
}

function EventsPage({ events, onApply }) {
  const [q, setQ] = useState('')
  const filtered = useMemo(() => {
    const k = q.toLowerCase()
    return events.filter((e) => (e.title + e.host + e.location + e.brief).toLowerCase().includes(k))
  }, [q, events])
  return (
    <div className="md:col-span-12 space-y-4 w-full">
      <div className="rounded-2xl border bg-white p-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Поиск по событиям" className="w-full rounded-2xl border px-9 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black" />
        </div>
      </div>
      {filtered.map((e) => (
        <div key={e.id} className="rounded-3xl border bg-white p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm text-gray-600">{e.host} • {e.location}</div>
              <h3 className="font-semibold text-lg">{e.title}</h3>
              <div className="text-sm text-gray-600 flex items-center gap-2 mt-1"><Calendar className="w-4 h-4" /> Дедлайн: {e.deadline}</div>
            </div>
            <button onClick={() => onApply(e)} className="px-4 py-2 rounded-xl bg-black text-white">Подать заявку</button>
          </div>
          <p className="text-gray-700 mt-3">{e.brief}</p>
        </div>
      ))}
      {filtered.length === 0 && <div className="text-center text-gray-500">Ничего не найдено</div>}
    </div>
  )
}

function OpenCallForm({ onSave, defaults }) {
  const [title, setTitle] = useState('')
  const [host, setHost] = useState(defaults.host || '')
  const [location, setLocation] = useState(defaults.location || '')
  const [deadline, setDeadline] = useState('2025-12-31')
  const [brief, setBrief] = useState('')
  return (
    <div className="p-4 space-y-3">
      <Field label="Название события"><input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded-xl px-3 py-2" placeholder="Open Call: Тема" /></Field>
      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="Организатор"><input value={host} onChange={(e) => setHost(e.target.value)} className="w-full border rounded-xl px-3 py-2" /></Field>
        <Field label="Локация"><input value={location} onChange={(e) => setLocation(e.target.value)} className="w-full border rounded-xl px-3 py-2" /></Field>
      </div>
      <Field label="Дедлайн (ГГГГ‑ММ‑ДД)"><input value={deadline} onChange={(e) => setDeadline(e.target.value)} className="w-full border rounded-xl px-3 py-2" /></Field>
      <Field label="Описание / требования"><textarea value={brief} onChange={(e) => setBrief(e.target.value)} className="w-full border rounded-xl px-3 py-2 min-h-[120px]" placeholder="Формат, требования к портфолио, условия участия" /></Field>
      <div className="flex justify-end gap-2 pt-2"><button onClick={() => onSave({ title, host, location, deadline, brief })} className="px-4 py-2 rounded-xl bg-black text-white">Опубликовать</button></div>
    </div>
  )
}

function ApplyForm({ eventItem, artist, onDone }) {
  const [name, setName] = useState(artist.name)
  const [email, setEmail] = useState('artist@example.com')
  const [message, setMessage] = useState(`Здравствуйте! Хочу подать заявку на «${eventItem.title}». Во вложении — портфолио и ссылки.`)
  const [links, setLinks] = useState(Object.values(artist.socials).join('\n'))
  const [attach, setAttach] = useState('')
  return (
    <div className="p-4 space-y-3">
      <div className="rounded-xl bg-gray-50 p-3 text-sm text-gray-700">
        <div className="font-medium">{eventItem.title}</div>
        <div className="text-gray-600">{eventItem.host} • {eventItem.location} • Дедлайн: {eventItem.deadline}</div>
      </div>
      <Field label="Имя"><input value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded-xl px-3 py-2" /></Field>
      <Field label="Email"><input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-xl px-3 py-2" /></Field>
      <Field label="Сообщение куратору"><textarea value={message} onChange={(e) => setMessage(e.target.value)} className="w-full border rounded-xl px-3 py-2 min-h-[120px]" /></Field>
      <Field label="Ссылки (по одной в строке)"><textarea value={links} onChange={(e) => setLinks(e.target.value)} className="w-full border rounded-xl px-3 py-2 min-h-[90px]" /></Field>
      <Field label="Вложение (URL на PDF/Drive)"><input value={attach} onChange={(e) => setAttach(e.target.value)} className="w-full border rounded-xl px-3 py-2" placeholder="https://drive.google.com/..." /></Field>
      <div className="flex justify-end gap-2 pt-2"><button onClick={onDone} className="px-4 py-2 rounded-xl bg-black text-white flex items-center gap-2"><Send className="w-4 h-4" /> Отправить заявку</button></div>
    </div>
  )
}

function AddWorkForm({ onSave }) {
  const [title, setTitle] = useState('')
  const [img, setImg] = useState('')
  const [desc, setDesc] = useState('')
  const [price, setPrice] = useState('')
  return (
    <div className="p-4 space-y-3">
      <Field label="Название"><input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded-xl px-3 py-2" placeholder="Например: Серия — Переход" /></Field>
      <Field label="URL изображения"><input value={img} onChange={(e) => setImg(e.target.value)} className="w-full border rounded-xl px-3 py-2" placeholder="https://..." /></Field>
      <Field label="Цена (необязательно)"><input value={price} onChange={(e) => setPrice(e.target.value)} className="w-full border rounded-xl px-3 py-2" placeholder="например: $500" /></Field>
      <Field label="Описание"><textarea value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full border rounded-xl px-3 py-2 min-h-[90px]" placeholder="Материал, год, размер и т.п." /></Field>
      <div className="flex justify-end gap-2 pt-2"><button onClick={() => onSave({ title, img, desc, price })} className="px-4 py-2 rounded-xl bg-black text-white">Сохранить</button></div>
    </div>
  )
}

function EditLinksForm({ current, onSave }) {
  const [vals, setVals] = useState(current)
  return (
    <div className="p-4 space-y-3">
      {Object.keys(vals).map((k) => (
        <Field key={k} label={k}><input value={vals[k]} onChange={(e) => setVals({ ...vals, [k]: e.target.value })} className="w-full border rounded-xl px-3 py-2" placeholder={`https://${k}.com/username`} /></Field>
      ))}
      <div className="flex justify-between pt-2">
        <button onClick={() => setVals({ ...vals, telegram: vals.telegram || 'https://t.me/username' })} className="px-3 py-2 rounded-xl border">+ Telegram</button>
        <button onClick={() => onSave(vals)} className="px-4 py-2 rounded-xl bg-black text-white">Сохранить</button>
      </div>
    </div>
  )
}

// Artist Event Form - форма создания мероприятия для художника
function ArtistEventForm({ artist, onClose, onComplete }) {
  const [step, setStep] = useState(1) // 1-4 шаги
  const [eventData, setEventData] = useState({
    title: '',
    description: '',
    type: 'exhibition', // exhibition, meetup, workshop, openStudio
    dateStart: '',
    dateEnd: '',
    timeStart: '',
    timeEnd: '',
    location: '',
    address: '',
    city: artist?.city || '',
    maxParticipants: '',
    isOnline: false,
    onlineLink: '',
    conditions: '',
    requirements: '',
    isFree: true,
    price: '',
    invitedPeople: [],
    contactWhatsapp: '',
    contactTelegram: '',
    contactEmail: ''
  })

  const eventTypes = [
    { id: 'exhibition', label: 'Выставка', icon: '🎨', desc: 'Персональная или групповая выставка работ' },
    { id: 'meetup', label: 'Встреча', icon: '☕', desc: 'Неформальная встреча с художниками' },
    { id: 'workshop', label: 'Мастер-класс', icon: '🎓', desc: 'Обучающее мероприятие' },
    { id: 'openStudio', label: 'Открытая мастерская', icon: '🏠', desc: 'Приглашение в свою студию' },
  ]

  const handleSubmit = () => {
    const completeEvent = {
      id: `event-artist-${Date.now()}`,
      ...eventData,
      host: artist?.name || 'Художник',
      hostType: 'artist',
      hostAvatar: artist?.avatar,
      createdAt: new Date().toISOString()
    }
    onComplete(completeEvent)
  }

  return (
    <div className="p-4 max-h-[80vh] overflow-y-auto">
      {/* Progress indicator */}
      <div className="flex items-center justify-center gap-2 mb-6">
        {[1, 2, 3, 4].map(s => (
          <div key={s} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step === s ? 'bg-purple-600 text-white' : step > s ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              {step > s ? '✓' : s}
            </div>
            {s < 4 && <div className={`w-8 h-0.5 ${step > s ? 'bg-green-500' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      {/* Step 1: Event Type & Basic Info */}
      {step === 1 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Тип мероприятия</h3>
          <div className="grid grid-cols-2 gap-3">
            {eventTypes.map(type => (
              <button
                key={type.id}
                onClick={() => setEventData({ ...eventData, type: type.id })}
                className={`p-4 border-2 rounded-xl text-left transition-all ${
                  eventData.type === type.id 
                    ? 'border-purple-600 bg-purple-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-2">{type.icon}</div>
                <div className="font-medium">{type.label}</div>
                <div className="text-xs text-gray-500">{type.desc}</div>
              </button>
            ))}
          </div>
          
          <div className="space-y-3 mt-4">
            <div>
              <label className="block text-sm font-medium mb-1">Название мероприятия *</label>
              <input
                type="text"
                value={eventData.title}
                onChange={(e) => setEventData({ ...eventData, title: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="Например: Выставка 'Новые горизонты'"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Описание</label>
              <textarea
                value={eventData.description}
                onChange={(e) => setEventData({ ...eventData, description: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                rows={3}
                placeholder="Расскажите о мероприятии..."
              />
            </div>
          </div>
          
          <div className="flex justify-end mt-4">
            <button
              onClick={() => setStep(2)}
              disabled={!eventData.title}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Далее →
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Date, Time & Location */}
      {step === 2 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Дата, время и место</h3>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Дата начала *</label>
              <input
                type="date"
                value={eventData.dateStart}
                onChange={(e) => setEventData({ ...eventData, dateStart: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Дата окончания</label>
              <input
                type="date"
                value={eventData.dateEnd}
                onChange={(e) => setEventData({ ...eventData, dateEnd: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Время начала</label>
              <input
                type="time"
                value={eventData.timeStart}
                onChange={(e) => setEventData({ ...eventData, timeStart: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Время окончания</label>
              <input
                type="time"
                value={eventData.timeEnd}
                onChange={(e) => setEventData({ ...eventData, timeEnd: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
          </div>

          {/* Online toggle */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <input
              type="checkbox"
              id="isOnline"
              checked={eventData.isOnline}
              onChange={(e) => setEventData({ ...eventData, isOnline: e.target.checked })}
              className="w-4 h-4"
            />
            <label htmlFor="isOnline" className="text-sm">Онлайн мероприятие</label>
          </div>

          {eventData.isOnline ? (
            <div>
              <label className="block text-sm font-medium mb-1">Ссылка на трансляцию</label>
              <input
                type="url"
                value={eventData.onlineLink}
                onChange={(e) => setEventData({ ...eventData, onlineLink: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="https://zoom.us/..."
              />
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1">Город *</label>
                <input
                  type="text"
                  value={eventData.city}
                  onChange={(e) => setEventData({ ...eventData, city: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Москва"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Название места</label>
                <input
                  type="text"
                  value={eventData.location}
                  onChange={(e) => setEventData({ ...eventData, location: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Галерея 'Арт-пространство'"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Адрес</label>
                <input
                  type="text"
                  value={eventData.address}
                  onChange={(e) => setEventData({ ...eventData, address: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="ул. Примерная, 123"
                />
              </div>
            </div>
          )}
          
          <div className="flex justify-between mt-4">
            <button onClick={() => setStep(1)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">
              ← Назад
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!eventData.dateStart || (!eventData.isOnline && !eventData.city)}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Далее →
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Conditions & Price */}
      {step === 3 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Условия участия</h3>
          
          <div>
            <label className="block text-sm font-medium mb-1">Максимум участников</label>
            <input
              type="number"
              value={eventData.maxParticipants}
              onChange={(e) => setEventData({ ...eventData, maxParticipants: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Без ограничений"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Требования к участникам</label>
            <textarea
              value={eventData.requirements}
              onChange={(e) => setEventData({ ...eventData, requirements: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
              rows={2}
              placeholder="Например: портфолио, опыт работы..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Дополнительные условия</label>
            <textarea
              value={eventData.conditions}
              onChange={(e) => setEventData({ ...eventData, conditions: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
              rows={2}
              placeholder="Условия размещения работ, договор и т.д."
            />
          </div>

          {/* Price toggle */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <input
              type="checkbox"
              id="isFree"
              checked={eventData.isFree}
              onChange={(e) => setEventData({ ...eventData, isFree: e.target.checked })}
              className="w-4 h-4"
            />
            <label htmlFor="isFree" className="text-sm">Бесплатное участие</label>
          </div>
          
          {!eventData.isFree && (
            <div>
              <label className="block text-sm font-medium mb-1">Стоимость участия</label>
              <input
                type="text"
                value={eventData.price}
                onChange={(e) => setEventData({ ...eventData, price: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="1000 ₽"
              />
            </div>
          )}
          
          <div className="flex justify-between mt-4">
            <button onClick={() => setStep(2)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">
              ← Назад
            </button>
            <button
              onClick={() => setStep(4)}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              Далее →
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Contacts & Review */}
      {step === 4 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Контакты для связи</h3>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <input
                type="text"
                value={eventData.contactWhatsapp}
                onChange={(e) => setEventData({ ...eventData, contactWhatsapp: e.target.value })}
                className="flex-1 border rounded-lg px-3 py-2"
                placeholder="WhatsApp номер"
              />
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </div>
              <input
                type="text"
                value={eventData.contactTelegram}
                onChange={(e) => setEventData({ ...eventData, contactTelegram: e.target.value })}
                className="flex-1 border rounded-lg px-3 py-2"
                placeholder="@username в Telegram"
              />
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <input
                type="email"
                value={eventData.contactEmail}
                onChange={(e) => setEventData({ ...eventData, contactEmail: e.target.value })}
                className="flex-1 border rounded-lg px-3 py-2"
                placeholder="email@example.com"
              />
            </div>
          </div>

          {/* Review summary */}
          <div className="mt-6 p-4 bg-gray-50 rounded-xl space-y-2">
            <h4 className="font-semibold">Обзор мероприятия</h4>
            <div className="text-sm space-y-1">
              <p><span className="text-gray-500">Тип:</span> {eventTypes.find(t => t.id === eventData.type)?.label}</p>
              <p><span className="text-gray-500">Название:</span> {eventData.title}</p>
              <p><span className="text-gray-500">Дата:</span> {eventData.dateStart} {eventData.dateEnd ? `- ${eventData.dateEnd}` : ''}</p>
              <p><span className="text-gray-500">Место:</span> {eventData.isOnline ? 'Онлайн' : `${eventData.city}${eventData.location ? `, ${eventData.location}` : ''}`}</p>
              <p><span className="text-gray-500">Участие:</span> {eventData.isFree ? 'Бесплатно' : eventData.price}</p>
            </div>
          </div>
          
          <div className="flex justify-between mt-4">
            <button onClick={() => setStep(3)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">
              ← Назад
            </button>
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 font-semibold"
            >
              🎉 Создать мероприятие
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// Event Flow Manager - управление всем процессом создания мероприятия
function EventFlowManager({ gallery, onClose, onComplete, setNotifications, setTab, setHomeView, setArtworkSelectionMode, setTempSelectedArtworks, setModal }) {
  const [step, setStep] = useState('create') // 'create' | 'addPeople' | 'addArtworks' | 'selectVenue' | 'review'
  const [eventData, setEventData] = useState(null)
  const [selectedPeople, setSelectedPeople] = useState([])
  const [selectedArtworks, setSelectedArtworks] = useState([])
  const [selectedVenue, setSelectedVenue] = useState(null)
  const [searchMode, setSearchMode] = useState(null) // 'people' | 'artworks' | null

  const handleCreateEvent = (data) => {
    setEventData(data)
    setStep('addPeople')
  }

  const handleAddPerson = (person, role = 'participant') => {
    if (!selectedPeople.find(p => p.id === person.id)) {
      setSelectedPeople([...selectedPeople, { ...person, role }])
      // Отправляем уведомление художнику
      setNotifications(prev => [...prev, {
        id: `notif-${Date.now()}`,
        text: `${gallery.name} добавил вас в мероприятие "${eventData.title}"`,
        read: false,
        type: 'event_invite',
        eventId: eventData.id,
        galleryName: gallery.name
      }])
    }
  }

  const handleAddArtwork = (artwork) => {
    if (!selectedArtworks.find(a => a.id === artwork.id)) {
      setSelectedArtworks([...selectedArtworks, artwork])
      // Отправляем уведомление владельцу работы
      setNotifications(prev => [...prev, {
        id: `notif-${Date.now()}`,
        text: `${gallery.name} добавил вашу работу "${artwork.title}" в мероприятие "${eventData.title}"`,
        read: false,
        type: 'artwork_added',
        eventId: eventData.id,
        galleryName: gallery.name
      }])
    }
  }

  const handleComplete = () => {
    const completeEvent = {
      ...eventData,
      participants: selectedPeople,
      artworks: selectedArtworks,
      venue: selectedVenue,
      id: `event-${Date.now()}`
    }
    onComplete(completeEvent)
    onClose()
  }

  return (
    <div className="p-4 max-h-[80vh] overflow-y-auto">
      {/* Progress Steps */}
      <div className="mb-6 flex items-center justify-between">
        <StepIndicator active={step === 'create'} completed={eventData !== null} label="1. Создание" />
        <div className="flex-1 h-0.5 bg-gray-200 mx-2" />
        <StepIndicator active={step === 'addPeople'} completed={selectedPeople.length > 0} label="2. Участники" />
        <div className="flex-1 h-0.5 bg-gray-200 mx-2" />
        <StepIndicator active={step === 'addArtworks'} completed={selectedArtworks.length > 0} label="3. Работы" />
        <div className="flex-1 h-0.5 bg-gray-200 mx-2" />
        <StepIndicator active={step === 'selectVenue'} completed={selectedVenue !== null} label="4. Место" />
        <div className="flex-1 h-0.5 bg-gray-200 mx-2" />
        <StepIndicator active={step === 'review'} label="5. Обзор" />
      </div>

      {/* Step Content */}
      {step === 'create' && (
        <CreateEventFormStep gallery={gallery} onNext={handleCreateEvent} />
      )}

      {step === 'addPeople' && (
        <AddPeopleStep 
          selectedPeople={selectedPeople} 
          onAddPerson={handleAddPerson}
          onRemovePerson={(id) => setSelectedPeople(selectedPeople.filter(p => p.id !== id))}
          onNext={() => setStep('addArtworks')}
          onBack={() => setStep('create')}
          gallery={gallery}
        />
      )}

      {step === 'addArtworks' && (
        <AddArtworksStep 
          selectedArtworks={selectedArtworks}
          onAddArtwork={handleAddArtwork}
          onRemoveArtwork={(id) => setSelectedArtworks(selectedArtworks.filter(a => a.id !== id))}
          onNext={() => setStep('selectVenue')}
          onBack={() => setStep('addPeople')}
          setTab={setTab}
          setHomeView={setHomeView}
          setArtworkSelectionMode={setArtworkSelectionMode}
          setTempSelectedArtworks={setTempSelectedArtworks}
          setModal={setModal}
        />
      )}

      {step === 'selectVenue' && (
        <SelectVenueStep 
          selectedVenue={selectedVenue}
          onSelectVenue={setSelectedVenue}
          onNext={() => setStep('review')}
          onBack={() => setStep('addArtworks')}
          gallery={gallery}
        />
      )}

      {step === 'review' && (
        <ReviewEventStep 
          eventData={eventData}
          selectedPeople={selectedPeople}
          selectedArtworks={selectedArtworks}
          selectedVenue={selectedVenue}
          onComplete={handleComplete}
          onBack={() => setStep('selectVenue')}
        />
      )}
    </div>
  )
}

// Step Indicator Component
function StepIndicator({ active, completed, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
        completed ? 'bg-green-500 text-white' : active ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-500'
      }`}>
        {completed ? '✓' : label.charAt(0)}
      </div>
      <div className={`text-xs mt-1 whitespace-nowrap ${active ? 'text-blue-600 font-semibold' : 'text-gray-500'}`}>
        {label}
      </div>
    </div>
  )
}

// Step 1: Create Event Form
function CreateEventFormStep({ gallery, onNext }) {
  const [title, setTitle] = useState('')
  const [eventType, setEventType] = useState('exhibition')
  const [deadline, setDeadline] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [brief, setBrief] = useState('')
  const [maxParticipants, setMaxParticipants] = useState('10')

  const handleNext = () => {
    onNext({
      title,
      host: gallery.name,
      location: gallery.city,
      deadline,
      startDate,
      endDate,
      brief,
      eventType,
      maxParticipants: parseInt(maxParticipants)
    })
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Создание мероприятия</h3>
      
      <Field label="Название мероприятия">
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded-xl px-3 py-2" placeholder="Например: Современная графика 2025" />
      </Field>
      
      <Field label="Тип мероприятия">
        <select value={eventType} onChange={(e) => setEventType(e.target.value)} className="w-full border rounded-xl px-3 py-2">
          <option value="exhibition">Выставка</option>
          <option value="open_call">Open Call</option>
          <option value="residency">Резиденция</option>
          <option value="workshop">Мастер-класс</option>
        </select>
      </Field>
      
      <div className="grid grid-cols-2 gap-3">
        <Field label="Дедлайн заявок">
          <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="w-full border rounded-xl px-3 py-2" />
        </Field>
        
        <Field label="Макс. участников">
          <input type="number" value={maxParticipants} onChange={(e) => setMaxParticipants(e.target.value)} className="w-full border rounded-xl px-3 py-2" />
        </Field>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <Field label="Начало">
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full border rounded-xl px-3 py-2" />
        </Field>
        
        <Field label="Окончание">
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full border rounded-xl px-3 py-2" />
        </Field>
      </div>
      
      <Field label="Описание">
        <textarea value={brief} onChange={(e) => setBrief(e.target.value)} className="w-full border rounded-xl px-3 py-2 min-h-[100px]" placeholder="Опишите концепцию..." />
      </Field>
      
      <button onClick={handleNext} disabled={!title} className="w-full px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors disabled:bg-gray-300">
        Далее: Добавить участников
      </button>
    </div>
  )
}

// Step 2: Add People
function AddPeopleStep({ selectedPeople, onAddPerson, onRemovePerson, onNext, onBack, gallery }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState('followers') // 'followers' | 'search'
  const [roleFilter, setRoleFilter] = useState('all') // 'all' | 'artist' | 'guest'
  
  const followers = FRIENDS.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()))
  const searchResults = PEOPLE.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
    !selectedPeople.find(sp => sp.id === p.id)
  )

  const participants = selectedPeople.filter(p => p.role === 'participant')
  const guests = selectedPeople.filter(p => p.role === 'guest')

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Добавить участников</h3>
      
      <div className="flex gap-2 mb-4">
        <button 
          onClick={() => setViewMode('followers')}
          className={`px-4 py-2 rounded-lg ${viewMode === 'followers' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
        >
          Подписчики ({FRIENDS.length})
        </button>
        <button 
          onClick={() => setViewMode('search')}
          className={`px-4 py-2 rounded-lg ${viewMode === 'search' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
        >
          Поиск
        </button>
      </div>

      <input 
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full border rounded-xl px-3 py-2"
        placeholder={viewMode === 'followers' ? "Поиск среди подписчиков..." : "Поиск художников..."}
      />

      {/* Role Selection Tabs */}
      <div className="flex gap-2 mb-4 border-b">
        <button 
          onClick={() => setRoleFilter('all')}
          className={`px-4 py-2 font-medium ${roleFilter === 'all' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
        >
          Все ({selectedPeople.length})
        </button>
        <button 
          onClick={() => setRoleFilter('artist')}
          className={`px-4 py-2 font-medium ${roleFilter === 'artist' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
        >
          Участники ({participants.length})
        </button>
        <button 
          onClick={() => setRoleFilter('guest')}
          className={`px-4 py-2 font-medium ${roleFilter === 'guest' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
        >
          Гости ({guests.length})
        </button>
      </div>

      {/* Selected People */}
      {selectedPeople.length > 0 && (
        <div className="border rounded-lg p-3 bg-green-50">
          <div className="space-y-4">
            {/* Участники */}
            {participants.length > 0 && (roleFilter === 'all' || roleFilter === 'artist') && (
              <div>
                <h4 className="font-semibold text-sm mb-2 text-blue-700">👨‍🎨 Участники ({participants.length})</h4>
                <div className="space-y-2">
                  {participants.map(person => (
                    <div key={person.id} className="flex items-center justify-between bg-white p-2 rounded">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 ${person.color || 'bg-gray-300'} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
                          {person.initials || person.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-medium text-sm">{person.name}</div>
                          <div className="text-xs text-gray-500">{person.city}</div>
                        </div>
                      </div>
                      <button onClick={() => onRemovePerson(person.id)} className="text-red-500 hover:text-red-700">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Гости */}
            {guests.length > 0 && (roleFilter === 'all' || roleFilter === 'guest') && (
              <div>
                <h4 className="font-semibold text-sm mb-2 text-purple-700">🎭 Гости ({guests.length})</h4>
                <div className="space-y-2">
                  {guests.map(person => (
                    <div key={person.id} className="flex items-center justify-between bg-white p-2 rounded">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 ${person.color || 'bg-gray-300'} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
                          {person.initials || person.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-medium text-sm">{person.name}</div>
                          <div className="text-xs text-gray-500">{person.city}</div>
                        </div>
                      </div>
                      <button onClick={() => onRemovePerson(person.id)} className="text-red-500 hover:text-red-700">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Available People */}
      <div className="max-h-60 overflow-y-auto space-y-2">
        {(viewMode === 'followers' ? followers : searchResults).map(person => (
          <div key={person.id} className="flex items-center justify-between border p-3 rounded-lg hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 ${person.color || 'bg-gray-300'} rounded-full flex items-center justify-center text-white text-sm font-bold`}>
                {person.initials || person.name.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="font-medium">{person.name}</div>
                <div className="text-sm text-gray-500">{person.city} • {person.role}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => onAddPerson(person, 'participant')}
                className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
                title="Добавить как участника"
              >
                👨‍🎨 Участник
              </button>
              <button 
                onClick={() => onAddPerson(person, 'guest')}
                className="px-3 py-1 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700"
                title="Добавить как гостя"
              >
                🎭 Гость
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 pt-4">
        <button onClick={onBack} className="flex-1 px-4 py-2 border rounded-xl hover:bg-gray-50">
          Назад
        </button>
        <button onClick={onNext} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
          Далее: Выбрать работы
        </button>
      </div>
    </div>
  )
}

// Step 3: Add Artworks
function AddArtworksStep({ selectedArtworks, onAddArtwork, onRemoveArtwork, onNext, onBack, setTab, setHomeView, setArtworkSelectionMode, setTempSelectedArtworks, setModal }) {
  const [searchQuery, setSearchQuery] = useState('')
  
  // Собираем все работы из INITIAL_ARTIST и других художников
  const allArtworks = [...INITIAL_ARTIST.portfolio, ...PEOPLE.flatMap(p => p.portfolio || [])]
  const filteredArtworks = allArtworks.filter(a => 
    a.title?.toLowerCase().includes(searchQuery.toLowerCase()) &&
    !selectedArtworks.find(sa => sa.id === a.id)
  )

  const handleSelectFromMain = () => {
    setTempSelectedArtworks(selectedArtworks)
    setArtworkSelectionMode({
      type: 'event',
      onComplete: (artworks) => {
        artworks.forEach(artwork => {
          if (!selectedArtworks.find(a => a.id === artwork.id)) {
            onAddArtwork(artwork)
          }
        })
      }
    })
    setTab('home')
    setHomeView('works')
    setModal(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Выбрать работы для выставки</h3>
        <button 
          onClick={handleSelectFromMain}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          Выбрать с главной
        </button>
      </div>
      
      <input 
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full border rounded-xl px-3 py-2"
        placeholder="Поиск работ по названию..."
      />

      {/* Selected Artworks */}
      {selectedArtworks.length > 0 && (
        <div className="border rounded-lg p-3 bg-green-50">
          <h4 className="font-semibold text-sm mb-2">Выбрано работ: {selectedArtworks.length}</h4>
          <div className="grid grid-cols-3 gap-2">
            {selectedArtworks.map(artwork => (
              <div key={artwork.id} className="relative group">
                <img src={artwork.src} className="w-full aspect-square object-cover rounded-lg" />
                <button 
                  onClick={() => onRemoveArtwork(artwork.id)}
                  className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ✕
                </button>
                <div className="text-xs mt-1 truncate">{artwork.title}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Artworks */}
      <div className="max-h-60 overflow-y-auto">
        <div className="grid grid-cols-3 gap-3">
          {filteredArtworks.slice(0, 12).map(artwork => (
            <div key={artwork.id} className="cursor-pointer" onClick={() => onAddArtwork(artwork)}>
              <img src={artwork.src} className="w-full aspect-square object-cover rounded-lg hover:opacity-75 transition-opacity" />
              <div className="text-xs mt-1 truncate">{artwork.title}</div>
              {artwork.price && <div className="text-xs text-gray-500">{artwork.price}</div>}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-4">
        <button onClick={onBack} className="flex-1 px-4 py-2 border rounded-xl hover:bg-gray-50">
          Назад
        </button>
        <button onClick={onNext} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
          Далее: Выбрать место
        </button>
      </div>
    </div>
  )
}

// Step 4: Select Venue
function SelectVenueStep({ selectedVenue, onSelectVenue, onNext, onBack, gallery }) {
  const venues = [
    { id: 'v1', name: gallery.name, address: gallery.city, type: 'main', capacity: '100 человек' },
    { id: 'v2', name: 'Северный зал', address: `${gallery.city}, ул. Ленина 1`, type: 'hall', capacity: '50 человек' },
    { id: 'v3', name: 'Галерея "Неон"', address: 'Москва, Тверская 10', type: 'partner', capacity: '80 человек' },
    { id: 'v4', name: 'Онлайн выставка', address: 'Виртуальное пространство', type: 'online', capacity: 'Неограничено' }
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Выбрать место проведения</h3>
      
      <div className="space-y-3">
        {venues.map(venue => (
          <div 
            key={venue.id}
            onClick={() => onSelectVenue(venue)}
            className={`border p-4 rounded-xl cursor-pointer transition-all ${
              selectedVenue?.id === venue.id ? 'border-blue-500 bg-blue-50' : 'hover:border-gray-400'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold">{venue.name}</h4>
                <p className="text-sm text-gray-600">{venue.address}</p>
                <p className="text-xs text-gray-500 mt-1">Вместимость: {venue.capacity}</p>
              </div>
              {selectedVenue?.id === venue.id && (
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white">
                  ✓
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 pt-4">
        <button onClick={onBack} className="flex-1 px-4 py-2 border rounded-xl hover:bg-gray-50">
          Назад
        </button>
        <button onClick={onNext} disabled={!selectedVenue} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-gray-300">
          Далее: Обзор и завершение
        </button>
      </div>
    </div>
  )
}

// Step 5: Review and Complete
function ReviewEventStep({ eventData, selectedPeople, selectedArtworks, selectedVenue, onComplete, onBack }) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Обзор мероприятия</h3>
      
      <div className="space-y-3">
        <div className="border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Информация о мероприятии</h4>
          <div className="text-sm space-y-1">
            <p><span className="text-gray-500">Название:</span> {eventData.title}</p>
            <p><span className="text-gray-500">Тип:</span> {eventData.eventType}</p>
            <p><span className="text-gray-500">Место:</span> {selectedVenue?.name}</p>
            <p><span className="text-gray-500">Даты:</span> {eventData.startDate} - {eventData.endDate}</p>
          </div>
        </div>

        <div className="border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Участники ({selectedPeople.length})</h4>
          <div className="flex flex-wrap gap-2">
            {selectedPeople.map(person => (
              <div key={person.id} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                {person.name}
              </div>
            ))}
          </div>
        </div>

        <div className="border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Работы ({selectedArtworks.length})</h4>
          <div className="grid grid-cols-4 gap-2">
            {selectedArtworks.slice(0, 8).map(artwork => (
              <img key={artwork.id} src={artwork.src} className="w-full aspect-square object-cover rounded" />
            ))}
          </div>
          {selectedArtworks.length > 8 && (
            <p className="text-sm text-gray-500 mt-2">+{selectedArtworks.length - 8} работ</p>
          )}
        </div>
      </div>

      <div className="flex gap-2 pt-4">
        <button onClick={onBack} className="flex-1 px-4 py-2 border rounded-xl hover:bg-gray-50">
          Назад
        </button>
        <button onClick={onComplete} className="flex-1 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700">
          Создать мероприятие
        </button>
      </div>
    </div>
  )
}

function CreateEventForm({ gallery, onSave }) {
  const [title, setTitle] = useState('')
  const [eventType, setEventType] = useState('exhibition') // exhibition | open_call | residency
  const [deadline, setDeadline] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [brief, setBrief] = useState('')
  const [maxParticipants, setMaxParticipants] = useState('10')
  
  const handleSave = () => {
    onSave({
      title,
      host: gallery.name,
      location: gallery.city,
      deadline,
      startDate,
      endDate,
      brief,
      eventType,
      maxParticipants: parseInt(maxParticipants),
      invitedArtists: [],
      viewers: [],
      applications: [],
      confirmedParticipants: []
    })
  }
  
  return (
    <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
      <Field label="Название мероприятия">
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded-xl px-3 py-2" placeholder="Например: Современная графика 2025" />
      </Field>
      
      <Field label="Тип мероприятия">
        <select value={eventType} onChange={(e) => setEventType(e.target.value)} className="w-full border rounded-xl px-3 py-2">
          <option value="exhibition">Выставка</option>
          <option value="open_call">Open Call</option>
          <option value="residency">Резиденция</option>
          <option value="workshop">Мастер-класс</option>
        </select>
      </Field>
      
      <div className="grid grid-cols-2 gap-3">
        <Field label="Дедлайн заявок">
          <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="w-full border rounded-xl px-3 py-2" />
        </Field>
        
        <Field label="Макс. участников">
          <input type="number" value={maxParticipants} onChange={(e) => setMaxParticipants(e.target.value)} className="w-full border rounded-xl px-3 py-2" />
        </Field>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <Field label="Начало">
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full border rounded-xl px-3 py-2" />
        </Field>
        
        <Field label="Окончание">
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full border rounded-xl px-3 py-2" />
        </Field>
      </div>
      
      <Field label="Описание">
        <textarea value={brief} onChange={(e) => setBrief(e.target.value)} className="w-full border rounded-xl px-3 py-2 min-h-[120px]" placeholder="Опишите концепцию, требования, условия участия..." />
      </Field>
      
      <div className="flex justify-end gap-2 pt-2">
        <button onClick={handleSave} className="px-4 py-2 rounded-xl bg-black text-white hover:bg-black transition-colors">
          Создать и управлять
        </button>
      </div>
    </div>
  )
}

function ManageEventForm({ event, onClose }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [invitedArtists, setInvitedArtists] = useState(event.invitedArtists || [])
  const [viewers, setViewers] = useState(event.viewers || [])
  const [applications, setApplications] = useState(event.applications || [
    { id: 'app1', artistName: 'Мария Иванова', city: 'Москва', portfolio: 'https://...', status: 'pending', appliedAt: '2025-01-15' },
    { id: 'app2', artistName: 'Петр Сидоров', city: 'СПб', portfolio: 'https://...', status: 'pending', appliedAt: '2025-01-16' },
    { id: 'app3', artistName: 'Анна Смирнова', city: 'Казань', portfolio: 'https://...', status: 'pending', appliedAt: '2025-01-17' }
  ])
  const [confirmedParticipants, setConfirmedParticipants] = useState(event.confirmedParticipants || [])
  const [activeTab, setActiveTab] = useState('applications') // applications | invited | viewers | share
  
  const availableArtists = PEOPLE.filter(p => 
    p.role === 'artist' && 
    (p.name + p.city).toLowerCase().includes(searchQuery.toLowerCase()) &&
    !invitedArtists.find(a => a.id === p.id)
  )
  
  const handleInviteArtist = (artist) => {
    setInvitedArtists([...invitedArtists, { ...artist, invitedAt: new Date().toISOString() }])
  }
  
  const handleAddViewer = (person) => {
    setViewers([...viewers, { ...person, addedAt: new Date().toISOString() }])
  }
  
  const handleAcceptApplication = (app) => {
    setApplications(applications.map(a => a.id === app.id ? { ...a, status: 'accepted' } : a))
    setConfirmedParticipants([...confirmedParticipants, { ...app, confirmedAt: new Date().toISOString() }])
  }
  
  const handleRejectApplication = (app) => {
    setApplications(applications.map(a => a.id === app.id ? { ...a, status: 'rejected' } : a))
  }
  
  const shareUrl = `https://artsquare.app/events/${event.id}`
  
  const copyShareLink = () => {
    navigator.clipboard.writeText(shareUrl)
    alert('Ссылка скопирована!')
  }
  
  return (
    <div className="p-4 space-y-4 max-h-[75vh] overflow-y-auto">
      {/* Info Banner */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl">
        <div className="text-sm font-semibold text-gray-900">{event.title}</div>
        <div className="text-xs text-gray-600 mt-1">
          {event.eventType} • Дедлайн: {event.deadline} • Макс: {event.maxParticipants} чел
        </div>
      </div>
      
      {/* Tabs */}
      <div className="flex gap-2 border-b pb-2">
        <button onClick={() => setActiveTab('applications')} className={`px-3 py-1.5 rounded-lg text-sm ${activeTab === 'applications' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
          Заявки ({applications.filter(a => a.status === 'pending').length})
        </button>
        <button onClick={() => setActiveTab('invited')} className={`px-3 py-1.5 rounded-lg text-sm ${activeTab === 'invited' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
          Приглашенные ({invitedArtists.length})
        </button>
        <button onClick={() => setActiveTab('viewers')} className={`px-3 py-1.5 rounded-lg text-sm ${activeTab === 'viewers' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
          Зрители ({viewers.length})
        </button>
        <button onClick={() => setActiveTab('confirmed')} className={`px-3 py-1.5 rounded-lg text-sm ${activeTab === 'confirmed' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
          Подтверждено ({confirmedParticipants.length})
        </button>
        <button onClick={() => setActiveTab('share')} className={`px-3 py-1.5 rounded-lg text-sm ${activeTab === 'share' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
          <Share2 className="w-4 h-4 inline mr-1" /> Поделиться
        </button>
      </div>
      
      {/* Applications Tab */}
      {activeTab === 'applications' && (
        <div className="space-y-3">
          <h3 className="font-semibold text-sm">Заявки на участие</h3>
          {applications.filter(a => a.status === 'pending').length === 0 ? (
            <div className="text-center text-gray-500 py-8 text-sm">Пока нет заявок</div>
          ) : (
            applications.filter(a => a.status === 'pending').map(app => (
              <div key={app.id} className="border rounded-xl p-3 flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">{app.artistName}</div>
                  <div className="text-xs text-gray-600">{app.city} • Подано: {app.appliedAt}</div>
                  <a href={app.portfolio} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">Посмотреть портфолио →</a>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleAcceptApplication(app)} className="px-3 py-1.5 bg-green-500 text-white rounded-lg text-xs hover:bg-green-600">
                    Принять
                  </button>
                  <button onClick={() => handleRejectApplication(app)} className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs hover:bg-red-600">
                    Отклонить
                  </button>
                </div>
              </div>
            ))
          )}
          
          {/* Accepted/Rejected */}
          {applications.filter(a => a.status !== 'pending').length > 0 && (
            <div className="mt-4 pt-4 border-t">
              <h4 className="text-xs font-semibold text-gray-500 mb-2">Обработанные</h4>
              {applications.filter(a => a.status !== 'pending').map(app => (
                <div key={app.id} className="text-xs text-gray-600 py-1">
                  {app.artistName} - <span className={app.status === 'accepted' ? 'text-green-600' : 'text-red-600'}>{app.status === 'accepted' ? 'Принят' : 'Отклонен'}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      
      {/* Invited Tab */}
      {activeTab === 'invited' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm">Приглашенные художники</h3>
            <div className="relative w-64">
              <Search className="w-4 h-4 absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                placeholder="Поиск художников..." 
                className="w-full border rounded-lg px-8 py-1.5 text-xs"
              />
            </div>
          </div>
          
          {invitedArtists.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-gray-500">Приглашены ({invitedArtists.length})</h4>
              {invitedArtists.map(artist => (
                <div key={artist.id} className="border rounded-lg p-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src={artist.avatar} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <div className="text-xs font-medium">{artist.name}</div>
                      <div className="text-xs text-gray-500">{artist.city}</div>
                    </div>
                  </div>
                  <button onClick={() => setInvitedArtists(invitedArtists.filter(a => a.id !== artist.id))} className="text-xs text-red-600 hover:underline">
                    Удалить
                  </button>
                </div>
              ))}
            </div>
          )}
          
          {searchQuery && availableArtists.length > 0 && (
            <div className="space-y-2 mt-4 pt-4 border-t">
              <h4 className="text-xs font-semibold text-gray-500">Доступные художники</h4>
              {availableArtists.slice(0, 5).map(artist => (
                <div key={artist.id} className="border rounded-lg p-2 flex items-center justify-between bg-gray-50">
                  <div className="flex items-center gap-2">
                    <img src={artist.avatar} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <div className="text-xs font-medium">{artist.name}</div>
                      <div className="text-xs text-gray-500">{artist.city}</div>
                    </div>
                  </div>
                  <button onClick={() => handleInviteArtist(artist)} className="px-2 py-1 bg-black text-white rounded text-xs hover:bg-black">
                    + Пригласить
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      
      {/* Viewers Tab */}
      {activeTab === 'viewers' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm">Зрители</h3>
            <div className="relative w-64">
              <Search className="w-4 h-4 absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                placeholder="Добавить зрителя..." 
                className="w-full border rounded-lg px-8 py-1.5 text-xs"
              />
            </div>
          </div>
          
          {viewers.length > 0 && (
            <div className="space-y-2">
              {viewers.map(viewer => (
                <div key={viewer.id} className="border rounded-lg p-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src={viewer.avatar} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <div className="text-xs font-medium">{viewer.name}</div>
                      <div className="text-xs text-gray-500">{viewer.city}</div>
                    </div>
                  </div>
                  <button onClick={() => setViewers(viewers.filter(v => v.id !== viewer.id))} className="text-xs text-red-600 hover:underline">
                    Удалить
                  </button>
                </div>
              ))}
            </div>
          )}
          
          {searchQuery && PEOPLE.filter(p => 
            (p.name + p.city).toLowerCase().includes(searchQuery.toLowerCase()) &&
            !viewers.find(v => v.id === p.id)
          ).length > 0 && (
            <div className="space-y-2 mt-4 pt-4 border-t">
              <h4 className="text-xs font-semibold text-gray-500">Добавить зрителя</h4>
              {PEOPLE.filter(p => 
                (p.name + p.city).toLowerCase().includes(searchQuery.toLowerCase()) &&
                !viewers.find(v => v.id === p.id)
              ).slice(0, 5).map(person => (
                <div key={person.id} className="border rounded-lg p-2 flex items-center justify-between bg-gray-50">
                  <div className="flex items-center gap-2">
                    <img src={person.avatar} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <div className="text-xs font-medium">{person.name}</div>
                      <div className="text-xs text-gray-500">{person.city}</div>
                    </div>
                  </div>
                  <button onClick={() => handleAddViewer(person)} className="px-2 py-1 bg-purple-500 text-white rounded text-xs hover:bg-purple-600">
                    + Добавить
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      
      {/* Confirmed Tab */}
      {activeTab === 'confirmed' && (
        <div className="space-y-3">
          <h3 className="font-semibold text-sm">Подтвержденные участники ({confirmedParticipants.length}/{event.maxParticipants})</h3>
          {confirmedParticipants.length === 0 ? (
            <div className="text-center text-gray-500 py-8 text-sm">Пока нет подтвержденных участников</div>
          ) : (
            confirmedParticipants.map(participant => (
              <div key={participant.id} className="border rounded-xl p-3 bg-green-50">
                <div className="font-medium text-sm">{participant.artistName}</div>
                <div className="text-xs text-gray-600">{participant.city} • Подтвержден</div>
              </div>
            ))
          )}
        </div>
      )}
      
      {/* Share Tab */}
      {activeTab === 'share' && (
        <div className="space-y-4">
          <h3 className="font-semibold text-sm">Поделиться мероприятием</h3>
          
          <div className="border rounded-xl p-4 bg-gray-50">
            <div className="text-xs text-gray-600 mb-2">Ссылка для публикации</div>
            <div className="flex gap-2">
              <input 
                value={shareUrl} 
                readOnly 
                className="flex-1 border rounded-lg px-3 py-2 text-sm bg-white"
              />
              <button onClick={copyShareLink} className="px-4 py-2 bg-black text-white rounded-lg text-sm hover:bg-black">
                Копировать
              </button>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-xs font-semibold text-gray-500">Разослать в социальных сетях</div>
            <div className="grid grid-cols-2 gap-2">
              <button className="flex items-center gap-2 border rounded-lg p-3 hover:bg-gray-50">
                <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">IG</span>
                </div>
                <span className="text-sm">Instagram Stories</span>
              </button>
              <button className="flex items-center gap-2 border rounded-lg p-3 hover:bg-gray-50">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">TG</span>
                </div>
                <span className="text-sm">Telegram</span>
              </button>
              <button className="flex items-center gap-2 border rounded-lg p-3 hover:bg-gray-50">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">FB</span>
                </div>
                <span className="text-sm">Facebook</span>
              </button>
              <button className="flex items-center gap-2 border rounded-lg p-3 hover:bg-gray-50">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">WA</span>
                </div>
                <span className="text-sm">WhatsApp</span>
              </button>
            </div>
          </div>
          
          <div className="border-t pt-4">
            <div className="text-xs font-semibold text-gray-500 mb-2">Email рассылка</div>
            <textarea placeholder="Введите email адреса через запятую..." className="w-full border rounded-lg px-3 py-2 min-h-[80px] text-sm"></textarea>
            <button className="mt-2 px-4 py-2 bg-purple-500 text-white rounded-lg text-sm hover:bg-purple-600">
              Отправить приглашения
            </button>
          </div>
        </div>
      )}
      
      <div className="flex justify-end gap-2 pt-4 border-t">
        <button onClick={onClose} className="px-4 py-2 border rounded-xl text-sm hover:bg-gray-50">
          Закрыть
        </button>
        <button className="px-4 py-2 bg-black text-white rounded-xl text-sm hover:bg-black">
          Сохранить изменения
        </button>
      </div>
    </div>
  )
}

function NetworkPage({ onMessage }) {
  const [q, setQ] = useState('')
  const list = FRIENDS.filter((f) => (f.name + f.role + f.city).toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="md:col-span-12 space-y-4 w-full">
      <div className="rounded-2xl border bg-white p-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Поиск друзей/контактов" className="w-full rounded-2xl border px-9 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((f) => (
          <div key={f.id} className="rounded-2xl border bg-white p-4 flex flex-col gap-2">
            <div className="font-semibold">{f.name}</div>
            <div className="text-sm text-gray-600">{f.role} • {f.city}</div>
            <button onClick={() => onMessage(f)} className="mt-2 px-3 py-2 rounded-xl border flex items-center gap-2"><MessageCircle className="w-4 h-4" /> Написать</button>
          </div>
        ))}
      </div>
    </div>
  )
}




// Полноценный редактор портфолио
function PortfolioEditor({ artist, setArtist, gallery, setGallery, onClose }) {
  const [activeTab, setActiveTab] = useState('works') // works | slides | videos | texts | links | profile | media
  const [uploadMode, setUploadMode] = useState('url') // url | file | import
  const [newWork, setNewWork] = useState({ title: '', src: '', desc: '', price: '' })
  const [newSlide, setNewSlide] = useState({ title: '', images: [], text: '' })
  const [newVideo, setNewVideo] = useState({ title: '', url: '', desc: '' })
  const [newText, setNewText] = useState({ title: '', content: '', type: 'bio' }) // bio | statement | cv

  const handleAddWork = () => {
    if (newWork.title && newWork.src) {
      const work = {
        id: `w${Date.now()}`,
        title: newWork.title,
        src: newWork.src,
        desc: newWork.desc,
        price: newWork.price,
        createdAt: Date.now()
      }
      
      if (artist.name === INITIAL_ARTIST.name) {
        setArtist(prev => ({ ...prev, portfolio: [...prev.portfolio, work] }))
      } else {
        setGallery(prev => ({ ...prev, portfolio: [...prev.portfolio, work] }))
      }
      
      setNewWork({ title: '', src: '', desc: '', price: '' })
    }
  }

  const handleRemoveWork = (workId) => {
    if (artist.name === INITIAL_ARTIST.name) {
      setArtist(prev => ({ ...prev, portfolio: prev.portfolio.filter(w => w.id !== workId) }))
    } else {
      setGallery(prev => ({ ...prev, portfolio: prev.portfolio.filter(w => w.id !== workId) }))
    }
  }

  const handleAddSlide = () => {
    if (newSlide.title && newSlide.images.length > 0) {
      const slide = {
        id: `s${Date.now()}`,
        title: newSlide.title,
        images: newSlide.images,
        text: newSlide.text,
        createdAt: Date.now()
      }
      
      if (artist.name === INITIAL_ARTIST.name) {
        setArtist(prev => ({ ...prev, slides: [...(prev.slides || []), slide] }))
      } else {
        setGallery(prev => ({ ...prev, slides: [...(prev.slides || []), slide] }))
      }
      
      setNewSlide({ title: '', images: [], text: '' })
    }
  }

  const handleAddVideo = () => {
    if (newVideo.title && newVideo.url) {
      const video = {
        id: `v${Date.now()}`,
        title: newVideo.title,
        url: newVideo.url,
        desc: newVideo.desc,
        createdAt: Date.now()
      }
      
      if (artist.name === INITIAL_ARTIST.name) {
        setArtist(prev => ({ ...prev, videos: [...(prev.videos || []), video] }))
      } else {
        setGallery(prev => ({ ...prev, videos: [...(prev.videos || []), video] }))
      }
      
      setNewVideo({ title: '', url: '', desc: '' })
    }
  }

  const handleAddText = () => {
    if (newText.title && newText.content) {
      const text = {
        id: `t${Date.now()}`,
        title: newText.title,
        content: newText.content,
        type: newText.type,
        createdAt: Date.now()
      }
      
      if (artist.name === INITIAL_ARTIST.name) {
        setArtist(prev => ({ ...prev, texts: [...(prev.texts || []), text] }))
      } else {
        setGallery(prev => ({ ...prev, texts: [...(prev.texts || []), text] }))
      }
      
      setNewText({ title: '', content: '', type: 'bio' })
    }
  }

  const currentProfile = artist.name === INITIAL_ARTIST.name ? artist : gallery

  return (
    <div className="p-4 max-h-[80vh] overflow-y-auto">
      {/* Tabs */}
      <div className="flex gap-1 mb-6 p-1 bg-gray-100 rounded-lg overflow-x-auto">
        {[
          { id: 'works', label: 'Работы', icon: '🖼️' },
          { id: 'slides', label: 'Слайды', icon: '📽️' },
          { id: 'videos', label: 'Видео', icon: '🎬' },
          { id: 'texts', label: 'Тексты', icon: '📝' },
          { id: 'links', label: 'Ссылки', icon: '🔗' },
          { id: 'profile', label: 'Профиль', icon: '👤' },
          { id: 'media', label: 'Медиа', icon: '📱' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.id ? 'bg-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Works Tab */}
      {activeTab === 'works' && (
        <div className="space-y-6">
          {/* Add New Work */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-4">Добавить работу</h3>
            
            {/* Upload Mode Toggle */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setUploadMode('url')}
                className={`px-3 py-1.5 rounded-lg text-sm ${uploadMode === 'url' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              >
                Ссылка
              </button>
              <button
                onClick={() => setUploadMode('file')}
                className={`px-3 py-1.5 rounded-lg text-sm ${uploadMode === 'file' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              >
                Файл
              </button>
              <button
                onClick={() => setUploadMode('import')}
                className={`px-3 py-1.5 rounded-lg text-sm ${uploadMode === 'import' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              >
                Импорт
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Название работы</label>
                <input
                  value={newWork.title}
                  onChange={(e) => setNewWork({ ...newWork, title: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Например: Серия — Переход"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Цена (необязательно)</label>
                <input
                  value={newWork.price}
                  onChange={(e) => setNewWork({ ...newWork, price: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="$500"
                />
              </div>
            </div>

            {uploadMode === 'url' && (
              <div className="mt-4">
                <label className="block text-sm font-medium mb-1">URL изображения</label>
                <input
                  value={newWork.src}
                  onChange={(e) => setNewWork({ ...newWork, src: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="https://..."
                />
              </div>
            )}

            {uploadMode === 'file' && (
              <div className="mt-4">
                <label className="block text-sm font-medium mb-1">Загрузить файл</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <svg className="w-12 h-12 mx-auto text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-sm text-gray-500">Перетащите файлы сюда или кликните для выбора</p>
                </div>
              </div>
            )}

            {uploadMode === 'import' && (
              <div className="mt-4">
                <label className="block text-sm font-medium mb-1">Импорт из платформ</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Instagram', 'Behance', 'ArtStation', 'DeviantArt', 'Pinterest', 'Unsplash'].map(platform => (
                    <button key={platform} className="p-3 border rounded-lg hover:bg-gray-50 text-sm">
                      {platform}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Описание (необязательно)</label>
              <textarea
                value={newWork.desc}
                onChange={(e) => setNewWork({ ...newWork, desc: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                rows={3}
                placeholder="Краткое описание работы..."
              />
            </div>

            <button
              onClick={handleAddWork}
              disabled={!newWork.title || (!newWork.src && uploadMode === 'url')}
              className="mt-4 w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-300"
            >
              Добавить работу
            </button>
          </div>

          {/* Current Works */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Текущие работы ({currentProfile.portfolio.length})</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {currentProfile.portfolio.map(work => (
                <div key={work.id} className="relative group">
                  <img src={work.src} className="w-full aspect-square object-cover rounded-lg" />
                  <div className="mt-2">
                    <div className="text-sm font-medium truncate">{work.title}</div>
                    {work.price && <div className="text-xs text-gray-500">{work.price}</div>}
                  </div>
                  <button
                    onClick={() => handleRemoveWork(work.id)}
                    className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Slides Tab */}
      {activeTab === 'slides' && (
        <div className="space-y-6">
          {/* Add New Slide */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-4">Создать слайдшоу</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Название слайдшоу</label>
                <input
                  value={newSlide.title}
                  onChange={(e) => setNewSlide({ ...newSlide, title: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Например: Процесс создания"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Количество изображений</label>
                <input
                  type="number"
                  min="2"
                  max="20"
                  value={newSlide.images.length}
                  onChange={(e) => {
                    const count = parseInt(e.target.value) || 0
                    const images = Array(count).fill('').map((_, i) => newSlide.images[i] || '')
                    setNewSlide({ ...newSlide, images })
                  }}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Количество слайдов"
                />
              </div>
            </div>

            {newSlide.images.length > 0 && (
              <div className="mt-4">
                <label className="block text-sm font-medium mb-1">URL изображений</label>
                {newSlide.images.map((url, index) => (
                  <input
                    key={index}
                    value={url}
                    onChange={(e) => {
                      const newImages = [...newSlide.images]
                      newImages[index] = e.target.value
                      setNewSlide({ ...newSlide, images: newImages })
                    }}
                    className="w-full border rounded-lg px-3 py-2 mb-2"
                    placeholder={`URL изображения ${index + 1}`}
                  />
                ))}
              </div>
            )}

            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Описание слайдшоу</label>
              <textarea
                value={newSlide.text}
                onChange={(e) => setNewSlide({ ...newSlide, text: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                rows={3}
                placeholder="Краткое описание слайдшоу..."
              />
            </div>

            <button
              onClick={handleAddSlide}
              disabled={!newSlide.title || newSlide.images.length === 0 || newSlide.images.some(img => !img)}
              className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300"
            >
              Создать слайдшоу
            </button>
          </div>

          {/* Current Slides */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Текущие слайдшоу ({(currentProfile.slides || []).length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(currentProfile.slides || []).map(slide => (
                <div key={slide.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{slide.title}</h4>
                    <button className="text-red-500 text-sm">Удалить</button>
                  </div>
                  <div className="text-sm text-gray-500 mb-2">{slide.images.length} изображений</div>
                  <div className="text-sm">{slide.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Videos Tab */}
      {activeTab === 'videos' && (
        <div className="space-y-6">
          {/* Add New Video */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-4">Добавить видео</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Название видео</label>
                <input
                  value={newVideo.title}
                  onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Например: Процесс работы"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">URL видео (YouTube, Vimeo)</label>
                <input
                  value={newVideo.url}
                  onChange={(e) => setNewVideo({ ...newVideo, url: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="https://youtube.com/watch?v=..."
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Описание видео</label>
              <textarea
                value={newVideo.desc}
                onChange={(e) => setNewVideo({ ...newVideo, desc: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                rows={3}
                placeholder="Краткое описание видео..."
              />
            </div>

            <button
              onClick={handleAddVideo}
              disabled={!newVideo.title || !newVideo.url}
              className="mt-4 w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300"
            >
              Добавить видео
            </button>
          </div>

          {/* Current Videos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Текущие видео ({(currentProfile.videos || []).length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(currentProfile.videos || []).map(video => (
                <div key={video.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{video.title}</h4>
                    <button className="text-red-500 text-sm">Удалить</button>
                  </div>
                  <div className="text-sm mb-2">{video.desc}</div>
                  <div className="text-xs text-gray-500 break-all">{video.url}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Texts Tab */}
      {activeTab === 'texts' && (
        <div className="space-y-6">
          {/* Add New Text */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-4">Добавить текст</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Заголовок</label>
                <input
                  value={newText.title}
                  onChange={(e) => setNewText({ ...newText, title: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Например: Художественное заявление"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Тип текста</label>
                <select
                  value={newText.type}
                  onChange={(e) => setNewText({ ...newText, type: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="bio">Биография</option>
                  <option value="statement">Художественное заявление</option>
                  <option value="cv">CV/Резюме</option>
                  <option value="press">Пресс-релиз</option>
                  <option value="interview">Интервью</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Содержание</label>
              <textarea
                value={newText.content}
                onChange={(e) => setNewText({ ...newText, content: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                rows={8}
                placeholder="Введите текст..."
              />
            </div>

            <button
              onClick={handleAddText}
              disabled={!newText.title || !newText.content}
              className="mt-4 w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300"
            >
              Добавить текст
            </button>
          </div>

          {/* Current Texts */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Текущие тексты ({(currentProfile.texts || []).length})</h3>
            <div className="space-y-4">
              {(currentProfile.texts || []).map(text => (
                <div key={text.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-medium">{text.title}</h4>
                      <div className="text-sm text-gray-500 capitalize">{text.type}</div>
                    </div>
                    <button className="text-red-500 text-sm">Удалить</button>
                  </div>
                  <div className="text-sm text-gray-700 mt-2 line-clamp-3">{text.content}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Links Tab */}
      {activeTab === 'links' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Социальные сети и ссылки</h3>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(currentProfile.socials || {}).map(([platform, url]) => (
              <div key={platform} className="border rounded-lg p-3">
                <label className="block text-sm font-medium mb-1 capitalize">{platform}</label>
                <input
                  value={url}
                  onChange={(e) => {
                    const newSocials = { ...currentProfile.socials, [platform]: e.target.value }
                    if (artist.name === INITIAL_ARTIST.name) {
                      setArtist(prev => ({ ...prev, socials: newSocials }))
                    } else {
                      setGallery(prev => ({ ...prev, socials: newSocials }))
                    }
                  }}
                  className="w-full border rounded px-3 py-2 text-sm"
                  placeholder={`https://${platform}.com/username`}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Информация профиля</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Имя</label>
              <input
                value={currentProfile.name}
                onChange={(e) => {
                  if (artist.name === INITIAL_ARTIST.name) {
                    setArtist(prev => ({ ...prev, name: e.target.value }))
                  } else {
                    setGallery(prev => ({ ...prev, name: e.target.value }))
                  }
                }}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Город</label>
              <input
                value={currentProfile.city}
                onChange={(e) => {
                  if (artist.name === INITIAL_ARTIST.name) {
                    setArtist(prev => ({ ...prev, city: e.target.value }))
                  } else {
                    setGallery(prev => ({ ...prev, city: e.target.value }))
                  }
                }}
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Описание</label>
            <textarea
              value={currentProfile.about}
              onChange={(e) => {
                if (artist.name === INITIAL_ARTIST.name) {
                  setArtist(prev => ({ ...prev, about: e.target.value }))
                } else {
                  setGallery(prev => ({ ...prev, about: e.target.value }))
                }
              }}
              className="w-full border rounded px-3 py-2"
              rows={4}
            />
          </div>
        </div>
      )}

      {/* Media Tab */}
      {activeTab === 'media' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Видео и медиа</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <h4 className="font-medium mb-2">YouTube видео</h4>
              <input
                className="w-full border rounded px-3 py-2 text-sm"
                placeholder="Ссылка на YouTube видео"
              />
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-medium mb-2">Instagram Stories</h4>
              <button className="w-full px-3 py-2 bg-pink-500 text-white rounded-lg text-sm">
                Подключить Instagram
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function OnboardingWizard({ onFinish }) {
  const [step, setStep] = useState(1)
  const [kind, setKind] = useState('artist') // artist | gallery | user
  const [coords, setCoords] = useState({ lat: 55.7558, lon: 37.6173 })
  const [styles, setStyles] = useState([]) // теги/направления
  const [name, setName] = useState('')
  const [links, setLinks] = useState({ instagram: '', website: '', behance: '' })
  const [about, setAbout] = useState('')
  const toggleStyle = (s) => setStyles((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))

  const finish = () => {
    onFinish({
      kind,
      data: {
        name: name || (kind === 'artist' ? 'Новый художник' : kind === 'gallery' ? 'Новая галерея' : 'Пользователь'),
        city: 'На карте',
        tagline: styles.join(', '),
        socials: links,
        lat: coords.lat,
        lon: coords.lon,
      },
    })
  }

  return (
    <div className="p-4 space-y-4">
      {step === 1 && (
        <div className="space-y-3">
          <div className="font-medium">Кто вы?</div>
          <div className="inline-flex gap-2">
            {[
              { k: 'artist', t: 'Художник' },
              { k: 'gallery', t: 'Галерея/место' },
              { k: 'user', t: 'Зритель' },
            ].map((x) => (
              <button key={x.k} onClick={() => setKind(x.k)} className={`px-3 py-2 rounded-xl border ${kind === x.k ? 'bg-black text-white' : ''}`}>{x.t}</button>
            ))}
          </div>
          <div className="flex justify-end"><button onClick={() => setStep(2)} className="px-4 py-2 rounded-xl bg-black text-white">Далее</button></div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-3">
          <div className="font-medium">Отметьте себя на карте</div>
          <SimplePickMap value={coords} onChange={setCoords} />
          <div className="flex justify-between">
            <button onClick={() => setStep(1)} className="px-3 py-2 rounded-xl border">Назад</button>
            <button onClick={() => setStep(3)} className="px-4 py-2 rounded-xl bg-black text-white">Далее</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-3">
          <div className="font-medium">Выберите направления</div>
          <div className="flex flex-wrap gap-2">
            {['живопись','графика','скульптура','дизайн','фотография','современное искусство'].map((s) => (
              <button key={s} onClick={() => toggleStyle(s)} className={`px-3 py-1.5 rounded-full border text-sm ${styles.includes(s) ? 'bg-black text-white border-black' : ''}`}>#{s}</button>
            ))}
          </div>
          <div className="flex justify-between">
            <button onClick={() => setStep(2)} className="px-3 py-2 rounded-xl border">Назад</button>
            <button onClick={() => setStep(4)} className="px-4 py-2 rounded-xl bg-black text-white">Далее</button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-3">
          <Field label="Имя / название">
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded-xl px-3 py-2" placeholder={kind === 'artist' ? 'Имя художника' : 'Название галереи/пространства'} />
          </Field>
          <Field label="Ссылки">
            <div className="grid sm:grid-cols-3 gap-2">
              <input value={links.instagram} onChange={(e) => setLinks({ ...links, instagram: e.target.value })} className="w-full border rounded-xl px-3 py-2" placeholder="Instagram" />
              <input value={links.behance} onChange={(e) => setLinks({ ...links, behance: e.target.value })} className="w-full border rounded-xl px-3 py-2" placeholder="Behance" />
              <input value={links.website} onChange={(e) => setLinks({ ...links, website: e.target.value })} className="w-full border rounded-xl px-3 py-2" placeholder="Website" />
            </div>
          </Field>
          <Field label="О себе (кратко)">
            <textarea value={about} onChange={(e) => setAbout(e.target.value)} className="w-full border rounded-xl px-3 py-2 min-h-[100px]" placeholder="Несколько предложений" />
          </Field>
          <div className="rounded-xl bg-gray-50 p-3 text-sm text-gray-600">
            Импорт из соцсетей (Instagram/Behance/YouTube) можно подключить позже. Сейчас просто укажите ссылки — мы подтянем превью.
          </div>
          <div className="flex justify-between">
            <button onClick={() => setStep(3)} className="px-3 py-2 rounded-xl border">Назад</button>
            <button onClick={finish} className="px-4 py-2 rounded-xl bg-black text-white">Завершить</button>
          </div>
        </div>
      )}
    </div>
  )
}

function SimplePickMap({ value, onChange }) {
  const { x, y } = project( value.lon, value.lat )
  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - rect.left
    const py = e.clientY - rect.top
    const lon = mapCfg.minLon + (px / rect.width) * (mapCfg.maxLon - mapCfg.minLon)
    const lat = mapCfg.maxLat - (py / rect.height) * (mapCfg.maxLat - mapCfg.minLat)
    onChange({ lat, lon })
  }
  return (
    <div className="rounded-2xl border overflow-hidden">
      <svg viewBox={`0 0 ${mapCfg.width} ${mapCfg.height}`} className="w-full h-[260px] bg-gradient-to-br from-gray-50 to-white" onClick={handleClick}>
        <g opacity="0.35">
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`v-${i}`} x1={(i / 12) * mapCfg.width} y1={0} x2={(i / 12) * mapCfg.width} y2={mapCfg.height} stroke="#e5e7eb" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h-${i}`} x1={0} y1={(i / 6) * mapCfg.height} x2={mapCfg.width} y2={mapCfg.height} stroke="#e5e7eb" />
          ))}
        </g>
        <circle cx={x} cy={y} r="8" fill="#111827" />
      </svg>
      <div className="p-2 text-sm text-gray-600">lat: {value.lat.toFixed(4)} · lon: {value.lon.toFixed(4)}</div>
    </div>
  )
}

