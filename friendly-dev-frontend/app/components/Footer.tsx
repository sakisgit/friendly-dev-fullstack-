import { Link } from 'react-router';
import { FaDownload, FaLaptopCode } from 'react-icons/fa';
import { CV, SOCIAL_LINKS } from '~/lib/socials';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className='bg-gray-800 border-t border-gray-700 mt-16'>
      <div className='max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center md:items-start justify-between gap-6 text-center md:text-left'>
        <div>
          <Link to='/' className='inline-flex items-center gap-2 text-lg font-bold text-blue-300'>
            <FaLaptopCode className='text-blue-400 text-xl' />
            <span>Sakis Dev Lab</span>
          </Link>
          <p className='text-sm text-gray-400 mt-1'>
            Junior Full-Stack Developer · Thessaloniki, Greece
          </p>
        </div>

        <div className='flex flex-col items-center md:items-end gap-4'>
          <a
            href={CV.href}
            download={CV.downloadName}
            className='inline-flex items-center gap-2 text-sm text-blue-400 border border-blue-500 px-4 py-2 rounded hover:bg-blue-600 hover:text-white transition'
          >
            <FaDownload />
            Download CV
          </a>

          <ul className='flex items-center gap-5'>
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => {
              const external = href.startsWith('http');
              return (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                    className='text-gray-400 hover:text-blue-400 transition text-xl'
                  >
                    <Icon />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className='border-t border-gray-700'>
        <p className='max-w-6xl mx-auto px-6 py-4 text-xs text-gray-500 text-center'>
          © {year} Athanasios Bogiannidis. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
