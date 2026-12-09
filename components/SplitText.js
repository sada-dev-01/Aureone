// Splits a heading into words (each inside a mask) so GSAP can slide them up.
export default function SplitText({ text, as: Tag = 'h2', className = '' }) {
  const words = text.split(' ');
  return (
    <Tag className={className} data-split aria-label={text}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="w" aria-hidden="true">
            <span className="wi">{word}</span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
