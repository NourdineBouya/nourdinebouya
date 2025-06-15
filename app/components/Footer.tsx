import Link from 'next/link'
import { FaPhone, FaEnvelope, FaYoutube } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className=" bg-black text-white">
      {/* Wave SVG */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform -translate-y-full">
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[60px]"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-gray-900"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Informations de contact */}
          <div>
            <h3 className="text-2xl font-bold mb-6 uppercase">Nourdine Bouya</h3>
            <p className="text-gray-400 mb-4">📊 Expert en Data Analytics – Excel | Power BI | SQL</p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <FaPhone className="text-blue-500" />
                <Link href="tel:+212662424068" className="hover:text-blue-500 transition-colors">
                  06 62 42 40 68
                </Link>
              </div>
              
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-blue-500" />
                <Link href="mailto:nourdinebouya@gmail.com" className="hover:text-blue-500 transition-colors">
                  nourdinebouya@gmail.com
                </Link>
              </div>
              
              <div className="flex items-center space-x-3">
                <FaYoutube className="text-blue-500" />
                <Link 
                  href="https://www.youtube.com/@nourdinebouya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-colors"
                >
                  Chaîne YouTube
                </Link>
              </div>
            </div>
          </div>

          {/* Navigation rapide */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                ✅ Tableaux de bord dynamiques
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                ✅ Automatisation des fichiers Excel
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                ✅ Visualisations percutantes pour vos réunions
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                ✅ Analyse et optimisation de vos performances
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Nourdine Bouya. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}