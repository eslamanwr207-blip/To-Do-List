import { useState } from "react";
import { login } from "./api"; // استيراد دالة تسجيل الدخول
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const submitForm = async (e) => {
        e.preventDefault();
        try {
            const response = await login({ email, password });
            localStorage.setItem("user_email", email);
            localStorage.setItem("token", response.token); // حفظ التوكن

            
            alert("تم تسجيل الدخول بنجاح!");
            navigate("/"); // التوجيه إلى صفحة أخرى بعد تسجيل الدخول
        } catch (err) {
            setError(err.response?.data?.message || "حدث خطأ أثناء تسجيل الدخول");
        }
    };

    return (
        <div className="auth">
            <h6></h6>
            <h2>تسجيل الدخول</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={submitForm}>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="البريد الإلكتروني" required />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="كلمة المرور" required />
                <br/>
                <button type="submit">تسجيل الدخول</button>
                <p>ليس لديك حساب؟ <a href="/register">إنشاء حساب جديد</a></p>
            </form>
        </div>
    );
};

export default Login;
