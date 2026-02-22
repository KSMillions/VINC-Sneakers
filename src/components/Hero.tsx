import { motion } from 'motion/react';

export default function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Image - Using a placeholder that matches the moody aesthetic */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1552346154-21d32810aba3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
          filter: 'grayscale(100%) contrast(120%)'
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white tracking-tighter mb-6"
        >
          V Inc
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-300 max-w-lg font-light tracking-wide mb-10"
        >
          Curated footwear for the modern connoisseur.
          Seamless style. Uncompromising quality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <a 
            href="#catalogue"
            className="px-8 py-4 bg-white text-black font-medium text-sm tracking-widest uppercase hover:bg-gray-200 transition-colors duration-300"
          >
            Shop Collection
          </a>
        </motion.div>
      </div>
    </div>
  );
}
