const BlogPageID = async({params}) => {
    const { blogID } = await params; // Destructure blogID from params
    return (
      <div>
        <h1>Comments on BLOG ID :{blogID}</h1>
        <p>This is the Comments page.</p>
      </div>
    );
  }
  export default BlogPageID;