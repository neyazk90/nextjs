const BlogPageID = async({params}) => {
    const { blogID } = await params; // Destructure blogID from params
    return (
      <div>
        <h1>Blog Page :{blogID}</h1>
        <p>This is the blog page.</p>
      </div>
    );
  }
  export default BlogPageID;