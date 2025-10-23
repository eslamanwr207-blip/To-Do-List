import axios from "axios";
import { useEffect, useState } from "react"
import "./Posts.css";
import { Link, useParams } from "react-router-dom";

export default function Posts(){

    const [posts, setPosts] = useState([]);
    const {id} = useParams();

    useEffect(()=>{
        getPosts();
    },[])

    const getPosts = async ()=>{
        await axios.get('http://127.0.0.1:8000/api/categories/'+ id)
        .then((data)=>{
            setPosts(data.data.posts);
            console.log(1);
            
            console.log(data);
            console.log(1);
            
            
        }).catch((error)=>{
            console.log(error);
            
        })
    }
    return(
        <div>

          <div className="page-container">
            <h1 className="page-title">المنشورات</h1>
            <div className="posts-grid">
              {posts.length > 0 ? (
                posts.map((post) => (
                <div key={post.id} className="post-card">
                  <Link style={{textDecoration:'none'}} to={'/post_details/'+ post.id} className="post-title">{post.title}</Link>
                </div>
                ))
                ) : (
                <p>لا توجد منشورات في هذا التصنيف</p>
            )}
                  </div>
              </div>

            
          </div>

        
    )
}