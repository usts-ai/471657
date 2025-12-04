import React from 'react';
import { motion } from 'framer-motion';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    title: 'Victoire éclatante contre les rivaux',
    excerpt:
      'Notre équipe sénior a remporté une victoire impressionnante ce week-end avec un score de 3-1.',
    date: '15 Mars 2024',
    image:
      'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80',
    category: 'Match',
  },
  {
    id: 2,
    title: 'Nouvelle saison, nouveaux défis',
    excerpt:
      'Le club se prépare activement pour la nouvelle saison avec de nombreux entraînements intensifs.',
    date: '10 Mars 2024',
    image:
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80',
    category: 'Club',
  },
  {
    id: 3,
    title: 'Inscription ouverte pour les jeunes',
    excerpt:
      'Les inscriptions pour la saison 2024-2025 sont maintenant ouvertes pour toutes les catégories.',
    date: '5 Mars 2024',
    image:
      'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80',
    category: 'Inscription',
  },
];

const NewsSection: React.FC = () => {
  return (
    <section
      id="actualites"
      className="py-20 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-black mb-4">
            Actualités
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-blue-600 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsData.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-green-500 text-white text-sm font-semibold rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-500 text-sm mb-2">{item.date}</p>
                <h3 className="text-xl font-bold text-black mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4">{item.excerpt}</p>
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="text-green-600 font-semibold flex items-center group"
                >
                  Lire la suite
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
