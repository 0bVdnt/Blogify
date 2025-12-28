import './App.css'
import { Route, Routes } from 'react-router-dom'
import { Posts } from "./pages/Posts"
import { Post } from "./pages/Post"
import { Signup } from "./pages/Signup"
import { Signin } from "./pages/Signin"
import { Publish } from "./pages/Publish"

function App() {
    return (
    <>
        <Routes>
            <Route path='/signup' element={<Signup />} />
            <Route path='/signin' element={<Signin />} />
            <Route path='/posts' element={<Posts />} />
            <Route path='/post/:id' element={<Post />} />
            <Route path='/publish' element={<Publish />} />
        </Routes>
    </>
    )
}

export default App;