import React, { useMemo, useState } from 'react';
import L from 'leaflet';
import {
  ArrowUpRight,
  Bath,
  Check,
  Clock3,
  Droplets,
  Gauge,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const contacts = [
  { label: '097-352-75-47', href: 'tel:+380973527547', note: 'Viber' },
  { label: '066-433-65-64', href: 'tel:+380664336564', note: 'Viber' },
  { label: '063-142-93-94', href: 'tel:+380631429394', note: 'основной' },
  { label: '338-52-51', href: 'tel:3385251', note: 'городской' },
];

const emails = ['pavel_zhikylin@ukr.net', 'paha2302@ukr.net', 'pavelzhikylin@gmail.com'];

const services = [
  {
    icon: Wrench,
    title: 'Монтаж водопровода и канализации',
    text: 'Прокладка труб, стояки, выводы под ванну, мойку, унитаз, стиральную машину и радиаторы.',
  },
  {
    icon: Bath,
    title: 'Установка сантехприборов',
    text: 'Унитазы, ванны, душевые кабины, умывальники, смесители, инсталляции и полотенцесушители.',
  },
  {
    icon: Gauge,
    title: 'Оборудование и защита',
    text: 'Бойлеры, счетчики воды, редукторы давления, фильтры грубой и тонкой очистки.',
  },
  {
    icon: Droplets,
    title: 'Ремонт и срочный вызов',
    text: 'Протечки, замена сифона, сливного бачка, прочистка канализации и мелкий ремонт.',
  },
];

const prices = [
  ['Монтаж смесителя', 'от 250 грн'],
  ['Замена сифона', 'от 150 грн'],
  ['Установка счетчика воды', '350 грн'],
  ['Монтаж умывальника', 'от 400 грн'],
  ['Монтаж унитаза', 'от 600 грн'],
  ['Установка ванны', 'от 600 грн'],
  ['Монтаж бойлера', 'от 600 грн'],
  ['Прочистка канализации', 'от 400 грн'],
];

const districts = [
  'Оболонь',
  'Виноградарь',
  'Подол',
  'Нивки',
  'Лукьяновка',
  'Куреневка',
  'Святошино',
  'Шулявка',
  'Сырец',
  'Дорогожичи',
  'Центр',
  'Академгородок',
];

const reviews = [
  {
    author: 'Светлана',
    date: '2022',
    text: 'Дякуємо Павлу. Майстру на всі руки, вмілому сантехніку. Бажаємо міцного здоров’я, справних інструментів і легкої роботи.',
  },
  {
    author: 'Роман',
    date: '2016',
    text: 'Нужно было заменить унитаз. Договорились на удобное время. Демонтаж старого и установка нового заняли около 1,5 часа. Чисто, аккуратно, качественно.',
  },
  {
    author: 'Анна',
    date: '2016',
    text: 'Очень хороший мастер Паша. Профессионал своего дела, чистоплотный и все за собой убирает. Огромная благодарность за качественную работу.',
  },
  {
    author: 'Жанна',
    date: '2013',
    text: 'Все работы выполнены очень качественно, материалы Павел привез самостоятельно, что сэкономило мне немало времени.',
  },
  {
    author: 'Катя',
    date: '2015',
    text: 'Павел дал разумные рекомендации по установке сантехники, помог сэкономить место. Сделал все качественно и достаточно быстро.',
  },
  {
    author: 'Наталья',
    date: '2013',
    text: 'Павел качественно и оперативно выполнил работу, все разъяснил и посоветовал. Цены разумные, мы очень довольны.',
  },
];

const mapCenter = [50.504692, 30.449573];
const mapMarkerIcon = L.divIcon({
  className: 'custom-map-marker',
  html: '<span></span>',
  iconSize: [34, 34],
  iconAnchor: [17, 17],
});

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const carouselReviews = useMemo(() => [...reviews, ...reviews], []);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Сантехник Киев">
          <span className="brand-mark"><Wrench size={18} /></span>
          <span>Сантехник Киев</span>
        </a>
        <nav className="nav" aria-label="Главное меню">
          <a href="#services">Услуги</a>
          <a href="#prices">Цены</a>
          <a href="#areas">Районы</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <a className="nav-call" href="tel:+380664336564">
          <Phone size={17} />
          066-433-65-64
        </a>
        <button
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label="Открыть меню"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Menu size={20} />
        </button>
        <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} id="mobile-menu">
          <a href="#services" onClick={closeMenu}>Услуги</a>
          <a href="#prices" onClick={closeMenu}>Цены</a>
          <a href="#areas" onClick={closeMenu}>Районы</a>
          <a href="#contacts" onClick={closeMenu}>Контакты</a>
          <a href="tel:+380664336564" onClick={closeMenu}>Позвонить</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
              Срочный вызов мастера по Киеву
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
              Сантехнические работы аккуратно, надежно и без лишних обещаний
            </motion.h1>
            <motion.p className="hero-text" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
              Частный мастер: монтаж сантехники, ремонт протечек, бойлеры, счетчики,
              прочистка канализации и консультация по материалам.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
              <a className="button primary" href="tel:+380664336564">
                <Phone size={18} />
                Позвонить
              </a>
              <a className="button secondary" href="#prices">
                Смотреть цены
                <ArrowUpRight size={18} />
              </a>
            </motion.div>
            <div className="hero-stats" aria-label="Преимущества">
              <span><Clock3 size={16} /> Срочно и по записи</span>
              <span><ShieldCheck size={16} /> Гарантия на работу</span>
              <span><MapPin size={16} /> Киев и область</span>
            </div>
          </div>
          <motion.div className="hero-media" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.12, duration: 0.7 }}>
            <img src="/assets/plumbing-hero.png" alt="Современная сантехническая установка с инструментами" />
          </motion.div>
        </section>

        <section className="strip">
          <span>Вызов мастера на дом</span>
          <span>Подбор и доставка материалов</span>
          <span>Сервисное обслуживание</span>
          <span>Доступные цены</span>
        </section>

        <section className="section" id="services">
          <div className="section-heading">
            <p className="eyebrow">Что делаем</p>
            <h2>Основные услуги</h2>
            <p>Сохранил полезный перечень со старого сайта, но сгруппировал его так, чтобы клиент быстро понял, куда нажимать.</p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <motion.article
                className="service-card"
                key={service.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.06 }}
              >
                <service.icon size={26} />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section split" id="prices">
          <div className="section-heading compact">
            <p className="eyebrow">Ориентир по бюджету</p>
            <h2>Популярные работы и цены</h2>
            <p>Цены перенесены как стартовые значения из старого прайса. Итог зависит от доступа, материалов и сложности.</p>
          </div>
          <div className="price-list">
            {prices.map(([name, price]) => (
              <div className="price-row" key={name}>
                <span>{name}</span>
                <strong>{price}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="section accent" id="areas">
          <div className="section-heading compact">
            <p className="eyebrow">Выезд</p>
            <h2>Работаем по Киеву</h2>
            <p>Чаще всего мастер выезжает на правый берег, но возможен вызов и в другие районы.</p>
          </div>
          <div className="districts">
            {districts.map((district) => (
              <span key={district}><Check size={15} /> {district}</span>
            ))}
          </div>
        </section>

        <section className="section process">
          <div className="step">
            <span>01</span>
            <h3>Звонок</h3>
            <p>Коротко описываете задачу и район.</p>
          </div>
          <div className="step">
            <span>02</span>
            <h3>Оценка</h3>
            <p>Мастер уточняет детали, материалы и время выезда.</p>
          </div>
          <div className="step">
            <span>03</span>
            <h3>Работа</h3>
            <p>Аккуратный монтаж, проверка соединений и рекомендации.</p>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Отзывы</p>
            <h2>Клиенты ценят спокойную работу</h2>
            <p>Публикуем только содержательные отзывы клиентов о реальных сантехнических работах.</p>
          </div>
          <div className="review-carousel" aria-label="Отзывы клиентов">
            <div className="review-track">
              {carouselReviews.map((review, index) => (
              <article className="review" key={`${review.author}-${review.date}-${index}`}>
                <div className="stars" aria-label="5 звезд">
                  {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={15} fill="currentColor" />)}
                </div>
                <p>{review.text}</p>
                <footer>
                  <strong>{review.author}</strong>
                  <span>{review.date}</span>
                </footer>
              </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contacts">
          <div className="contact-panel">
            <p className="eyebrow">Контакты</p>
            <h2>Вызвать сантехника</h2>
            <div className="contact-list">
              {contacts.map((contact) => (
                <a href={contact.href} key={contact.label}>
                  <Phone size={18} />
                  <span>{contact.label}</span>
                  <small>{contact.note}</small>
                </a>
              ))}
            </div>
            <div className="mail-list">
              {emails.map((email) => (
                <a href={`mailto:${email}`} key={email}>
                  <Mail size={17} />
                  {email}
                </a>
              ))}
            </div>
          </div>
          <div className="map-panel" aria-label="Карта выезда сантехника по Киеву">
            <MapContainer center={mapCenter} zoom={12} scrollWheelZoom={false} className="service-map">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={mapCenter} icon={mapMarkerIcon}>
                <Popup>Сантехник Киев. Выезд по городу и ближайшим районам.</Popup>
              </Marker>
            </MapContainer>
            <div className="map-caption">
              <MapPin size={18} />
              <span>Киев и ближайшие районы</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <a className="brand" href="#top" aria-label="Сантехник Киев">
            <span className="brand-mark"><Wrench size={18} /></span>
            <span>Сантехник Киев</span>
          </a>
          <p>Монтаж, ремонт, срочный вызов сантехника по Киеву и ближайшим районам.</p>
        </div>
        <div className="footer-links" aria-label="Навигация в подвале">
          <a href="#services">Услуги</a>
          <a href="#prices">Цены</a>
          <a href="#areas">Районы</a>
          <a href="#contacts">Контакты</a>
        </div>
        <div className="footer-contact">
          <a href="tel:+380664336564"><Phone size={17} /> 066-433-65-64</a>
          <a href="mailto:pavelzhikylin@gmail.com"><Mail size={17} /> pavelzhikylin@gmail.com</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
