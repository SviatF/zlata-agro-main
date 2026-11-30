import { useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { cardPhoto, recoverPhoto } from '@/lib/media';
const isVideo = url => /\.mp4(?:[?#]|$)/i.test(url || '');

export default function ProductImageCarousel({ images, badge, name }) {
  const [current, setCurrent] = useState(0);
  const validImages = images.filter(Boolean);

  const prev = () => setCurrent(i => (i - 1 + validImages.length) % validImages.length);
  const next = () => setCurrent(i => (i + 1) % validImages.length);

  const handleTouch = (() => {
    let startX = 0;
    return {
      onTouchStart: (e) => { startX = e.touches[0].clientX; },
      onTouchEnd: (e) => {
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
      },
    };
  })();

  return (
    <div className="flex flex-col gap-2 bg-gray-50 p-3 sm:p-4 lg:p-6">
      {/* Main image */}
      <div
        className="relative rounded-2xl overflow-hidden bg-white flex items-center justify-center shadow-sm"
        style={{ aspectRatio: '4/3', maxHeight: '60vw', minHeight: '200px' }}
        {...handleTouch}
      >
        {badge && (
          <span className={`absolute top-3 left-3 z-10 text-sm font-bold px-3 py-1.5 rounded-full ${
            badge === 'Хіт' ? 'bg-[#C9A227] text-[#0F1A14]' : 'bg-[#0F1A14] text-white'
          }`}>
            {badge}
          </span>
        )}
        {isVideo(validImages[current]) ? (
          <video key={validImages[current]} src={validImages[current]} controls playsInline preload="metadata" className="w-full h-full object-contain p-2 sm:p-4" aria-label={name + ' — відео'} />
        ) : (
          <img
          src={validImages[current]}
          alt={`${name} — фото ${current + 1}`}
          decoding="async"
          className="w-full h-full object-contain p-2 sm:p-4"
          onError={e => { recoverPhoto(e, validImages[current], '/placeholder.svg'); }}
        />
        )}
        {validImages.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-white rounded-full shadow flex items-center justify-center transition-all hover:scale-110"
            >
              <ChevronLeft size={18} className="text-gray-700" />
            </button>
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-white rounded-full shadow flex items-center justify-center transition-all hover:scale-110"
            >
              <ChevronRight size={18} className="text-gray-700" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {validImages.length > 1 && (
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
          {validImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 transition-all ${
                i === current ? 'border-[#C9A227] shadow-md' : 'border-transparent hover:border-gray-300'
              }`}
            >
              {isVideo(img) ? (
                <span className="flex h-full w-full items-center justify-center bg-[#0F1A14] text-[#C9A227]" aria-label="Відео"><Play size={20} /></span>
              ) : (
                <img
                src={cardPhoto(img)}
                loading="lazy" decoding="async"
                alt={`thumbnail ${i + 1}`}
                className="w-full h-full object-cover"
                onError={e => { recoverPhoto(e, img, '/placeholder.svg'); }}
              />
              )}
            </button>
          ))}
        </div>
      )}

      {/* Counter */}
      {validImages.length > 1 && (
        <div className="flex justify-center gap-1.5">
          {validImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all ${i === current ? 'bg-[#C9A227] w-5 h-2' : 'bg-gray-300 w-2 h-2 hover:bg-gray-400'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}