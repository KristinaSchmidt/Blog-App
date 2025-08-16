import { Routes, Route } from "react-router-dom";
import './App.css'
import Home from "./pages/home/index";
import BlogList from "./pages/blogList/index";
import Blog from "./pages/blog/index";
import Navbar from "./navbar/index";

function NotFound() {
  return <h1>404 – Page NotFound</h1>;
}
function App() {


  return (
    <>
     <Navbar />
      <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:id" element={<Blog />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App;
