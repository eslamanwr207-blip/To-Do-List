
import {  Route, Routes, useLocation } from 'react-router-dom';
import Login from './Login';
import PrivateRoute from './PrivateRoute';
import Register from './Register';
import AddCategory from './components/Categories/AddCategory/AddCategory';
import Categories from './components/Categories/Categories';
import AddPost from './components/Posts/AddPost/AddPost';
import Posts from './components/Posts/Posts';
import PostDetails from './components/Posts/PostDetails/PostDetails';
import HomePage from './HomePage/HomePage';
import NavBar from './components/NavBar/NavBar';
import AboutPage from './components/AboutPage/AboutPage';
import AllPosts from './components/Posts/AllPosts/AllPosts';
import NotFound from './components/NotFound/NotFound';
import UpdatePost from './components/Posts/UpdatePost/UpdatePost';



function App() {

  const location = useLocation();

  // إذا كنا في صفحة login أو register، لا نعرض Navbar
  const hideNavbar = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="App">
      {!hideNavbar && <NavBar />}

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<PrivateRoute />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<Categories />} />
          <Route path='all_posts' element={<AllPosts/>}/>
          <Route path="/add_category" element={<AddCategory />} />
          <Route path="/add_post" element={<AddPost />} />
          <Route path="/post_details/:id" element={<PostDetails />} />
          <Route path='/posts/:id' element={<Posts/>} />
          <Route path='/edit/:id' element={<UpdatePost/>} />
          <Route path="/about" element={<AboutPage />} />
          <Route path='*' element={<NotFound/>} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
