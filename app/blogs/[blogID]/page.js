export const generateMetadata = async ({ params }) => {
  const { blogID } = await params;
  return {
    title: `Blog Post ${blogID} | Blogs`,
    description: `This is the content of blog post ${blogID}.`,
  };
};

export const dynamicParams = false; // Disable dynamic params for this page
export const revalidate = 60 * 60 * 24 * 30; //for 1 month

export async function generateStaticParams() {
  // const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  // const data = await response.json();
  // console.log(data);
  // return data.map((post) => ({
  //   blogID: post.id.toString(), // Convert ID to string for dynamic route
  // }));

  return [
    { blogID: '1' },
    { blogID: '2' },
    { blogID: '3' },
    { blogID: '4' },
    { blogID: '5' },
  ];
}

const BlogPageID = async ({ params }) => {
  const { blogID } = await params; // Destructure blogID from params
  console.log('blogID', blogID); // Log the blogID to the console
  return (
    <div>
      <h1>Blog Page :{blogID}</h1>
      <p>This is the blog page.</p>
    </div>
  );
};
export default BlogPageID;
