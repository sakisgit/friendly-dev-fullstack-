import type { Project } from "~/types";
import { Link } from "react-router";
import { formatDate } from "~/lib/formatDate";
import TechBadges from "~/components/TechBadges";

const ProjectCard = ({ project }: {project: Project} ) => {
  return (
    <Link
        className="group block h-full"
        to={`/projects/${project.documentId}`}
    >
        <div
            className='flex flex-col h-full bg-gray-800 border border-gray-700 rounded-lg overflow-hidden shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:border-blue-500 group-hover:shadow-lg'
        >
            <div className="aspect-[16/10] overflow-hidden">
                <img
                    src={project.image}
                    alt={project.title}
                    className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
                />
            </div>
            <div className="flex flex-col flex-1 p-5">
                <h3 className="text-lg sm:text-xl font-semibold text-white line-clamp-2 mb-2 transition-colors group-hover:text-blue-400">
                    {project.title}
                </h3>
                <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                  {project.description}
                </p>
                <TechBadges items={project.techStack} limit={3} className="mb-4" />
                <div className="mt-auto pt-4 border-t border-gray-700 flex justify-between items-center gap-3">
                    <span className="text-xs font-medium text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-full px-2.5 py-0.5">
                        {project.category}
                    </span>
                    <span className="text-xs text-gray-500">{formatDate(project.date)}</span>
                </div>
            </div>
        </div>
    </Link>
  )
}

export default ProjectCard
