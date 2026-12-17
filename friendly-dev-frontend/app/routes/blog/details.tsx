
import type { Route } from './+types/details';
import type { StrapiResponse, StrapiPost, PostMeta } from '~/types';
import { Link } from 'react-router';
import { getApiUrl, getImageUrl, getOgImageUrl } from '~/lib/api';
import { formatDate } from '~/lib/formatDate';
import { buildMeta, truncateDescription } from '~/lib/seo';

export function meta({ data, location }: Route.MetaArgs) {
  if (!data) {
    return buildMeta({
      title: 'Post Not Found – Athanasios Bogiannidis',
      description: 'This post could not be found.',
      path: location.pathname,
      noIndex: true,
    });
  }
  const { post, ogImage } = data;
  return buildMeta({
    title: `${post.title} – Athanasios Bogiannidis`,
    description: truncateDescription(post.excerpt),
    path: `/blog/${post.slug}`,
    image: ogImage,
    type: 'article',
  });
}

export async function loader({ params }: Route.LoaderArgs) {
  const { slug } = params;
  const apiUrl = getApiUrl();

  const res = await fetch(
    `${apiUrl}/posts?filters[slug][$eq]=${slug}&populate=image`
  );

  if (!res.ok) {
    throw new Error('Failed to fetch post');
  }

  const json: StrapiResponse<StrapiPost> = await res.json();

  if (!json.data.length) {
    throw new Response('Not Found', { status: 404 });
  }

  const item = json.data[0];

  const post: PostMeta = {
    id: item.id,
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt,
    date: item.date,
    image: getImageUrl(item.image?.url),
  };

  return { post, body: item.body, ogImage: getOgImageUrl(item.image) };
}

const BlogPostDetailsPage = ({ loaderData }: Route.ComponentProps) => {
  const { post, body } = loaderData;

  return (
    <div className='max-w-3xl mx-auto px-6 py-12 bg-gray-900'>
      <h1 className='text-3xl font-bold text-blue-400 mb-2'>{post.title}</h1>
      <p className='text-sm text-gray-400 mb-6'>
        {formatDate(post.date)}
      </p>
      <img
        src={post.image}
        alt={post.title}
        className='w-full aspect-[3/2] object-cover rounded-lg mb-4'
      />

      <div className='prose prose-invert max-w-none mb-12' dangerouslySetInnerHTML={{ __html: body }} />

      <div className='text-center'>
        <Link
          to='/blog'
          className='inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition'
        >
          ← Go Back to Posts
        </Link>
      </div>
    </div>
  );
};

export default BlogPostDetailsPage;