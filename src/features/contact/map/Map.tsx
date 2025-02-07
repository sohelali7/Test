/**
 * Map Component
 *
 * This component renders an embedded Google Map inside a responsive container.
 * It uses an iframe to display a specific location (Austin, TX, USA) and adjusts
 * its height dynamically based on screen size.
 *
 * Props: None
 *
 * Usage:
 * ```jsx
 * <Map />
 * ```
 */
export function Map() {
  return (
    <div className="w-full 2xl:h-[20vw] h-72 rounded-lg overflow-hidden">
      <iframe
        title="Google Map"
        className="w-full h-full"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3125.647165588454!2d-97.7427843!3d30.2671539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b5998398b57b%3A0x2f703c8f0e21b26f!2sAustin%2C%20TX%2C%20USA!5e0!3m2!1sen!2sus!4v1700000000000"
        allowFullScreen
        loading="lazy"
      ></iframe>
    </div>
  );
}
