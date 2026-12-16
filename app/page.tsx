import Layout from '@/components/layout/layout';
import client from '@/tina/__generated__/client';
import LandingClient from '@/components/home/landing-client';

export const revalidate = 300;

export default async function Home() {
  const homeData = await client.queries.home({
    relativePath: 'index.json',
  });

  let posts = await client.queries.postConnection({
    sort: 'date',
    last: 1,
  });
  const allPosts = posts;

  if (allPosts.data.postConnection.edges) {
    while (posts.data?.postConnection.pageInfo.hasPreviousPage) {
      posts = await client.queries.postConnection({
        sort: 'date',
        before: posts.data.postConnection.pageInfo.endCursor,
      });

      if (!posts.data.postConnection.edges) {
        break;
      }

      allPosts.data.postConnection.edges.push(...posts.data.postConnection.edges.reverse());
    }
  }

  return (
    <Layout rawPageData={homeData}>
      <LandingClient home={homeData} posts={allPosts.data} />
    </Layout>
  );
}
