import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { FaSearchPlus, FaTimes } from 'react-icons/fa';

type ImageLightboxProps = {
  /** Image shown on the page (e.g. Cloudinary "medium"). */
  src: string;
  /** Full-resolution image shown in the lightbox (Cloudinary original). */
  fullSrc: string;
  alt: string;
};

// Shared-element name: only one of the two images carries it at any time.
const VT_NAME = 'project-image';
const FADE_MS = 150;

type Motion = 'view-transition' | 'fade' | 'none';

// Browser-only helpers: called from event handlers, never during render (SSR-safe).
function getMotion(): Motion {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'none';
  return typeof document.startViewTransition === 'function' ? 'view-transition' : 'fade';
}

const ImageLightbox = ({ src, fullSrc, alt }: ImageLightboxProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [fade, setFade] = useState<'in' | 'out' | null>(null);
  const [fullLoaded, setFullLoaded] = useState(false);

  // Lock page scroll while open (compensating for the scrollbar so nothing shifts).
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const scrollbar = window.innerWidth - html.clientWidth;
    const prev = { overflow: html.style.overflow, paddingRight: html.style.paddingRight };
    html.style.overflow = 'hidden';
    if (scrollbar > 0) html.style.paddingRight = `${scrollbar}px`;
    return () => {
      html.style.overflow = prev.overflow;
      html.style.paddingRight = prev.paddingRight;
    };
  }, [open]);

  const openLightbox = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    const motion = getMotion();
    const show = () => {
      flushSync(() => {
        setOpen(true);
        setFade(motion === 'fade' ? 'in' : null);
      });
      dialog.showModal();
    };
    if (motion === 'view-transition') document.startViewTransition(show);
    else show();
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    const motion = getMotion();
    const hide = () => {
      dialog.close();
      flushSync(() => {
        setOpen(false);
        setFade(null);
      });
      triggerRef.current?.focus({ preventScroll: true });
    };
    if (motion === 'view-transition') {
      document.startViewTransition(hide);
    } else if (motion === 'fade') {
      setFade('out');
      window.setTimeout(hide, FADE_MS);
    } else {
      hide();
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type='button'
        onClick={openLightbox}
        aria-label='Open image'
        className='group relative block w-full overflow-hidden rounded-lg shadow-md cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400'
      >
        <img
          src={src}
          alt={alt}
          className='w-full rounded-lg'
          style={{ viewTransitionName: open ? 'none' : VT_NAME }}
        />
        <span
          aria-hidden
          className='absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100'
        >
          <span className='inline-flex items-center gap-2 rounded-full bg-gray-900/80 border border-gray-600 px-4 py-2 text-sm font-medium text-white shadow-lg'>
            <FaSearchPlus /> Zoom
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={alt}
        // Esc: run our (animated) close instead of the browser's instant one.
        onCancel={(e) => {
          e.preventDefault();
          closeLightbox();
        }}
        // Keep state in sync if the dialog is closed some other way.
        onClose={() => setOpen(false)}
        // Clicks on the dialog itself (not its children) are clicks on the backdrop area.
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
        className={[
          'fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-4 sm:p-8 open:flex items-center justify-center backdrop:bg-black/80 backdrop:backdrop-blur-sm',
          fade === 'in' && 'lightbox-fade-in',
          fade === 'out' && 'lightbox-fade-out',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {open && (
          <img
            src={fullLoaded ? fullSrc : src}
            alt={alt}
            onClick={(e) => e.stopPropagation()}
            className='max-h-[90vh] max-w-[95vw] object-contain rounded-xl shadow-2xl shadow-black/60'
            style={{ viewTransitionName: VT_NAME }}
          />
        )}
        {/* Preload the full-resolution image; swap it in once it's ready so the
            transition always starts from an already-loaded image. */}
        {open && !fullLoaded && fullSrc !== src && (
          <img src={fullSrc} alt='' hidden onLoad={() => setFullLoaded(true)} />
        )}

        <button
          type='button'
          onClick={closeLightbox}
          aria-label='Close'
          className='fixed top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-gray-800/90 border border-gray-600 text-gray-200 transition hover:bg-gray-700 hover:text-white focus-visible:outline-2 focus-visible:outline-blue-400'
        >
          <FaTimes aria-hidden />
        </button>

        <p className='hidden md:block fixed bottom-4 left-1/2 -translate-x-1/2 text-xs text-gray-400 pointer-events-none'>
          Press Esc or click outside to close
        </p>
      </dialog>
    </>
  );
};

export default ImageLightbox;
