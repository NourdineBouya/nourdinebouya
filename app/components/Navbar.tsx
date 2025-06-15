import Link from 'next/link'
import { Menu } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function Navbar() {
  return (
    <nav className="bg-gray-900 shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold text-rose-500 underline">
              NOURDINE BOUYA
            </Link>
          </div>

          {/* Desktop Navigation Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link 
                href="/" 
                className="text-white transition-colors hover:text-rose-500"
              >
                Acceuil
              </Link>
              <Link 
                href="#aboutme" 
                className="text-white hover:text-rose-500 transition-colors"
              >
                Apropos
              </Link>
              <Link 
                href="#projets" 
                className="text-white hover:text-rose-500 transition-colors"
              >
                Projets
              </Link>
              <Link 
                href="/blog" 
                className="text-white hover:text-rose-500 transition-colors"
              >
                Blog
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <button className="text-white hover:text-rose-500 transition-colors">
                  <Menu className="h-6 w-6 text-white" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[80%] bg-gray-700 border-l border-gray-700">
                <div className="flex flex-col space-y-6 mt-8">
                  <Link 
                    href="/" 
                    className="text-white text-lg transition-colors hover:text-rose-500"
                  >
                    Acceuil
                  </Link>
                  <Link 
                    href="#aboutme" 
                    className="text-white text-lg hover:text-rose-500 transition-colors"
                  >
                    Apropos
                  </Link>
                  <Link 
                    href="#projets" 
                    className="text-white text-lg hover:text-rose-500 transition-colors"
                  >
                    Projets
                  </Link>
                  <Link 
                    href="/blog" 
                    className="text-white text-lg hover:text-rose-500 transition-colors"
                  >
                    Blog
                  </Link>
                  <Link 
                    href="#contact" 
                    className="inline-flex items-center justify-center px-6 py-2 border-2 border-rose-400 text-md hover:bg-rose-600 font-medium rounded-full text-white bg-gray-700 hover:scale-105 transition"
                  >
                    Get in touch
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Devis Button - Desktop Only */}
          <div className="hidden md:flex flex-shrink-0">
            <Link 
              href="#contact" 
              className="inline-flex items-center px-8 py-2 border-2 border-rose-400 text-md
               hover:bg-rose-600 font-medium rounded-full text-white bg-gray-700 hover:scale-105 
                                    transition"
            >
              Get in touch 
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}