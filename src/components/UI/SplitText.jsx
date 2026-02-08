function SplitText({ children, className = '' }) {
  const text = typeof children === 'string' ? children : '';
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="word-wrap">
          <span className="word-inner">{word}&nbsp;</span>
        </span>
      ))}
    </span>
  );
}

export default SplitText;
