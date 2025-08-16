import { Link } from "react-router-dom";
import styles from "./styles.module.css";

function BlogList() {
    const blogs= [
        { id: 1, title: "HTML"},
        { id: 2, title: "CSS"},
        { id: 3, title: "JavaScript"},
        { id: 4, title: "React"},
        { id: 5, title: "Redux"},
    ];

      return (
    <div className={styles.container}>
      <h2>Blog List</h2>
      <ul className={styles.grid}>
        {blogs.map(blog => (
          <li key={blog.id} className={styles.card}>
            <Link to={`/blog/${blog.id}`} className={styles.link}>
              {blog.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BlogList;