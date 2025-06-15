import Image from 'next/image'
import Link from 'next/link'
import ServiceCards from './ServicesCard'

export default function HeroSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 px-4 md:px-48 py-10 md:py-20 bg-gray-800">
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center md:items-start space-y-6 md:space-y-8 text-white text-center md:text-left">
          <h1 className="text-2xl md:text-5xl font-bold tracking-tight">
            Salam 👋
          </h1>
          <h1 className="text-2xl md:text-5xl font-bold tracking-tight">
            Nourdine Bouya
          </h1>
          <h2 className='text-lg md:text-xl'>📊 Expert en Data Analytics – Excel | Power BI | SQL</h2>
          <p className="text-base md:text-xl max-w-2xl leading-relaxed">
            🎯 Vous cherchez à analyser vos données, automatiser vos rapports,
            ou prendre des décisions éclairées grâce à la puissance des chiffres ?
            Je mets à votre service des années d'expertise en Excel avancé, Power
            BI interactif, et SQL pour transformer vos données en informations claires et utiles.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
            <Link
              href="#projets"
              className="inline-flex items-center justify-center px-6 md:px-8 py-2 border-2
               border-rose-400 text-md hover:bg-rose-600 
               font-medium rounded-full text-black bg-rose-500 transition-colors"
            >
              Mes Projets
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-6 md:px-8 py-2 border-2 border-rose-400 text-md hover:bg-rose-600 font-medium rounded-full text-white bg-gray-700 hover:scale-105 
                                    transition"
            >
              Contactez-Moi
            </Link>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-full relative w-full h-[300px] md:h-[600px] mt-8 md:mt-0">
        <Image
          alt="nourdine bouya"
          src="/bouya.png"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}