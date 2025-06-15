import React from 'react'

const PromoBanner = () => {
  return (
    <div>
      <section id='contact' className="bg-gray-800 text-white py-12 md:py-20 px-4 md:px-20">
        <h2 className="text-2xl md:text-4xl font-bold text-center text-pink-500 mb-8 md:mb-12">Avez-vous un projet en tete?</h2>

        <form className="max-w-2xl mx-auto space-y-4 md:space-y-6">
          <input
            type="text"
            placeholder="Nom Complet"
            className="w-full bg-transparent border-b-2 border-white py-2 md:py-3 px-1 placeholder-gray-400 focus:outline-none placeholder:text-lg md:placeholder:text-2xl"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-transparent border-b-2 border-white py-2 md:py-3 px-1 placeholder-gray-400 focus:outline-none placeholder:text-lg md:placeholder:text-2xl"
          />
          <input
            type="text"
            placeholder="Sujet"
            className="w-full bg-transparent border-b-2 border-white py-2 md:py-3 px-1 placeholder-gray-400 focus:outline-none placeholder:text-lg md:placeholder:text-2xl"
          />
          <textarea
            placeholder="Détails"
            rows={4}
            className="w-full bg-transparent border-b-2 border-white py-2 md:py-3 px-1 placeholder-gray-400 focus:outline-none resize-none placeholder:text-lg md:placeholder:text-2xl"
          ></textarea>

          <div className="text-center pt-4 md:pt-6">
            <button
              type="submit"
              className="bg-gradient-to-r from-rose-500 to-orange-400 text-white px-6 md:px-10 py-2 md:py-3 rounded-full font-semibold shadow hover:scale-105 transition text-sm md:text-base w-full sm:w-auto"
            >
              Envoyer 
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default PromoBanner