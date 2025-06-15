// components/AboutMeSection.tsx
"use client";
import Image from "next/image";
import { Instagram, Twitter, Facebook } from "lucide-react";

const AboutMeSection = () => {
    return (
        <section id="aboutme" className="bg-gray-800 text-white py-8 md:py-16 px-4 md:px-40">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-20">
                {/* Left side - Image with background shape */}
                <div className="relative w-full md:w-auto">
                    <div className="absolute -left-4 -top-4 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-br from-pink-500 via-orange-400 to-yellow-400 rotate-[10deg] rounded-[60%_40%_30%_70%_/_60%_30%_70%_40%] z-0"></div>
                    <div className="relative z-10 rounded-full overflow-hidden w-64 h-64 md:w-96 md:h-96 mx-auto">
                        <Image
                            alt="Nourdine Bouya"
                            src="/bouya.png"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Right side - Content */}
                <div className="max-w-2xl text-center md:text-left">
                    <h2 className="text-4xl md:text-7xl font-bold text-pink-500 mb-4">À propos de moi</h2>
                    <p className="text-gray-300 text-lg md:text-xl mb-6">
                    
                    
                    

Je suis <span className="text-white text-2xl md:text-4xl font-semibold">Nourdine</span>, experte en analyse de données et passionnée par la transformation des données brutes en informations précieuses. Spécialisée dans 
<span className="text-white font-semibold">Excel, Power BI, and SQL</span>, je vous aide à prendre des décisions éclairées et basées sur les données. Fort d'un sens aigu du détail et de nombreuses années d'expérience, je crée des tableaux de bord clairs, automatise les rapports et optimise les performances.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-center">
                        <div>
                            <p className="text-4xl md:text-5xl font-bold text-pink-500">5+</p>
                            <p className="text-xl md:text-2xl text-gray-300">anns d'expérience</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold text-pink-500">100+</p>
                            <p className="text-xl md:text-2xl text-gray-300">Projects Fini</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold text-pink-500">20+</p>
                            <p className="text-xl md:text-2xl text-gray-300">Clients satisfaits</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <a
                            href="tel:0662424068"
                            className="w-full sm:w-auto bg-gradient-to-r from-rose-500 to-orange-400 text-white px-6 py-4 rounded-full font-semibold shadow hover:scale-105 transition text-center"
                        >
                            Contactez-moi  📞
                        </a>
                        <div className="flex gap-3">
                            <a href="#" className="p-2 border border-pink-500 rounded-full hover:bg-pink-500 transition">
                                <Instagram className="w-8 h-8 md:w-10 md:h-10" />
                            </a>
                            <a href="#" className="p-2 border border-pink-500 rounded-full hover:bg-pink-500 transition">
                                <Twitter className="w-8 h-8 md:w-10 md:h-10" />
                            </a>
                            <a href="#" className="p-2 border border-pink-500 rounded-full hover:bg-pink-500 transition">
                                <Facebook className="w-8 h-8 md:w-10 md:h-10" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMeSection;
