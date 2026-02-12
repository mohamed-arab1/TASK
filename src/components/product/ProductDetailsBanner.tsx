export function ProductDetailsBanner() {
  return (
    <section className="relative w-full bg-white overflow-hidden">
      {/* Wavy pattern background */}
      <div className="absolute inset-0 opacity-20">
        <svg
          className="w-full h-full"
          viewBox="0 0 1200 300"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,120 Q200,80 400,120 T800,120 T1200,120 L1200,300 L0,300 Z"
            fill="#F3F4F6"
          />
          <path
            d="M0,180 Q300,140 600,180 T1200,180 L1200,300 L0,300 Z"
            fill="#F3F4F6"
          />
          <path
            d="M0,150 Q250,110 500,150 T1000,150 T1200,150 L1200,300 L0,300 Z"
            fill="#F3F4F6"
          />
        </svg>
      </div>

      {/* Watermark text - large outlined */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span
          className="text-[140px] md:text-[200px] lg:text-[280px] font-extrabold select-none"
          style={{
            color: 'transparent',
            WebkitTextStroke: '1px #E5E7EB',
            fontFamily: 'sans-serif',
          }}
          aria-hidden="true"
        >
          Product Details
        </span>
      </div>

      {/* Main text - centered */}
      <div className="relative z-10 flex items-center justify-center py-20 md:py-28 lg:py-36 px-4">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black">
          Product Details
        </h2>
      </div>
    </section>
  );
}

