



import type { Route } from "./+types/index";
import { buildMeta } from "~/lib/seo";
import { FaCode, FaServer, FaDatabase, FaTools, FaRobot, FaPuzzlePiece } from "react-icons/fa";

export function meta({}: Route.MetaArgs) {
  return buildMeta({
    title: "About – Athanasios Bogiannidis",
    description: "Who I am, how I work and the technologies I use as a junior full-stack developer.",
    path: "/about",
  });
}

const techGroups = [
  {
    title: 'Frontend',
    icon: FaCode,
    items: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'React', 'Next.js', 'React Router', 'TanStack Query', 'Tailwind CSS', 'Bootstrap', 'Chart.js', 'Framer Motion'],
  },
  {
    title: 'Backend',
    icon: FaServer,
    items: ['Node.js', 'Express.js', 'REST APIs', 'NextAuth', 'Strapi CMS'],
  },
  {
    title: 'Databases',
    icon: FaDatabase,
    items: ['MongoDB', 'Mongoose', 'SQL', 'MySQL'],
  },
  {
    title: 'Tools',
    icon: FaTools,
    items: ['Git', 'GitHub', 'VS Code', 'npm', 'Vite', 'Vercel', 'Cloudinary', 'Mapbox'],
  },
  {
    title: 'AI Tools',
    icon: FaRobot,
    items: ['Claude', 'Cursor'],
  },
  {
    title: 'Also familiar with',
    icon: FaPuzzlePiece,
    items: ['React Native', 'C', 'C++', 'Java'],
  },
];

const AboutPage = () => {
  return (
    <div className='max-w-5xl mx-auto px-6 py-16 bg-gray-900'>

      {/* Intro */}
      <div className='flex flex-col md:flex-row md:items-start items-center gap-10 mb-12'>
        <img
          src='/images/profile.jpg'
          alt='profile'
          className='w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md'
        />
        <div>
          <h1 className='text-3xl font-bold text-white mb-2'>
            Hey, I'm Sakis 👋
          </h1>
          <p className='text-gray-300 text-lg mb-4'>
            I’m a Junior Full-Stack Developer based in Thessaloniki, with a degree in Computer Science.
            I build web applications end to end, from responsive React and Next.js interfaces to
            REST APIs, authentication and MongoDB databases.
          </p>
          <p className='text-gray-300 text-lg'>
            I enjoy turning ideas into working products, writing clean, readable code and learning
            by building real projects that are live and on GitHub.
          </p>
        </div>
      </div>

      {/* Bio Section */}
      <div className='mb-12'>
        <h2 className='text-2xl font-semibold text-white mb-4'>🎯 My Goal</h2>
        <p className='text-gray-300 leading-relaxed'>
          I’m looking for my first role as a Junior Software Engineer, where I can join a team,
          work on real products and learn from experienced developers. I want to keep growing
          across the full stack, writing reliable code, understanding the business side of what
          I build and delivering features that people actually use.
        </p>
      </div>

      {/* Tech Stack */}
      <h2 className='text-2xl font-semibold text-white mb-4'>🚀 Tech I Use</h2>
      <div className='grid gap-5 md:grid-cols-2'>
        {techGroups.map(({ title, icon: Icon, items }) => (
          <div
            key={title}
            className='bg-gray-800/60 border border-gray-700 rounded-lg p-5 transition hover:border-gray-600'
          >
            <h3 className='flex items-center gap-2 text-base font-semibold text-blue-400 mb-4'>
              <Icon className='text-lg' />
              {title}
            </h3>
            <ul className='flex flex-wrap gap-2 text-sm'>
              {items.map((tech) => (
                <li
                  key={tech}
                  className='bg-gray-700/70 text-gray-200 border border-gray-600/50 px-3 py-1 rounded-md transition hover:border-blue-500/60 hover:text-white'
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutPage