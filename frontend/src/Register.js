import { useState } from "react";
import { register } from "./api"; // استيراد دالة التسجيل
import { useNavigate } from "react-router-dom";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const submitForm = async (e) => {
        e.preventDefault();
        try {
            await register({ name, email, password });
            alert("تم التسجيل بنجاح! يمكنك الآن تسجيل الدخول.");
            navigate("/login"); // إعادة التوجيه لصفحة تسجيل الدخول بعد النجاح
        } catch (err) {
            setError(err.response?.data?.message || "حدث خطأ أثناء التسجيل");
        }
    };

    return (
        <div className="auth">
            <h6></h6>
            <h2>إنشاء حساب جديد</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={submitForm}>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="الاسم الكامل" required />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="البريد الإلكتروني" required />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="كلمة المرور" required />
                <br/>
                <button type="submit">انشاء حساب</button>
                <p>لديك حساب بالفعل؟ <a href="/login">تسجيل الدخول</a></p>

            </form>
        </div>
    );
};

export default Register;
