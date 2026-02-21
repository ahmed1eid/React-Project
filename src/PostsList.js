import './App.css';
import { PostsContext } from './contexts/PostsContext';
import { useContext } from 'react';
import { Link } from 'react-router';

function PostsList() {
  let Posts = useContext(PostsContext);
  let PostList = Posts.map(post => {
    return (
      <Link key={post.id} to={`/Posts/${post.id}`}>
        <div className="Post">
          <h3>{post.title}</h3>
          <p>{post.content}</p>
        </div>
    </Link>
    );
  });

  return (
    <>
      {PostList}
    </>
  );
}

export default PostsList;
