// components/PortfolioCard.tsx
"use client";
import Image from "next/image";
import { Github } from "lucide-react";

const PortfolioCard = () => {
  return (
    <section id="projets" className="bg-gray-800 text-white py-8 md:py-16 px-4 md:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-pink-500 mb-8 md:mb-12">Explorez mes Projet</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        {/* Card */}
        <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition">
          <div className="relative w-full h-48 md:h-64">
            <Image
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGo5gQaV1-yewl9IvHbTKuexqrClJLCDoSjA&s"
              alt="Dashboard interactive"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-4 md:p-6">
            <h3 className="text-xl md:text-2xl font-semibold text-pink-500 mb-2">Dashboard Interactive</h3>
            <p className="text-gray-300 text-sm md:text-base mb-4">
              Tableau de bord interactif réalisé pour une société de construction à Marrakech. Conçu avec Power BI pour une visualisation percutante.
            </p>

            <div className="flex flex-wrap gap-3 md:gap-4">
              <a
                href="#"
                target="_blank"
                className="bg-gradient-to-r from-rose-500 to-orange-400 text-white px-4 md:px-6 py-2 rounded-full font-semibold shadow hover:scale-105 transition text-sm md:text-base"
              >
                Voir Demo 🚀
              </a>
              <a
                href="#"
                target="_blank"
                className="flex items-center gap-2 border border-pink-500 text-pink-500 px-4 md:px-5 py-2 rounded-full hover:bg-pink-500 hover:text-white transition text-sm md:text-base"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Repeat the same card structure for other cards */}
        {/* Card 2 */}
        <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition">
          <div className="relative w-full h-48 md:h-64">
            <Image
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGo5gQaV1-yewl9IvHbTKuexqrClJLCDoSjA&s"
              alt="Dashboard interactive"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-4 md:p-6">
            <h3 className="text-xl md:text-2xl font-semibold text-pink-500 mb-2">Dashboard Interactive</h3>
            <p className="text-gray-300 text-sm md:text-base mb-4">
              Tableau de bord interactif réalisé pour une société de construction à Marrakech. Conçu avec Power BI pour une visualisation percutante.
            </p>

            <div className="flex flex-wrap gap-3 md:gap-4">
              <a
                href="#"
                target="_blank"
                className="bg-gradient-to-r from-rose-500 to-orange-400 text-white px-4 md:px-6 py-2 rounded-full font-semibold shadow hover:scale-105 transition text-sm md:text-base"
              >
                Voir Demo 🚀
              </a>
              <a
                href="#"
                target="_blank"
                className="flex items-center gap-2 border border-pink-500 text-pink-500 px-4 md:px-5 py-2 rounded-full hover:bg-pink-500 hover:text-white transition text-sm md:text-base"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition">
          <div className="relative w-full h-48 md:h-64">
            <Image
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGo5gQaV1-yewl9IvHbTKuexqrClJLCDoSjA&s"
              alt="Dashboard interactive"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-4 md:p-6">
            <h3 className="text-xl md:text-2xl font-semibold text-pink-500 mb-2">Dashboard Interactive</h3>
            <p className="text-gray-300 text-sm md:text-base mb-4">
              Tableau de bord interactif réalisé pour une société de construction à Marrakech. Conçu avec Power BI pour une visualisation percutante.
            </p>

            <div className="flex flex-wrap gap-3 md:gap-4">
              <a
                href="#"
                target="_blank"
                className="bg-gradient-to-r from-rose-500 to-orange-400 text-white px-4 md:px-6 py-2 rounded-full font-semibold shadow hover:scale-105 transition text-sm md:text-base"
              >
                Voir Demo 🚀
              </a>
              <a
                href="#"
                target="_blank"
                className="flex items-center gap-2 border border-pink-500 text-pink-500 px-4 md:px-5 py-2 rounded-full hover:bg-pink-500 hover:text-white transition text-sm md:text-base"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition">
          <div className="relative w-full h-48 md:h-64">
            <Image
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGo5gQaV1-yewl9IvHbTKuexqrClJLCDoSjA&s"
              alt="Dashboard interactive"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-4 md:p-6">
            <h3 className="text-xl md:text-2xl font-semibold text-pink-500 mb-2">Dashboard Interactive</h3>
            <p className="text-gray-300 text-sm md:text-base mb-4">
              Tableau de bord interactif réalisé pour une société de construction à Marrakech. Conçu avec Power BI pour une visualisation percutante.
            </p>

            <div className="flex flex-wrap gap-3 md:gap-4">
              <a
                href="#"
                target="_blank"
                className="bg-gradient-to-r from-rose-500 to-orange-400 text-white px-4 md:px-6 py-2 rounded-full font-semibold shadow hover:scale-105 transition text-sm md:text-base"
              >
                Voir Demo 🚀
              </a>
              <a
                href="#"
                target="_blank"
                className="flex items-center gap-2 border border-pink-500 text-pink-500 px-4 md:px-5 py-2 rounded-full hover:bg-pink-500 hover:text-white transition text-sm md:text-base"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioCard;