export function SeamlessImage({ src, alt = '', eager = false }) {
  return (
    <div
      className="seamless-section"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        className="seamless-bg-img"
      />
    </div>
  );
}
