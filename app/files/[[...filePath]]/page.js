const BlogPageID = async({params}) => {
    const { filePath } = await params; // Destructure blogID from params
    return (
      <div>
        <h1>File: /{filePath?.join('/')}</h1>
        <p>Optional Dynamic Route or Catch All Route.</p>
      </div>
    );
  }
  export default BlogPageID;