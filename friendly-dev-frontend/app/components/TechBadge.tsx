import { getTechIcon } from '~/lib/techIcons';

type TechBadgeProps = {
  name: string;
  size?: 'sm' | 'md';
};

const SIZE_CLASSES = {
  sm: 'text-xs text-gray-300 bg-gray-700/50 border border-gray-600 px-2 py-0.5 rounded',
  md: 'text-sm bg-gray-700/70 text-gray-200 border border-gray-600/50 px-3 py-1 rounded-md transition hover:border-blue-500/60 hover:text-white',
};

const TechBadge = ({ name, size = 'sm' }: TechBadgeProps) => {
  const tech = getTechIcon(name);
  const Icon = tech?.icon;

  return (
    <li className={`inline-flex items-center gap-1.5 ${SIZE_CLASSES[size]}`}>
      {Icon && <Icon size={14} color={tech.color} className='shrink-0' aria-hidden />}
      {name}
    </li>
  );
};

export default TechBadge;
