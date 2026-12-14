/* Loads the small file on phones and cards, the full file on large screens. */
export default function Pic({ img, alt = '', sizes = '100vw', eager = false, ...rest }) {
  return (
    <img
      src={img.src}
      srcSet={`${img.small} ${img.sw}w, ${img.src} ${img.w}w`}
      sizes={sizes}
      width={img.w}
      height={img.h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...rest}
    />
  )
}
