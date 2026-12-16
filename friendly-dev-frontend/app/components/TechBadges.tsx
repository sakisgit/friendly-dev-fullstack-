import TechBadge from '~/components/TechBadge';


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
        <TechBadge key={tech} name={tech} size='sm' />
      ))}
    </ul>
  );
};

export default TechBadges;
