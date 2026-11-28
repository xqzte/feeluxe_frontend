import logo from '../assets/logo.png';

/**
 * Real FeeLuxe brand mark (uploaded logo file). The source image already has
 * its own burgundy background baked in, so on light backgrounds (storefront
 * header) it renders as a small rounded badge - like a garment tag - which
 * fits the tailoring motif used elsewhere (stitch-line dividers, mono price
 * tags). On dark backgrounds (footer, admin sidebar) it can sit flush with
 * no border since the colors match.
 */
export default function Logo({ size = 'md', badge = true }) {
  const dims = { sm: 32, md: 44, lg: 56 }[size] || 44;

  return (
    <img
      src={logo}
      alt="FeeLuxe"
      style={{
        height: dims,
        width: 'auto',
        borderRadius: badge ? 'var(--radius-sm)' : 0,
        display: 'block',
      }}
    />
  );
}
