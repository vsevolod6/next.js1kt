import Head from 'next/head';
import Link from 'next/link';
import { products } from '../data/products';

export default function Home() {
  return (
    <>
      <Head>
        <title>Интернет-магазин - Витрина товаров</title>
        <meta name="description" content="Лучшие товары по доступным ценам" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-gray-900">TechStore</h1>
              </div>
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-gray-700 hover:text-gray-900">Каталог</a>
                <a href="#" className="text-gray-700 hover:text-gray-900">О нас</a>
                <a href="#" className="text-gray-700 hover:text-gray-900">Контакты</a>
              </nav>
              <div className="flex items-center space-x-4">
                <button className="p-2 text-gray-700 hover:text-gray-900">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
                <button className="p-2 text-gray-700 hover:text-gray-900">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4">Добро пожаловать в TechStore</h2>
              <p className="text-xl mb-8">Лучшие гаджеты и аксессуары по доступным ценам</p>
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Перейти к покупкам
              </button>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Наши товары</h2>
            <p className="text-gray-600">Откройте для себя наш ассортимент качественной техники</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`}>
                <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer overflow-hidden group">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {!product.inStock && (
                      <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm">
                        Нет в наличии
                      </div>
                    )}
                    <div className="absolute top-2 left-2 bg-blue-600 text-white px-2 py-1 rounded text-sm">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-gray-900">
                        {product.price.toLocaleString('ru-RU')} ₽
                      </span>
                      <div className="flex items-center">
                        <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                        </svg>
                        <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">TechStore</h3>
                <p className="text-gray-400">Ваш надежный партнер в мире технологий</p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Каталог</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">Смартфоны</a></li>
                  <li><a href="#" className="hover:text-white">Ноутбуки</a></li>
                  <li><a href="#" className="hover:text-white">Планшеты</a></li>
                  <li><a href="#" className="hover:text-white">Аксессуары</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Информация</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">О компании</a></li>
                  <li><a href="#" className="hover:text-white">Доставка</a></li>
                  <li><a href="#" className="hover:text-white">Гарантия</a></li>
                  <li><a href="#" className="hover:text-white">Контакты</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Контакты</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Телефон: +7 (999) 123-45-67</li>
                  <li>Email: info@techstore.ru</li>
                  <li>Адрес: Москва, ул. Технологическая, 1</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2024 TechStore. Все права защищены.</p>
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
}
