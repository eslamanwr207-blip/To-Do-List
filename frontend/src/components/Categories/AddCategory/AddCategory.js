import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddCategory() {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const userEmail = localStorage.getItem("user_email");

    const createCategory = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                'http://127.0.0.1:8000/api/categories',
                {
                    title: title,
                    user_email: userEmail // هنا أضفنا user_id
                }
            );
            console.log(userEmail);
            
            alert("تم إضافة القسم بنجاح!");

            navigate('/categories');
        } catch (error) {
            if (error.response?.status === 422) {
                console.log(error.response.data.errors);
            } else {
                console.log(error.response?.data?.message || "حدث خطأ غير متوقع");
            }
        }
    };

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-12 col-sm-12 col-md-8">
                    <div className="card mt-4">
                        <div className="card-body">
                            <h3 className="card-title mb-4">إضافة قسم جديد</h3>
                            <form onSubmit={createCategory}>
                                <div className="form-group mb-3">
                                    <label htmlFor="title">عنوان القسم</label>
                                    <input
                                        type="text"
                                        name="title"
                                        id="title"
                                        className="form-control"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="form-group mb-3">
                                    <button type="submit" className="btn btn-success">إضافة</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
