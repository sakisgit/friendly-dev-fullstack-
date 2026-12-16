
type TechBadgesProps = {
  items: string[];
  limit?: number;
  className?: string;
};

const TechBadges = ({ items, limit, className = '' }: TechBadgesProps) => {
  const visible = limit ? items.slice(0, limit) : items;
  if (visible.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {visible.map((tech) => (
        <li
          key={tech}
          className='text-xs text-gray-300 bg-gray-700/50 border border-gray-600 px-2 py-0.5 rounded'
        >
          {tech}
        </li>
      ))}
    </ul>
  );
};

export default TechBadges;
