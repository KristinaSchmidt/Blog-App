import { useParams, useNavigate } from "react-router-dom";
import styles from "./styles.module.css";

function Blog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const blogs = [
    { id: 1, title: "HTML", content: "HTML defines the structure of a webpage using elements and tags." },
    { id: 2, title: "CSS", content: "CSS is used to style and visually design webpages with colors, layouts, and fonts." },
    { id: 3, title: "JavaScript", content: "JavaScript adds interactivity and dynamic behavior to websites." },
    { id: 4, title: "React", content: "React is a JavaScript library for building reusable, component-based user interfaces." },
    { id: 5, title: "Redux", content: "Redux is a state management library often used with React to handle global state." },
  ];

  const numericId = Number(id);
  const blog = blogs.find((b) => b.id === numericId);

  if (!blog) {
    return (
      <div className="container">
        <h2 className={styles.notFound}>Blog not found</h2>
        <button className={styles.btn} onClick={() => navigate("/blog")}>
          Back to list
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <div className={styles.header}>
        <h1 className={styles.title}>{blog.title}</h1>
      </div>

      <div className={styles.box}>
        <div className={styles.content}>{blog.content}</div>
        <div className={styles.actions}>
          
          <button className={styles.btn} onClick={() => navigate("/blog")}>
            Back to List
          </button>
        </div>
      </div>
    </div>
  );
}

export default Blog;