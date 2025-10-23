import React, { useEffect, useState } from 'react';
import './HomePage.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function HomePage() {

const [categories, setCategories] = useState([]);
const userEmail = localStorage.getItem("user_email");


    useEffect(()=>{
        getCategories()
    },[])

      const deteteCategory = async (id)=>{
    await axios.delete('http://127.0.0.1:8000/api/categories/' + id)
    .then((response)=>{
      console.log(response.data.message);
      window.location.reload();
      
    })
    .catch((error)=>{
      console.log(error);
      
    })
  }
    

    const getCategories  = async ()=>{
        await axios.get('http://127.0.0.1:8000/api/categories-by-user/' + userEmail)
        .then((data)=>{
            setCategories(data.data.categories)
            console.log(data.data.categories);
            
        }).catch((error)=>{
            console.log(error.response?.data || "حدث خطأ أثناء الإرسال");
        })
    }

  return (
    <div className="home-container">


      <main className="home-content">
        <section className="intro">
          <h2>مرحبًا بك في نظام إدارة المهام</h2>
          <p>
            يمكنك من خلال هذا الموقع تدون مهامك، إدارة التفاصيل، وتنظيم العمل بسهولة واحترافية.
          </p>
          <Link to="/all_posts" className="btn-primary">عرض المهام</Link>
        </section>

        <section className="categories-section">
          <h3>اقسام المهام</h3>
          <div className="categories-list">
          {categories.map((cat) => (
            <div className="category-card" key={cat.id}>
              <Link className='category-title' to={"posts/"+cat.id}>{cat.title}</Link>
              <button onClick={()=> deteteCategory(cat.id)} className="btn" >حذف</button>
            </div>
          ))}
          </div>
        </section>
      </main>


    </div>
  );
}
