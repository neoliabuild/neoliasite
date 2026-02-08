import { useModal } from '../../context/ModalContext';

function Footer() {
  const { openContactModal } = useModal();

  return (
    <footer className="footer-sticky" id="contact">
      <div className="relative z-10 text-center">
        <div className="text-xs uppercase tracking-[0.3em] mb-4 text-gray-500">Start a conversation</div>
        <button
          type="button"
          onClick={openContactModal}
          className="display text-[8vw] leading-none hover:text-gray-400 transition-colors bg-transparent border-0 p-0 cursor-pointer text-inherit"
        >
          GET IN TOUCH
        </button>
        <div className="flex justify-center gap-8 mt-12 text-sm uppercase tracking-widest text-gray-400">
          <a href="#" className="hover:text-white">Instagram</a>
          <a href="#" className="hover:text-white">LinkedIn</a>
          <a href="#" className="hover:text-white">Pinterest</a>
        </div>
        <div className="mt-20 text-[10px] text-gray-700">
          © {new Date().getFullYear()} NEOLIA
        </div>
      </div>
      <img
        src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1c6b6980-54e4-4d8c-9ff6-e09b844d7b01_3840w.webp"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
      />
    </footer>
  );
}

export default Footer;
