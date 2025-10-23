import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function UpdatePost() {
  const { id } = useParams();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [category, setCategory] = useState(null);
  const [categories, setCategories] = useState([]);

  // تحميل بيانات الأقسام
  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/categories')
      .then((res) => {
        setCategories(res.data.categories);
      })
      .catch((error) => {
        console.log(error.response?.data || "حدث خطأ أثناء تحميل الأقسام");
      });
  }, []);

  // تحميل بيانات المنشور الحالي
  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/posts/${id}`)
      .then((res) => {
        const post = res.data.post;
        setTitle(post.title);
        setDescription(post.description);
        setStatus(post.status);
        setPriority(post.priority);
        setDueDate(post.due_date);
        setCategory(post.category_id);
      })
      .catch((error) => {
        console.log("فشل في تحميل المنشور", error.response?.data || error);
      });
  }, [id]);

  // تحديث المنشور
  const updatePost = async (e) => {
    e.preventDefault();

    const data = {
      title,
      description,
      status,
      priority,
      due_date: dueDate,
      category_id: category,
      user_email: localStorage.getItem('user_email'),
    };

    try {
      const response = await axios.patch(`http://127.0.0.1:8000/api/posts/${id}`, data);
      console.log("تم التحديث بنجاح:", response.data);
      // يمكن إضافة إعادة التوجيه بعد التحديث هنا
    } catch (error) {
      console.log("فشل في التحديث:", error.response?.data || error);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body">
              <h3 className="card-title mb-4">تعديل المنشور</h3>
              <form onSubmit={updatePost}>
                <div className="mb-3">
                  <label>عنوان المنشور</label>
                  <input
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label>الوصف</label>
                  <textarea
                    className="form-control"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label>الحالة</label>
                  <select
                    className="form-control"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="قيد التنفيذ">قيد التنفيذ</option>
                    <option value="مكتمل">مكتمل</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label>الأولوية</label>
                  <select
                    className="form-control"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                  >
                    <option value="منخفضة">منخفضة</option>
                    <option value="متوسطة">متوسطة</option>
                    <option value="عالية">عالية</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label>تاريخ الاستحقاق</label>
                  <input
                    type="date"
                    className="form-control"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label>القسم</label>
                  <select
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value || null)}
                  >
                    <option value="">--حدد القسم--</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn btn-primary">تحديث</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
