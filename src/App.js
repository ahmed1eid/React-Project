import { Routes, Route } from "react-router";
import './App.css';
import Home from './Home';
import Header from './Header';
import PostsList from './PostsList';
import { PostsContext } from './contexts/PostsContext';
import PostDitails from './PostDitails';
import AccordionUsage from './AccordionUsage';
let Posts = [
  {
    id:0,
    title: "Post title",
    content: "Post content"
  },
  {
    id:1,
    title: "Another Post title",
    content: "Another Post content"
  },
  {
    id:2,
    title: "Yet Another Post title",
    content: "Yet Another Post content"
  }
];


function App() {
  return (
    <PostsContext.Provider value={Posts}>
      <div className="App">
        <Header />
        <header className="App-content">
          <Routes>
            <Route path="/" element={ <Home/> }/>
            <Route path="/Posts" element={ <PostsList/> }/>
            <Route path="/Posts/:Postid" element={ <PostDitails/> }/>
            <Route path="/MuiChallenge" element={ <AccordionUsage/> }/>
          </Routes>
        </header>
      </div>
    </PostsContext.Provider>
  );
}

export default App;
