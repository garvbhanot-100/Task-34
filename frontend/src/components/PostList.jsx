function PostList({ posts }) {
  return (
    <div>
      <h2>All Posts</h2>
      {posts.length === 0 && <p>No posts yet</p>}

      {posts.map((post) => (
        <div className="post" key={post._id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <small>
            By {post.user?.name} ({post.user?.email})
          </small>
        </div>
      ))}
    </div>
  );
}

export default PostList;
