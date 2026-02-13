import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const ValentineCalendar = ({ onSelect, selectedDate }) => {
    const days = Array.from({ length: 28 }, (_, i) => i + 1);

    const dayIcons = {
        7: { icon: '🌹', color: 'bg-red-100' },
        8: { icon: '💍', color: 'bg-yellow-100' },
        9: { icon: '🍫', color: 'bg-amber-100' },
        10: { icon: '🧸', color: 'bg-orange-100' },
        11: { icon: '🤝', color: 'bg-emerald-100' },
        12: { icon: '🤗', color: 'bg-blue-100' },
        13: { icon: '💋', color: 'bg-pink-100' },
        14: { icon: '❤️', color: 'bg-romantic-100 animate-pulse' },
    };

    return (
        <div className="grid grid-cols-7 gap-1 sm:gap-3">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-romantic-400 font-bold text-xs uppercase tracking-wider mb-1 sm:mb-2">
                    {day}
                </div>
            ))}

            {days.map(day => {
                const special = dayIcons[day];
                const isSelected = selectedDate === day;

                return (
                    <motion.button
                        key={day}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelect(day)}
                        className={`
              relative h-12 sm:h-16 rounded-xl sm:rounded-2xl flex flex-col items-center justify-center transition-all border
              ${isSelected ? 'ring-4 ring-romantic-400 border-romantic-400 z-10' : 'border-romantic-100'}
              ${special ? special.color + ' border-opacity-50' : 'bg-white bg-opacity-40 hover:bg-white'}
            `}
                    >
                        <span className={`text-xs absolute top-0.5 left-1 ${special ? 'text-romantic-800' : 'text-romantic-300'} font-bold`}>
                            {day}
                        </span>
                        {special ? (
                            <span className="text-lg sm:text-2xl mt-0.5">{special.icon}</span>
                        ) : (
                            <Heart className={`w-3 sm:w-4 h-3 sm:h-4 mt-0.5 ${day > 14 ? 'opacity-10' : 'opacity-20'} text-romantic-300`} />
                        )}

                        {day === 14 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="absolute -top-1 -right-1"
                            >
                                <div className="w-2 sm:w-3 h-2 sm:h-3 bg-romantic-500 rounded-full animate-ping" />
                            </motion.div>
                        )}
                    </motion.button>
                );
            })}
        </div>
    );
};

export default ValentineCalendar;
