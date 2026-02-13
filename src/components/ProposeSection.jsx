import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Gem, Music, Sparkles, X } from 'lucide-react';

const ProposeSection = ({ onClose, onContinue, isValentinesDay }) => {
    const [noCount, setNoCount] = useState(0);
    const [isYes, setIsYes] = useState(false);
    const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

    const noTexts = [
        "Are you sure?",
        "Really sure??",
        "Think again! 🥺",
        "Last chance...",
        "Surely not?",
        "You might regret this!",
        "Give it another thought!",
        "Are you absolutely sure?",
        "This could be a mistake!",
        "Have a heart!",
        "Don't be so cold!",
        "Change of heart?",
        "Wouldn't you reconsider?",
        "Is that your final answer?",
        "You're breaking my heart ;(",
    ];

    const handleNoClick = () => {
        setNoCount(noCount + 1);
        const newX = (Math.random() - 0.5) * 300;
        const newY = (Math.random() - 0.5) * 300;
        setNoPosition({ x: newX, y: newY });
    };

    const handleYesClick = () => {
        setIsYes(true);
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#f43f5e', '#fb7185', '#e11d48']
        });
    };

    if (isYes) {
        return (
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center gap-4 sm:gap-8 w-full text-center"
            >
                <div className="relative">
                    <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                    >
                        <Gem className="w-16 sm:w-32 h-16 sm:h-32 text-romantic-600" />
                    </motion.div>
                    <motion.div
                        animate={{ y: [-10, 0, -10] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute -top-4 -right-4"
                    >
                        <Sparkles className="w-5 sm:w-8 h-5 sm:h-8 text-yellow-400" />
                    </motion.div>
                </div>

                <h2 className="text-3xl sm:text-6xl font-dancing font-bold text-romantic-700 animate-bounce">
                    I knew that! ❤️
                </h2>

                <div className="space-y-3 sm:space-y-4">
                    <p className="text-xl sm:text-3xl font-dancing text-romantic-800">Love you nanu! 💍</p>
                    <div className="flex gap-3 sm:gap-4 justify-center">
                        <Heart className="w-5 sm:w-8 h-5 sm:h-8 text-romantic-500 fill-romantic-500" />
                        <Heart className="w-5 sm:w-8 h-5 sm:h-8 text-romantic-500 fill-romantic-500" />
                        <Heart className="w-5 sm:w-8 h-5 sm:h-8 text-romantic-500 fill-romantic-500" />
                    </div>
                </div>

                <div className="w-full max-w-xs overflow-hidden rounded-2xl border-4 border-romantic-200">
                    <img src="https://media1.tenor.com/m/adNdNxSschkAAAAC/peach-goma-goma-peach.gif" alt="Success" className="w-full h-auto" loading="lazy" />
                </div>

                {onContinue && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onContinue}
                        className="mt-3 sm:mt-4 px-6 py-2 bg-romantic-600 text-white rounded-full text-sm sm:text-base font-bold hover:bg-romantic-700 transition-colors"
                    >
                        Continue 💌
                    </motion.button>
                )}
            </motion.div>
        );
    }

    return (
        <div className="flex flex-col items-center gap-6 sm:gap-12 w-full text-center">
            <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                <img
                    src={noCount > 0
                        ? "https://media.tenor.com/ye4mKI0VczoAAAAi/sendwishonline-swo-greetings.gif"
                        : "https://media.tenor.com/ye4mKI0VczoAAAAi/sendwishonline-swo-greetings.gif"
                    }
                    alt="Proposal"
                    className="w-32 sm:w-48 h-32 sm:h-48 rounded-full border-4 border-romantic-200 shadow-lg object-cover"
                />
            </motion.div>

            <h2 className="text-2xl sm:text-5xl font-dancing font-bold text-romantic-800 px-2">
                Will you be my Valentine?
            </h2>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-8 relative w-full min-h-[80px] px-2">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleYesClick}
                    className="px-8 sm:px-12 py-2 sm:py-4 bg-romantic-600 text-white rounded-full text-base sm:text-2xl font-bold shadow-xl hover:bg-romantic-700 transition-colors whitespace-nowrap"
                    style={{ fontSize: Math.min(20 + noCount * 3, 100) }}
                >
                    Yes
                </motion.button>

                <motion.button
                    animate={noCount > 0 ? { x: noPosition.x, y: noPosition.y } : {}}
                    onClick={handleNoClick}
                    className="px-5 sm:px-8 py-2 sm:py-3 bg-white border-2 border-romantic-200 text-romantic-400 rounded-full text-sm sm:text-xl shadow-md hover:border-romantic-300 transition-colors whitespace-nowrap"
                >
                    {noCount === 0 ? "No" : noTexts[Math.min(noCount - 1, noTexts.length - 1)]}
                </motion.button>
            </div>

            {noCount > 5 && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-romantic-400 italic font-medium text-center px-2 text-sm sm:text-base"
                >
                    Please say yes... my heart is waiting! 🥺🌹
                </motion.p>
            )}
        </div>
    );
};

export default ProposeSection;
