import { Leaf } from 'lucide-react';
import { BRAND } from '../constants/content';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F4F7ED]/95 backdrop-blur-sm border-b border-[#00C853]/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#00C853] p-2 rounded-lg">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#004D40]">{BRAND.name}</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#drops"
              className="text-[#050505] hover:text-[#00C853] font-medium transition-colors"
            >
              Shop
            </a>
            <a
              href="#story"
              className="text-[#050505] hover:text-[#00C853] font-medium transition-colors"
            >
              Our Story
            </a>
            <a
              href="#workshops"
              className="text-[#050505] hover:text-[#00C853] font-medium transition-colors"
            >
              Workshops
            </a>
            <a
              href="#contact"
              className="text-[#050505] hover:text-[#00C853] font-medium transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
