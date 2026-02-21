import './App.css';
import { useParams } from 'react-router';
import { PostsContext } from './contexts/PostsContext';
import { useContext } from 'react';



function PostDitails({PostID, title = "404 not found", content = "sorry, the post you are looking for does not exist"}) {
    let { Postid } = useParams();
    let Posts = useContext(PostsContext);
    let post = Posts.find(post => post.id === parseInt(Postid) );
    title = post ? post.title : title;
    content = post ? post.content : content;
  return (
    <div className="PostDetails">
        <h1>{title}</h1>
        <p>{content}</p>
    </div>
  );
}

export default PostDitails;
