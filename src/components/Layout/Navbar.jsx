import { useState } from 'react';
import { useModal } from '../../context/ModalContext';

function Navbar() {
  const { openContactModal } = useModal();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="fixed top-0 w-full p-8 flex justify-between items-center z-50 mix-blend-difference text-white">
        <a href={import.meta.env.BASE_URL} className="display font-bold text-xl tracking-tighter text-white hover:opacity-90 transition-opacity">
          NEOLIA
        </a>
        <div className="hidden md:flex gap-10 text-xs uppercase tracking-widest text-white">
          <a href="#work" className="text-white hover:opacity-90 transition-opacity">Collection</a>
          <a href="#about" className="text-white hover:opacity-90 transition-opacity">About</a>
          <button
            type="button"
            onClick={openContactModal}
            className="text-white hover:opacity-90 transition-opacity bg-transparent border-0 p-0 cursor-pointer text-xs uppercase tracking-widest font-inherit"
          >
            Contact
          </button>
        </div>
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white hover:opacity-90 transition-opacity bg-transparent border-0 p-0 cursor-pointer text-xs uppercase tracking-widest font-inherit"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </nav>
      {/* Mobile menu — outside nav so mix-blend-difference doesn't affect it; solid bg */}
      <div
        className={`fixed inset-0 md:hidden flex flex-col items-center justify-center gap-8 pt-24 text-white mix-blend-normal transition-opacity duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto z-[100]' : 'opacity-0 pointer-events-none z-40'}`}
        style={{ backgroundColor: menuOpen ? '#0a0a0a' : undefined }}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          onClick={closeMenu}
          className="absolute top-8 right-8 py-2 px-4 text-sm uppercase tracking-widest border border-white/40 text-white hover:bg-white hover:text-black transition-colors"
          aria-label="Close menu"
        >
          Close
        </button>
        <a href="#work" className="text-lg uppercase tracking-widest hover:opacity-80 transition-opacity" onClick={closeMenu}>
          Collection
        </a>
        <a href="#about" className="text-lg uppercase tracking-widest hover:opacity-80 transition-opacity" onClick={closeMenu}>
          About
        </a>
        <button
          type="button"
          onClick={() => { openContactModal(); closeMenu(); }}
          className="text-lg uppercase tracking-widest hover:opacity-80 transition-opacity bg-transparent border-0 p-0 cursor-pointer font-inherit"
        >
          Contact
        </button>
      </div>
    </>
  );
}

export default Navbar;
