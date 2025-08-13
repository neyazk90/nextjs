import Link from "next/link";
import { Views } from "../components/Views";
import { Likes } from "../components/Like";
import { Comments } from "../components/Comments";
export const metadata = { 
  // metadata:Metadata using Typescript
  title: "Blogs Page",
}

export const dynamic = 'force-dynamic'; // Force this page to be dynamic
const BlogPage = () => {
  return (
    <div>
      <h1>Blog Page</h1>
      <div>
        <Views/>
        <Likes/>
        <Comments/>
      </div>
      <p>This is the blog page.</p>
    
      <ul>
        {
          Array.from({ length: 5 }).map((_, index) => (
            <li key={index}>
              <Link href={`/blogs/${index + 1}`}>Blog Post {index + 1}</Link>
              <p>This is the content of blog post {index + 1}.</p>
            </li>
          ))
        }
      </ul>
    </div>
  );
}

export default BlogPage;