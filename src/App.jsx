import { Route, Routes } from "react-router-dom";
import Authorization from "./Pages/Authorization.jsx";
import Register from "./Pages/Register.jsx";
import Home from "./Pages/Home.jsx";
import Profile from "./Pages/Profile.jsx";
import { useContext } from "react";
import { AuthContext } from "./context/AuthProvider.jsx";

const App = () => {
    const { curUser, setCurUser } = useContext(AuthContext);

    return (
        <>
            {
                Object.keys(curUser).length !== 0 && <button onClick={() => setCurUser({})}>Log out</button>
            }
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/:id" element={<Profile />} />
                <Route path="/register" element={<Register />} />
                <Route path="/authorization" element={<Authorization />} />
                <Route path="*" element={<h1>404 Page not found</h1>} />
            </Routes>
        </>
    );
}

export default App;