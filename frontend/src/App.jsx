import { useState } from 'react' 
import { BrowserRouter,Routes,Route} from 'react-router-dom';
import About from "./pages/About";
import Home from "./pages/Home";
import Signin from "./pages/Signin";
import SignUp from "./pages/Signup";
import Profile from "./pages/Profile"; 
import Header from "./components/Header";
import PrivateRoute from './components/PrivateRoute';

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter> 
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/signin" element={<Signin/>} />
        <Route path="/SignUp" element={<SignUp/>} />
        <Route element={<PrivateRoute />}>
          <Route path="/profile" element={<Profile/>} />
        </Route>
        <Route path="/about" element={<About/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
