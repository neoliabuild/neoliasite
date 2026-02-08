import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Preloader from './components/Layout/Preloader';
import HomePage from './pages/HomePage';
import Modal from './components/UI/Modal';
import { ModalProvider, useModal } from './context/ModalContext';
import './App.css';

function Modals() {
  const { projectModalOpen, contactModalOpen, closeModals } = useModal();
  return (
    <>
      <Modal
        isOpen={projectModalOpen}
        onClose={closeModals}
        title="View Project"
      >
        <p>
          On your real site, these will link to dedicated service or project pages for SEO and conversion. Each project can have its own URL, meta description, and gallery.
        </p>
      </Modal>
      <Modal
        isOpen={contactModalOpen}
        onClose={closeModals}
        title="Get in touch"
      >
        <p>
          On your real site, this will link to a multistep booking or enquiry flow to qualify leads, capture requirements, and schedule calls—so you only hear from serious clients.
        </p>
      </Modal>
    </>
  );
}

gsap.registerPlugin(ScrollTrigger);

function App() {
  const lenisRef = useRef(null);

  // Lenis smooth scroll + GSAP ScrollTrigger integration
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smooth: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        if (arguments.length) {
          lenis.scrollTo(value);
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  // Loader timeline + initSite (hero, parallax, text reveal, cards, footer)
  useEffect(() => {
    const MIN_LOADER_TIME_MS = 2200; // Minimum time loader is visible so it's always seen
    const startTime = Date.now();

    function initSite() {
      // Hero text + subtitle
      gsap.to('.hero-text span', {
        y: 0,
        stagger: 0.1,
        duration: 1.5,
        ease: 'power4.out',
      });
      gsap.to('.hero-fade', { opacity: 1, duration: 1, delay: 0.5 });

      // Hero image parallax
      gsap.to('.hero-img', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-img',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Intro text reveal on scroll
      const splitElements = document.querySelectorAll('.split-animate');
      splitElements.forEach((el) => {
        const words = el.querySelectorAll('.word-inner');
        if (!words.length) return;
        gsap.to(words, {
          y: '0%',
          duration: 1,
          ease: 'power3.out',
          stagger: 0.02,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // Card stack scale/opacity
      const cards = gsap.utils.toArray('.card-item');
      cards.forEach((card, i) => {
        const nextCard = cards[i + 1];
        if (nextCard) {
          gsap.to(card.querySelector('.card-inner'), {
            scale: 0.9,
            opacity: 0.4,
            ease: 'none',
            scrollTrigger: {
              trigger: nextCard,
              start: 'top bottom',
              end: 'top 10vh',
              scrub: true,
            },
          });
        }
      });

      // Footer parallax
      gsap.from('.footer-sticky > div', {
        y: 100,
        opacity: 0.5,
        scale: 0.9,
        scrollTrigger: {
          trigger: '.footer-sticky',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }

    const loadTl = gsap.timeline({
      onComplete: () => {
        const elapsed = Date.now() - startTime;
        const wait = Math.max(0, MIN_LOADER_TIME_MS - elapsed);
        const finish = () => {
          document.body.classList.add('loaded');
          initSite();
        };
        if (wait > 0) setTimeout(finish, wait);
        else finish();
      },
    });

    // Typewriter: reveal NEOLIA letter by letter (slower, deliberate pace)
    loadTl
      .to('.loader-letter', {
        opacity: 1,
        duration: 0.2,
        stagger: 0.32,
        ease: 'power2.out',
      })
      .to({}, { duration: 0.5 }) // hold after word is complete
      .to('.loader-bar', { width: '100%', duration: 1.5, ease: 'power2.inOut' })
      .to('.loader-text', { y: -50, opacity: 0, duration: 0.5 })
      .to('.loader', { yPercent: -100, duration: 1, ease: 'power4.inOut' });
  }, []);

  return (
    <ModalProvider>
      <Preloader />
      <div className="app-content">
        <div className="noise-overlay" aria-hidden="true" />
        <Navbar />
        <div className="wrapper">
          <HomePage />
        </div>
        <Footer />
        <Modals />
      </div>
    </ModalProvider>
  );
}

export default App;
