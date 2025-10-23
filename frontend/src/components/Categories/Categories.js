import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Categories.css";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [category_id, setCategory_id] = useState(1)
  const userEmail = localStorage.getItem("user_email");
  const navigate = useNavigate();

  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = async () => {
    await axios.get('http://127.0.0.1:8000/api/categories-by-user/' + userEmail)
      .then((data) => {
        setCategories(data.data.categories);
      }).catch((error) => {
        console.log(error.response?.data || "حدث خطأ أثناء الإرسال");
      });
  };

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

  const handleAddCategory = () => {
    navigate('/add_category'); 
  };

  return (
    <div className="container">
      <div className="header-with-button">
        <h1 className="page-title">أقسام المهام</h1>
        <button className="add-category-button" onClick={handleAddCategory}>
          إضافة قسم +
        </button>
      </div>

      <div className="categories">
        {categories.length > 0 ? (
          categories.map((category) => (
            <div key={category.id} className="category-card">
              <Link to={"/posts/" + category.id} className="category-title">{category.title}</Link>
              <button onClick={()=> deteteCategory(category.id)} className="btn" >حذف</button>
            </div>
          ))
        ) : (
          <p>لا توجد أقسام مرتبطة بهذا البريد الإلكتروني.</p>
        )}
      </div>
    </div>
  );
}
