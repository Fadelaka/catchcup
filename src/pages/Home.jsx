import { motion } from "framer-motion";
import { Coffee, MapPin, Smile } from "lucide-react";
import useHaptics from "../hooks/useHaptics.js";

export default function Home() {
  const { vibrate } = useHaptics();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-10 bg-[#F7F4EF] text-[#333] font-['Nunito_Sans']">
      {/* LOGO + TITRE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center justify-center mb-10 mt-2 space-y-3 text-center"
      >
        <picture>
          <source
            srcSet="/CatchCup-AppIcon-Dark.png"
            media="(prefers-color-scheme: dark)"
          />
          <img
            src="/CatchCup-AppIcon.png"
            alt="Catchcup logo"
            className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 object-contain drop-shadow-md"
          />
        </picture>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#333]">
          Catchcup
        </h1>
        <p className="text-lg sm:text-xl text-[#4E4E4E] italic">
          Le temps d’un café à côté.
        </p>
      </motion.div>

      {/* CARTES */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl w-full px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card
          icon={<MapPin size={40} />}
          title="Autour de vous"
          text="Découvrez des personnes à proximité partageant vos centres d’intérêt."
        />
        <Card
          icon={<Coffee size={40} />}
          title="Prenez un café"
          text="Partagez un moment simple et sincère autour d’un café."
        />
        <Card
          icon={<Smile size={40} />}
          title="Créez du lien"
          text="Rencontrez, échangez et élargissez votre cercle humain et professionnel."
        />
      </motion.div>

      {/* BOUTON */}
      <motion.div
        className="mt-12 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <button
          onClick={() => vibrate(20)}
          className="bg-[#A9BFA8] hover:bg-[#95ad96] text-white rounded-full px-8 py-4 text-lg shadow-md transition-transform hover:scale-105 active:scale-95"
        >
          Explorer autour de moi
        </button>
      </motion.div>
    </div>
  );
}

function Card({ icon, title, text }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="rounded-2xl shadow-md bg-white/70 backdrop-blur-sm border border-white/30 p-6 text-center"
    >
      <div className="mx-auto mb-4 text-[#A9BFA8] flex justify-center">{icon}</div>
      <h2 className="text-xl font-medium mb-2">{title}</h2>
      <p className="text-sm text-gray-600">{text}</p>
    </motion.div>
  );
}
