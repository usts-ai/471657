import React from 'react';
import { motion } from 'framer-motion';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

const productsData: Product[] = [
  {
    id: 1,
    name: 'Maillot domicile 2024',
    price: 45,
    image:
      'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&q=80',
    category: 'Maillots',
  },
  {
    id: 2,
    name: 'Maillot extérieur 2024',
    price: 45,
    image:
      'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80',
    category: 'Maillots',
  },
  {
    id: 3,
    name: 'Short officiel',
    price: 25,
    image:
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80',
    category: 'Équipement',
  },
  {
    id: 4,
    name: 'Écharpe supporter',
    price: 15,
    image:
      'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=600&q=80',
    category: 'Accessoires',
  },
];

const ShopSection: React.FC = () => {
  return (
    <section
      id="boutique"
      className="py-20 bg-gradient-to-b from-white to-gray-50"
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
            Boutique Officielle
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-blue-600 mx-auto" />
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Soutenez votre club en portant les couleurs de l&apos;USAG Uckange
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productsData.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-black/70 text-white text-xs font-semibold rounded-full backdrop-blur-sm">
                    {product.category}
                  </span>
                </div>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={false}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-black mb-2">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-bold text-green-600">
                    {product.price}€
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-full text-sm hover:shadow-lg transition-all"
                  >
                    Ajouter
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            Voir toute la boutique
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ShopSection;
