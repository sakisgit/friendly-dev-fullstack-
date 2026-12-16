



import type { Route } from "./+types/index";
import { buildMeta } from "~/lib/seo";
import TechBadge from "~/components/TechBadge";
import { LuCode, LuServer, LuDatabase, LuWrench, LuSparkles, LuLayers } from "react-icons/lu";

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
    icon: LuCode,
    color: '#60A5FA',
    items: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'React', 'Next.js', 'React Router', 'TanStack Query', 'Tailwind CSS', 'Bootstrap', 'Chart.js', 'Framer Motion'],
  },
  {
    title: 'Backend',
    icon: LuServer,
    color: '#34D399',
    items: ['Node.js', 'Express.js', 'REST APIs', 'NextAuth', 'Strapi CMS'],
  },
  {
    title: 'Databases',
    icon: LuDatabase,
    color: '#A78BFA',
    items: ['MongoDB', 'Mongoose', 'SQL', 'MySQL', 'Supabase'],
  },
  {
    title: 'Tools',
    icon: LuWrench,
    color: '#FBBF24',
    items: ['Git', 'GitHub', 'GitHub Desktop', 'VS Code', 'npm', 'Vite', 'Vercel', 'Cloudinary', 'Mapbox'],
  },
  {
    title: 'AI Tools',
    icon: LuSparkles,
    color: '#F472B6',
    items: ['Claude', 'Cursor'],
  },
  {
    title: 'Also familiar with',
    icon: LuLayers,
    color: '#22D3EE',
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
        {techGroups.map(({ title, icon: Icon, color, items }) => (
          <div
            key={title}
            className='bg-gray-800/60 border border-gray-700 rounded-lg p-5 transition hover:border-gray-600'
          >
            <div className='flex items-center gap-3 mb-4'>
              <span
                aria-hidden
                className='flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl border'
                style={{
                  // Hex alpha suffixes: 47 ≈ 28%, 14 ≈ 8%, 59 ≈ 35%, 33 ≈ 20%
                  background: `linear-gradient(135deg, ${color}47, ${color}14)`,
                  borderColor: `${color}59`,
                  boxShadow: `0 0 18px -2px ${color}33`,
                }}
              >
                <Icon size={20} color={color} />
              </span>
              <div>
                <h3 className='text-base font-bold text-white leading-tight'>{title}</h3>
                <p className='text-xs text-gray-400'>
                  {items.length} {items.length === 1 ? 'technology' : 'technologies'}
                </p>
              </div>
            </div>
            <ul className='flex flex-wrap gap-2 text-sm'>
              {items.map((tech) => (
                <TechBadge key={tech} name={tech} size='md' />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutPage