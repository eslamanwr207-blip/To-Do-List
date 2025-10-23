import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './PostDetails.css';

const PostDetails = () => {
  const [detailsPost, setDetailsPost] = useState({});
  const [categoryName, setCategoryName] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    getDetailsPost();
  }, [id]);

  useEffect(() => {
    if (detailsPost.category_id) {
      getCategoryName(detailsPost.category_id);
    }
  }, [detailsPost.category_id]);

  const getDetailsPost = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/posts/${id}`);
      setDetailsPost(response.data.post);
    } catch (error) {
      console.log(error.response?.data || "حدث خطأ أثناء الإرسال");
    }
  };

  const getCategoryName = async (categoryId) => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/categories/${categoryId}`);
      setCategoryName(response.data.category.title);
    } catch (error) {
      console.log(error.response?.data || "حدث خطأ أثناء الإرسال");
    }
  };

  const deletePost = async ()=>{
    await axios.delete('http://127.0.0.1:8000/api/posts/' + id)
    .then((response)=>{
      console.log(response.data.message);
      navigate('/all_posts')

      
    })
    .catch((error)=>{
      console.log(error);
      
    })
  }

  const handleEdit = () => {
    navigate(`/edit/${id}`);
  };

  return (
    <div className="details-container">
      <h1 className="details-title">تفاصيل المهمة</h1>
      <div className="details-card">
        <div className="detail-item">
          <div className="label">العنوان:</div>
          <div className="content">{detailsPost.title}</div>
        </div>

        <div className="detail-item">
          <div className="label">الحالة:</div>
          <div className="content">{detailsPost.status}</div>
        </div>

        <div className="detail-item">
          <div className="label">الأولوية:</div>
          <div className="content">{detailsPost.priority}</div>
        </div>

        <div className="detail-item">
          <div className="label">تاريخ الاستحقاق:</div>
          <div className="content">{detailsPost.due_date}</div>
        </div>



        <div className="description-item">
          <div className="label">الوصف:</div>

          <div className="content">{detailsPost.description}</div>
        </div>

        <div className="buttons">
          <button className="edit-button btn" onClick={handleEdit}>تعديل</button>
          <button className="delete-button btn" onClick={deletePost}>حذف</button>
        </div>
      </div>
    </div>
  );
};

export default PostDetails;
