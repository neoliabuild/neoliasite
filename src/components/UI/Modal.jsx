function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close modal"
      />
      <div className="relative bg-[var(--c-bg)] max-w-lg w-full p-10 md:p-12 shadow-2xl border border-black/10">
        <h2 id="modal-title" className="display text-2xl md:text-3xl font-bold uppercase tracking-tight text-[var(--c-dark)] mb-6">
          {title}
        </h2>
        <div className="text-[var(--c-dark)] font-light leading-relaxed text-gray-700">
          {children}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-8 text-xs uppercase tracking-[0.3em] border-b border-[var(--c-dark)] pb-1 hover:opacity-70 transition-opacity"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default Modal;
