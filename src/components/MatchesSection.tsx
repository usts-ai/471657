import React from 'react';
import { motion } from 'framer-motion';

interface Match {
  id: number;
  date: string;
  time: string;
  homeTeam: string;
  awayTeam: string;
  location: string;
  competition: string;
}

const matchesData: Match[] = [
  {
    id: 1,
    date: '23 Mars 2024',
    time: '15h00',
    homeTeam: 'USAG Uckange',
    awayTeam: 'FC Metz Réserves',
    location: 'Stade Municipal',
    competition: 'Championnat Régional',
  },
  {
    id: 2,
    date: '30 Mars 2024',
    time: '18h00',
    homeTeam: 'AS Thionville',
    awayTeam: 'USAG Uckange',
    location: 'Stade de Thionville',
    competition: 'Championnat Régional',
  },
  {
    id: 3,
    date: '6 Avril 2024',
    time: '15h00',
    homeTeam: 'USAG Uckange',
    awayTeam: 'FC Hayange',
    location: 'Stade Municipal',
    competition: 'Coupe de Lorraine',
  },
  {
    id: 4,
    date: '13 Avril 2024',
    time: '15h00',
    homeTeam: 'US Yutz',
    awayTeam: 'USAG Uckange',
    location: 'Stade de Yutz',
    competition: 'Championnat Régional',
  },
];

const MatchesSection: React.FC = () => {
  return (
    <section
      id="matchs"
      className="py-20 bg-gradient-to-b from-black via-gray-900 to-black text-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Prochains Matchs
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-blue-600 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {matchesData.map((match, index) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-green-500 transition-all shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm font-semibold rounded-full border border-green-500/30">
                  {match.competition}
                </span>
                <div className="text-right">
                  <p className="text-white font-semibold">{match.date}</p>
                  <p className="text-gray-400 text-sm">{match.time}</p>
                </div>
              </div>

              <div className="flex items-center justify-between my-6">
                <div className="flex-1 text-center">
                  <p className="text-lg font-bold text-white mb-2">
                    {match.homeTeam}
                  </p>
                  {match.homeTeam === 'USAG Uckange' && (
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full mx-auto flex items-center justify-center">
                      <span className="text-white font-bold text-xl">US</span>
                    </div>
                  )}
                </div>

                <div className="mx-4 text-gray-400 font-bold text-2xl">VS</div>

                <div className="flex-1 text-center">
                  <p className="text-lg font-bold text-white mb-2">
                    {match.awayTeam}
                  </p>
                  {match.awayTeam === 'USAG Uckange' && (
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full mx-auto flex items-center justify-center">
                      <span className="text-white font-bold text-xl">US</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-center text-gray-400 text-sm mt-4">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {match.location}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MatchesSection;
