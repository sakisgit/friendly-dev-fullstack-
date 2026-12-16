
import { useState } from "react";
import type { Route } from "./+types/index";
import { buildMeta } from "~/lib/seo";
import type { PostMeta, StrapiResponse, StrapiPost } from "~/types";
import PostCard from "~/components/PostCard";
import Pagination from "~/components/Pagination";
import PostFilter from "~/components/PostFilter";
import { getApiUrl, getImageUrl } from "~/lib/api";

export function meta({}: Route.MetaArgs) {
  return buildMeta({
    title: "Blog – Athanasios Bogiannidis",
    description: "Articles and notes on web development, React and full-stack topics.",
    path: "/blog",
  });
}


export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ posts: PostMeta[] }> {
  const apiUrl = getApiUrl();
  try {
    const res = await fetch(`${apiUrl}/posts?populate=image&sort=date:desc`);
    if (!res.ok) {
      return { posts: [] };
    }

    const json: StrapiResponse<StrapiPost> = await res.json();
    const posts = json.data.map((item) => ({
      id: item.id,
      title: item.title,
      excerpt: item.excerpt,
      slug: item.slug,
      date: item.date,
      body: item.body,
      image: getImageUrl(item.image?.url),
    }));
    return { posts };
  } catch {
    return { posts: [] };
  }
};

const BlogPage = ({loaderData}:Route.ComponentProps) => {
  const [searchQuery, setSearchQuery] = useState('');


  const [currentPage, setCurrentPage]=useState(1);
  const postsPerPage = 10;

  const {posts} = loaderData;
  
  const filteredPosts = posts.filter((post)=> {
    const query = searchQuery.toLocaleLowerCase();
    return (
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query)
    );
  });

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const indexOfLast= currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts= filteredPosts.slice(indexOfFirst, indexOfLast);
  
  return (
    <div className="mx-w-3xl mx-auto  mt-10 px-6 py-6 bg-gray-900">
        <h2 className='text-3xl text-white font-bold mb-8'>
           📝 Blog
        </h2>

        <PostFilter 
          searchQuery={searchQuery}
          onSearchChange={(query) => {
             setSearchQuery(query);
             setCurrentPage(1);
          }}
        />

        <div className="space-y-8">
          { currentPosts.length===0 ? (
            <p className="text-gray-400 text-center">
              No posts found
            </p>
          ) : currentPosts.map((post) => (
            <PostCard 
              key={post.slug} 
              post={post}
            />
          ))  }

        </div>
        {
          totalPages>1 && (
             <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page)=> setCurrentPage(page)}
             />
          )
        }
    </div>
  )
}

export default BlogPage;