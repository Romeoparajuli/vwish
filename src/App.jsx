import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Sparkles,
  Calendar as CalendarIcon,
  X
} from 'lucide-react';
import ValentineCalendar from './components/ValentineCalendar';
import ProposeSection from './components/ProposeSection';

function App() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [showPropose, setShowPropose] = useState(false);
  const [showLoveLetter, setShowLoveLetter] = useState(false);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setShowLoveLetter(false);
    if (date === 14) {
      setShowPropose(true);
    } else {
      setShowPropose(false);
    }
  };

  const handleCloseModal = () => {
    setSelectedDate(null);
    setShowPropose(false);
    setShowLoveLetter(false);
  };

  const handleBackdropClick = (e) => {
    // Only close on backdrop click if NOT on the 14th (Valentine's Day)
    if (selectedDate !== 14 && e.target === e.currentTarget) {
      handleCloseModal();
    }
  };

  const handleContinue = () => {
    setShowLoveLetter(true);
  };

  return (
    <div className="min-h-screen bg-romantic-50 text-romantic-950 selection:bg-romantic-200">
      {/* Hero Section */}
      <header className="relative py-8 sm:py-16 px-4 text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block mb-2 sm:mb-4"
          >
            <Heart className="w-10 sm:w-16 h-10 sm:h-16 text-romantic-600 fill-romantic-600" />
          </motion.div>

          <h1 className="text-3xl sm:text-6xl md:text-8xl font-dancing text-romantic-700 mb-3 sm:mb-6 drop-shadow-sm leading-tight">
            Happy Valentine's Week
          </h1>

          <p className="text-sm sm:text-xl md:text-2xl text-romantic-500 max-w-2xl mx-auto leading-relaxed px-2">
            A week full of love, sweetness, and magical moments just for you.
            Select a date to unlock a special message! ✨
          </p>
        </motion.div>

        {/* Floating background elements */}
        <div className="absolute inset-0 pointer-events-none opacity-20 hidden sm:block">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              initial={{
                x: Math.random() * 100 + '%',
                y: Math.random() * 100 + '%',
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{
                y: [null, '-20%', '20%'],
                rotate: [0, 180, 360]
              }}
              transition={{
                duration: 10 + Math.random() * 10,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <Heart className="text-romantic-300 fill-romantic-300 w-6 sm:w-8 h-6 sm:h-8" />
            </motion.div>
          ))}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Calendar Section */}
          <div className="glass rounded-3xl p-4 sm:p-8 shadow-xl border border-romantic-100">
            <div className="flex items-center gap-3 mb-4 sm:mb-8">
              <CalendarIcon className="w-6 sm:w-8 h-6 sm:h-8 text-romantic-600" />
              <h2 className="text-2xl sm:text-3xl font-dancing font-bold text-romantic-800">Love Calendar</h2>
            </div>
            <ValentineCalendar onSelect={handleDateSelect} selectedDate={selectedDate} />
          </div>

          {/* Interaction Section - Desktop */}
          <div className="hidden lg:block min-h-[500px]">
            <AnimatePresence mode="wait">
              {showLoveLetter ? (
                <motion.div
                  key="love-letter"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass rounded-3xl p-8 shadow-xl border border-romantic-100 h-full flex flex-col items-center justify-center text-center"
                >
                  <LoveLetter onClose={handleCloseModal} />
                </motion.div>
              ) : showPropose ? (
                <motion.div
                  key="propose"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass rounded-3xl p-8 shadow-xl border border-romantic-100 h-full flex flex-col items-center justify-center text-center"
                >
                  <ProposeSection onClose={handleCloseModal} onContinue={handleContinue} isValentinesDay={showPropose} />
                </motion.div>
              ) : selectedDate ? (
                <motion.div
                  key="message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass rounded-3xl p-8 shadow-xl border border-romantic-100 h-full flex flex-col items-center justify-center text-center"
                >
                  <DailyMessage date={selectedDate} onClose={handleCloseModal} />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass rounded-3xl p-8 shadow-xl border border-romantic-100 h-full flex flex-col items-center justify-center text-center text-romantic-400 italic"
                >
                  <Sparkles className="w-12 h-12 mb-4 opacity-50" />
                  <p className="text-xl">Choose a magical day from the calendar <br /> to see the surprise...</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Mobile Modal */}
      <AnimatePresence mode="wait">
        {selectedDate && (
          <motion.div
            key="mobile-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleBackdropClick}
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md max-h-[85vh] bg-white rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto"
            >
              {/* Close Button */}
              <div className="flex justify-end mb-4 -mt-2 -mr-2">
                <button
                  onClick={handleCloseModal}
                  className="p-2 hover:bg-romantic-100 rounded-full transition-colors"
                  aria-label="Close"
                >
                  <X className="w-6 h-6 text-romantic-600" />
                </button>
              </div>

              {/* Content */}
              {showLoveLetter ? (
                <LoveLetter onClose={handleCloseModal} />
              ) : showPropose ? (
                <ProposeSection onClose={handleCloseModal} onContinue={handleContinue} isValentinesDay={true} />
              ) : (
                <DailyMessage date={selectedDate} onClose={handleCloseModal} />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="text-center py-6 sm:py-8 text-romantic-400">
        <p className="font-dancing text-lg sm:text-2xl">Made with Love & Hearts ❤️</p>
      </footer>
    </div>
  );
}

const DailyMessage = ({ date, onClose }) => {
  const messages = {
    7: {
      day: 'Rose Day',
      icon: '🌹',
      text: "A single rose can be my garden... and YOU are the most beautiful rose in it!",
      gif: "https://media.tenor.com/lmZC9oYpaGsAAAAi/tkthao219-bubududu.gif"
    },
    8: {
      day: 'Propose Day',
      icon: '💍',
      text: "I don't need the whole world to love me. I just need you. Will you walk beside me forever?",
      gif: "https://media.tenor.com/2csFlkJ3TyAAAAAm/tkthao219-bubududu.webp"
    },
    9: {
      day: 'Chocolate Day',
      icon: '🍫',
      text: "Life is like a box of chocolates, but having you is the sweetest part of it all!",
      gif: "https://media1.tenor.com/m/WHfFRSqfyywAAAAd/flowers-chocolate.gif"
    },
    10: {
      day: 'Teddy Day',
      icon: '🧸',
      text: "Sending you a big warm teddy hug to remind you that you're always in my thoughts.",
      gif: "https://media1.tenor.com/m/mM8LgnORvNgAAAAd/hi-i-love-you.gif"
    },
    11: {
      day: 'Promise Day',
      icon: '🤝',
      text: "I promise to be your strength when you're weak and your laughter when you're sad.",
      gif: "https://media1.tenor.com/m/-6K2HtmiotUAAAAC/promise-pinky-promise.gif"
    },
    12: {
      day: 'Hug Day',
      icon: '🤗',
      text: "Sometimes, a hug is all we need to feel like everything is going to be okay.",
      gif: "https://media.tenor.com/gysUMlpH3wAAAAAm/love-couple.webp"
    },
    13: {
      day: 'Kiss Day',
      icon: '💋',
      text: "A kiss is a lovely trick designed by nature to stop speech when words become superfluous.",
      gif: "https://media1.tenor.com/m/VZIgjDexr14AAAAC/love-you-have-a-good-day.gif"
    },
    14: {
      day: "Valentine's Day",
      icon: '❤️',
      text: "Today is the day to celebrate our love. You make every moment magical and beautiful.",
      gif: "https://media.tenor.com/6ULDEgEuCD4AAAAM/i-love-you-images-i-love-you-by-jony-datta.gif"
    },
  };

  const current = messages[date];

  if (!current) return (
    <div className="p-4 bg-romantic-100 rounded-xl">
      <p className="text-romantic-600 italic">This day has its own secret charm... coming soon! ✨</p>
    </div>
  );

  return (
    <div className="space-y-3 sm:space-y-4 w-full text-center">
      <div className="text-4xl sm:text-5xl animate-bounce">{current.icon}</div>
      <h3 className="text-2xl sm:text-3xl font-dancing font-bold text-romantic-700">{current.day}</h3>
      <p className="text-base sm:text-lg text-romantic-800 font-medium italic">"{current.text}"</p>
      <div className="w-full max-w-xs mx-auto overflow-hidden rounded-2xl border-4 border-romantic-200">
        <img src={current.gif} alt={current.day} className="w-full h-auto" loading="lazy" />
      </div>
    </div>
  );
};

const LoveLetter = ({ onClose }) => {
  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2 }}
        className="text-6xl sm:text-7xl"
      >
        💌
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-3xl sm:text-4xl font-dancing font-bold text-romantic-700"
      >
        My Love Letter
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-md bg-gradient-to-br from-romantic-50 to-romantic-100 rounded-2xl p-6 sm:p-8 border-2 border-romantic-200"
      >
        <div className="space-y-4 text-sm sm:text-base text-romantic-800 leading-relaxed">
          <p className="font-dancing text-lg sm:text-xl text-romantic-700">Dear love of my life,</p>

          <p>
            Every moment with you feels like a beautiful dream I never want to wake up from. Your smile brightens my darkest days, and your laughter is the sweetest music to my ears.
          </p>

          <p>
            You are my forever, my always, my everything. In your eyes, I found my home, and in your heart, I found my purpose. With you, I want to create a thousand beautiful memories, write endless love stories, and grow old hand in hand.
          </p>

          <p>
            Thank you for choosing me, for believing in us, and for making every single day an adventure filled with love. You are my greatest blessing, my wildest dream come true.
          </p>

          <p>
            Forever yours,
            <br />
            <span className="font-dancing text-2xl text-romantic-600">❤️ Your Love ❤️</span>
          </p>
        </div>
      </motion.div>

      {/* Video Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-md mt-4"
      >
        <h3 className="text-lg sm:text-xl font-dancing font-bold text-romantic-700 mb-3 text-center">
          🎬 Our Special Moment
        </h3>
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-4 border-romantic-200 bg-black shadow-lg">
          <video
            controls
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500&h=300&fit=crop"
          >
            <source
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClose}
        className="mt-6 px-8 py-3 bg-romantic-600 text-white rounded-full text-base sm:text-lg font-bold hover:bg-romantic-700 transition-colors shadow-lg"
      >
        Close Letter
      </motion.button>
    </div>
  );
};

export default App;
