
import type {Route} from "./+types/details";
import type { Project, StrapiProject } from "~/types";
import { FaArrowLeft, FaCheck, FaGithub } from "react-icons/fa";
import { Link } from "react-router";
import { getApiUrl, getImageUrl, getOgImageUrl, parseHighlights, parseTechStack } from "~/lib/api";
import InProgressBadge from "~/components/InProgressBadge";
import TechBadges from "~/components/TechBadges";
import ImageLightbox from "~/components/ImageLightbox";
import { buildMeta, truncateDescription } from "~/lib/seo";

export function meta({ data, location }: Route.MetaArgs) {
    if (!data) {
        return buildMeta({
            title: "Project Not Found – Athanasios Bogiannidis",
            description: "This project could not be found.",
            path: location.pathname,
            noIndex: true,
        });
    }
    return buildMeta({
        title: `${data.title} – Athanasios Bogiannidis`,
        description: truncateDescription(data.description),
        path: `/projects/${data.documentId}`,
        image: data.ogImage,
    });
}

export async function loader({
    request, 
    params,
}:Route.LoaderArgs):Promise<Project & { ogImage: string; fullImage: string }> {
    const apiUrl = getApiUrl();
    const documentId = params.documentId;

    // Fetch by documentId using filter
    const res = await fetch(`${apiUrl}/projects?filters[documentId][$eq]=${documentId}&populate=image`);

    if(!res.ok) throw new Response('Project not found', {status:404});

    const json: { data: StrapiProject[]; meta?: any } = await res.json();
    
    if (!json.data || json.data.length === 0) {
        throw new Response('Project not found', {status:404});
    }
    
    const p = json.data[0];

    const rawImageUrl =
        p.image?.formats?.medium?.url ??
        p.image?.formats?.small?.url ??
        p.image?.url ??
        "";

    const image = getImageUrl(rawImageUrl);

    const project: Project = {
        id: String(p.id),
        documentId: p.documentId,
        title: p.title,
        description: p.description,
        image,
        url: p.url,
        date: p.date,
        category: p.category,
        featured: p.featured,
        inProgress: p.inProgress ?? false,
        githubUrl: p.githubUrl ?? undefined,
        techStack: parseTechStack(p.techStack),
        highlights: parseHighlights(p.highlights),
    };

    return {
        ...project,
        ogImage: getOgImageUrl(p.image),
        fullImage: getImageUrl(p.image?.url ?? rawImageUrl),
    };
};

export function HydrateFallback() {
    return <img src="/spinner.gif" alt="Loadding..."/>;
}

const formatDate = (isoDate?: string) => {
  if (!isoDate) return "";

  const [year, month, day] = isoDate.split("T")[0].split("-");
  return `${day}/${month}/${year}`;
};

const ProjectDetailsPage = ({loaderData}:Route.ComponentProps) => {
  const project = loaderData;
  return (
    <>
        <Link 
            to='/projects' 
            className="flex items-center text-blue-400 hover:text-blue-500 mb-6 transition"
        >
            <FaArrowLeft className="mr-2"/> Back To Projects
        </Link>

        <div className="grid gap-8 md:grid-cols-2 items-start">
            <div>
                <ImageLightbox
                    src={project.image}
                    fullSrc={project.fullImage}
                    alt={project.title}
                />
            </div>
                
            <div>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                        <h1 className="text-3xl font-bold text-blue-400">{project.title}</h1>
                        {project.inProgress && <InProgressBadge />}
                    </div>
                    <p className="text-gray-300 text-sm mb-3">
                        {/* {new Date(project.date).toLocaleDateString('en-GB')} - {project.category} */}
                        {formatDate(project.date)} - {project.category}
                    </p>
                    <TechBadges items={project.techStack} className="mb-5" />
                    <p className="text-gray-200 mb-5">
                        {project.description}
                    </p>
                    {project.highlights.length > 0 && (
                        <ul className="space-y-2 mb-6">
                            {project.highlights.slice(0, 3).map((item) => (
                                <li key={item} className="flex items-start gap-2.5 text-gray-300">
                                    <FaCheck className="mt-1.5 shrink-0 text-xs text-blue-400" aria-hidden />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                    <div className="flex flex-wrap gap-3">
                    {project.inProgress && !project.url ? (
                        <span className="inline-block text-gray-400 bg-gray-800 border border-gray-700 px-6 py-2 rounded cursor-default">
                            🚧 Live demo coming soon
                        </span>
                    ) : (
                        <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block text-white bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition"
                        >
                            {project.inProgress ? 'View Early Preview →' : 'View Live Site →'}
                        </a>
                    )}
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-gray-200 border border-gray-600 hover:border-blue-400 hover:text-blue-400 px-6 py-2 rounded transition"
                        >
                            <FaGithub aria-hidden /> View Code
                        </a>
                    )}
                    </div>
            </div>
        </div>
    </>
  )
}

export default ProjectDetailsPage