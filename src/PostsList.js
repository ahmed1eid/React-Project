import './App.css';

let PostList = Posts.map(post => {
  return (
    <div key={post.id} className="Post">
      <h3>{post.title}</h3>
      <p>{post.content}</p>
    </div>
  )
});

function PostsList() {
  return (
    <>
      {PostList}
    </>
  );
}

export default PostsList;
