import './App.css'
import { Route, Routes } from 'react-router-dom'
import { Post } from "./pages/Post"
import { Signup } from "./pages/Signup"
import { Signin } from "./pages/Signin"

function App() {
    return (
    <>
        <Routes>
            <Route path='/signup' element={<Signup />} />
            <Route path='/signin' element={<Signin />} />
            <Route path='/post/:id' element={<Post />} />
        </Routes>
    </>
    )
}

export default App;