import { Link, useLocation } from 'react-router';
import { FaArrowRight, FaArrowUp, FaDownload, FaLaptopCode } from 'react-icons/fa';
import { CV, EMAIL, SOCIAL_LINKS } from '~/lib/socials';

const Footer = () => {
  const year = new Date().getFullYear();
  // The contact page already is the call to action.
  const showCta = useLocation().pathname !== '/contact';

  return (
    <footer className='relative mt-12 overflow-hidden bg-gray-900 border-t border-gray-800'>
      {/* Gradient accent line + soft glow */}
      <div className='absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent' />
      <div className='pointer-events-none absolute -top-32 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl' />

      <div className='relative max-w-6xl mx-auto px-6'>
        {/* CTA */}
        {showCta && (
        <div className='py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-b border-gray-800'>
          <div>
            <span className='inline-flex items-center gap-2 text-xs font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3 py-1 mb-3'>
              <span className='relative flex h-2 w-2'>
                <span className='absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping' />
                <span className='relative inline-flex h-2 w-2 rounded-full bg-emerald-400' />
              </span>
              Open to Junior Software Engineer roles
            </span>
            <h2 className='text-xl sm:text-2xl font-bold text-white'>
              Let’s build something{' '}
              <span className='bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent'>
                together.
              </span>
            </h2>
            <p className='mt-1 text-sm text-gray-400 max-w-xl'>
              Have a role, a project or just a question? I’d love to hear from you.
            </p>
          </div>

          <div className='flex flex-wrap gap-3'>
            <Link
              to='/contact'
              className='group inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-lg shadow-blue-600/20 hover:bg-blue-500 transition'
            >
              Get in touch
              <FaArrowRight className='text-sm transition group-hover:translate-x-1' />
            </Link>
            <a
              href={CV.href}
              download={CV.downloadName}
              className='inline-flex items-center gap-2 text-gray-200 border border-gray-700 bg-gray-800/60 px-5 py-2.5 rounded-lg font-medium hover:border-blue-500 hover:text-white transition'
            >
              <FaDownload className='text-sm' />
              Download CV
            </a>
          </div>
        </div>
        )}

        {/* Brand + Connect */}
        <div className='py-8 flex flex-col sm:flex-row sm:items-start justify-between gap-8'>
          <div>
            <Link to='/' className='inline-flex items-center gap-2 text-lg font-bold text-blue-300'>
              <FaLaptopCode className='text-blue-400 text-xl' />
              Sakis Dev Lab
            </Link>
            <p className='mt-2 text-sm text-gray-400 max-w-sm leading-relaxed'>
              Junior Full-Stack Developer based in Thessaloniki, Greece. Building web
              applications with React, Next.js, Node.js and MongoDB.
            </p>
          </div>

          <div className='sm:text-right'>
            <h3 className='text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3'>
              Connect
            </h3>
            <ul className='flex gap-3 sm:justify-end'>
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => {
                const external = href.startsWith('http');
                return (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      title={label}
                      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                      className='flex h-10 w-10 items-center justify-center rounded-lg border border-gray-700 bg-gray-800/60 text-gray-400 text-lg transition hover:-translate-y-0.5 hover:border-blue-500 hover:text-blue-400 hover:shadow-lg hover:shadow-blue-600/20'
                    >
                      <Icon />
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={`mailto:${EMAIL}`}
              className='mt-3 inline-block text-sm text-gray-400 hover:text-blue-400 transition break-all'
            >
              {EMAIL}
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className='py-4 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500'>
          <p>© {year} Athanasios Bogiannidis. All rights reserved.</p>
          <button
            type='button'
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className='group inline-flex items-center gap-2 hover:text-blue-400 transition cursor-pointer'
          >
            Back to top
            <FaArrowUp className='transition group-hover:-translate-y-0.5' />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
