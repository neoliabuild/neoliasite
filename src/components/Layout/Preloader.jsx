function Preloader() {
  const letters = 'NEOLIA'.split('');
  return (
    <div className="loader">
      <div className="loader-text">
        {letters.map((letter, i) => (
          <span key={i} className="loader-letter">
            {letter}
          </span>
        ))}
      </div>
      <div className="loader-bar"></div>
    </div>
  );
}

export default Preloader;
