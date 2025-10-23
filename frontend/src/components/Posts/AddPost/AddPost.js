import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddPost() {
    const navigate = useNavigate();
    const userEmail = localStorage.getItem("user_email") || "";

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState("قيد التنفيذ");
    const [priority, setPriority] = useState("متوسطة");
    const [dueDate, setDueDate] = useState("");
    const [categoryId, setCategoryId] = useState("");  // نرسل id الآن

    const [categories, setCategories] = useState([]);

    useEffect(() => {
        getCategories();
    }, []);

    const getCategories = async () => {
        try {
            const res = await axios.get('http://127.0.0.1:8000/api/categories');
            setCategories(res.data.categories);
        } catch (error) {
            console.log(error.response?.data || "حدث خطأ أثناء جلب الأقسام");
        }
    };

    const createPost = async (e) => {
        e.preventDefault();

        if (!userEmail) {
            alert("يرجى تسجيل الدخول أولاً");
            return;
        }

        try {
            await axios.post('http://127.0.0.1:8000/api/posts', {
                title,
                description,
                status,
                priority,
                due_date: dueDate,
                category_id: categoryId || null,
                user_email: userEmail
            });

            alert("تمت إضافة المنشور بنجاح!");
            navigate('/all_posts');
        } catch (error) {
            console.log(error.response?.data || "حدث خطأ أثناء الإرسال");
        }
    };

    return (
        <div className="container mt-4">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card">
                        <div className="card-body">
                            <h3 className="card-title mb-4">إضافة مهمة جديد</h3>
                            <form onSubmit={createPost}>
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
                                    <label>الحالة</label>
                                    <select
                                        className="form-control"
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value)}
                                        required
                                    >
                                        <option value="">-- اختر الحالة --</option>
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
                                        required
                                    >
                                        <option value="">-- اختر الأولوية --</option>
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
                                        value={categoryId}
                                        onChange={(e) => setCategoryId(e.target.value)}
                                        aria-label="Default select example"
                                    >
                                        <option value="">-- حدد القسم --</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
                                                {category.title}
                                            </option>
                                        ))}
                                    </select>

                                                                    <div className="mb-3">
                                    <label>الوصف</label>
                                    <textarea
                                        className="form-control"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        required
                                    ></textarea>
                                </div>

                                </div>
                                <button type="submit" className="btn btn-primary">إضافة</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
