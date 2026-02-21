import './App.css';
import { PostsContext } from './contexts/PostsContext';
import { useContext } from 'react';

function PostsList() {

  let Posts = useContext(PostsContext);
  let PostList = Posts.map(post => {
    return (
      <div key={post.id} className="Post">
        <h3>{post.title}</h3>
        <p>{post.content}</p>
      </div>
    )
  });
  
  return (
    <>
      {PostList}
    </>
  );
}

export default PostsList;
