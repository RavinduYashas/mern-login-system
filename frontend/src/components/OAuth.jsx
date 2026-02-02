import { GoogleAuthProvider, getAuth, signInWithPopup } from "firebase/auth";
import {app} from "../firebase.js"; // Adjust the import path as necessary
import {useDispatch} from "react-redux";
import {signInSuccess} from "../redux/user/userSlice.js"; // Adjust the import path as necessary
import { useNavigate } from 'react-router-dom';


const OAuth = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleGoogleClick = async () => {
    try{
      const provider = new GoogleAuthProvider();
      const auth = getAuth(app);

      const result = await signInWithPopup(auth, provider);
      console.log(result);
      
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // body: JSON.stringify(result.user),// Send user data to the backend
        body: JSON.stringify(
          {
            username: result.user.displayName,
            email: result.user.email,
            photo: result.user.photoURL,
            // googleId: result.user.uid, // Include Google ID
          }
        ),// Send user data to the backend
      });

      const data = await res.json();
      
      dispatch(signInSuccess(data));
      navigate("/");


    }catch(error){
      console.log('Could not sign in with Google', error);
    }
  };

  return (
    <button onClick={handleGoogleClick} type='button' className='bg-red-700 text-white rounded-lg p-2 uppercase hover:opacity-95 transition-colors duration-300 w-full'>
        Continue with Google
    </button>
  )
}

export default OAuth;
