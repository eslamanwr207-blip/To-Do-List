import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AllPosts() {
  const [posts, setPosts] = useState([]);
  const userEmail = localStorage.getItem("user_email");
  const navigate = useNavigate();

  useEffect(() => {
    getPosts();
  }, []);

  const getPosts = async () => {
    await axios.get('http://127.0.0.1:8000/api/all_posts/' + userEmail)
      .then((data) => {
        setPosts(data.data.posts);
      }).catch((error) => {
        console.log(error);
      });
  };

  const handleAddPost = () => {
    navigate('/add_post');
  };

  return (
    <div className="container">
      <div className="header-with-button">
        <h1 className="page-title">المهمات</h1>
        <button className="add-post-button" onClick={handleAddPost}>
          إضافة مهمة +
        </button>
      </div>

      <div className="posts-grid">
        {posts.length > 0 ? (
          posts.map((post) => (
            <div key={post.id} className="post-card">
              <Link style={{ textDecoration: 'none' }} to={'/post_details/' + post.id} className="post-title">
                {post.title}
              </Link>
            </div>
          ))
        ) : (
          <p>لا توجد منشورات في هذا التصنيف</p>
        )}
      </div>
    </div>
  );
}
