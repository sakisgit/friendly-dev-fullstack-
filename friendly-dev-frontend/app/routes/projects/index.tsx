
import { useState } from 'react';
import type { Route } from './+types/index';
import { buildMeta } from "~/lib/seo";
import type { Project, StrapiProject, StrapiResponse } from '~/types';
import ProjectCard from '~/components/ProjectCard';
import Pagination from '~/components/Pagination';
import { AnimatePresence, motion } from 'framer-motion';
import { getApiUrl, getImageUrl, parseHighlights, parseTechStack } from '~/lib/api';

export function meta({}: Route.MetaArgs) {
  return buildMeta({
    title: "Projects – Athanasios Bogiannidis",
    description: "Web projects I've designed and built, from idea to deployment.",
    path: "/projects",
  });
}

export async function loader({ request }: Route.LoaderArgs): Promise<{ projects: Project[] }>{
  const apiUrl = getApiUrl();
  try {
    const res = await fetch(`${apiUrl}/projects?sort[0]=date:desc&populate=*`);
    if (!res.ok) {
      return { projects: [] };
    }
    const json: StrapiResponse<StrapiProject> = await res.json();

    const projects = json.data.map((item) => ({
      id: String(item.id),
      documentId: item.documentId,
      title: item.title,
      description: item.description,
      image: getImageUrl(item.image?.url),
      url: item.url,
      date: item.date,
      category: item.category,
      featured: item.featured,
      inProgress: item.inProgress ?? false,
      githubUrl: item.githubUrl ?? undefined,
      techStack: parseTechStack(item.techStack),
      highlights: parseHighlights(item.highlights),
    })).filter((project) => !project.inProgress);

    return { projects };
  } catch {
    return { projects: [] };
  }
}

const ProjectsPage = ({ loaderData }: Route.ComponentProps ) => {
  
  const [selectedCategory, setSelectedCategory]= useState('All');
  const [currentPage, setCurrentPage]= useState(1);
  const projectsPerPage = 9;

  const {projects }= loaderData as { projects: Project[] };

  // Get unique categories
  const categories= ['All', ...new Set(projects.map((project) => project.category))];

  // Filter projects based on the category 
  const filteredProjects = selectedCategory ==='All' 
    ? projects 
    : projects.filter((project) => project.category === selectedCategory);

  // Calculate total Pages 
  const totalPages = Math.ceil(filteredProjects.length/ projectsPerPage);

  // Get current pages projects
  const indexOfLast = currentPage * projectsPerPage;
  const indexOfFirst = indexOfLast - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirst, indexOfLast);



  return (
    <>
        <h2 className='text-3xl text-white font-bold mb-8'>
            🚀 Projects
        </h2>

        <div className='flex flex-wrap gap-2 mb-8'>
            {categories.map((category) => (
              <button 
                key={category} 
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1 rounded text-sm cursor-pointer ${selectedCategory === category 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 text-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
        </div>
        <AnimatePresence mode='wait'>
          <motion.div layout className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
              {currentProjects.map((project) => (
                <motion.div key={project.id} layout className="h-full">
                <ProjectCard project={project} />
                </motion.div>
              ))}
          </motion.div>
        </AnimatePresence>

        <Pagination 
          totalPages={totalPages}  
          currentPage={currentPage} 
          onPageChange={setCurrentPage}
        />
    </>
  );
};

export default ProjectsPage