interface AdiladeLogoProps {
  className?: string
  imgClassName?: string
  rounded?: boolean
  shadow?: boolean
}

export default function AdiladeLogo({
  className = '',
  imgClassName = 'h-10 sm:h-12 w-auto',
  rounded = true,
  shadow = true,
}: AdiladeLogoProps) {
  return (
    <div
      className={`inline-flex items-center justify-center overflow-hidden transition-all duration-300 ${
        rounded ? 'rounded-xl' : ''
      } ${
        shadow ? 'shadow-sm hover:shadow-md' : ''
      } ${className}`}
    >
      <img
        src="/images/adilade_brand_logo.png"
        alt="Adilade Submersible Winding Wire"
        className={`object-contain ${imgClassName}`}
        loading="eager"
      />
    </div>
  );
}
