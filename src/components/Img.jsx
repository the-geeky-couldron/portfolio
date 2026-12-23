const base = import.meta.env.BASE_URL;

export default function Img({ name, w, h, alt, eager, ...props }) {
  return <img src={`${base}projects/${name}.webp`} width={w} height={h} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" {...props} />;
}
