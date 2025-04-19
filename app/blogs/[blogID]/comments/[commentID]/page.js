const BlogPageID = async({params}) => {
    const paramsOBJ = await params; // Destructure blogID from params
    const {blogID, commentID} = paramsOBJ; // Destructure blogID from params
    return (
      <div>
        <h1>Comments on BLOG ID :{blogID}</h1>
        <p>This is the Comments:.{commentID}</p>
      </div>
    );
  }
  export default BlogPageID;