import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthProvider.jsx";

const Home = () => {
    const { users, posts } = useContext(AuthContext);

    return (
        <div>
            <h1>Home</h1>
            <div>
                {
                    posts.length === 0 ? <h3>No posts</h3> :
                        posts.map((cur, index) => {
                            return (
                                <div key={index} style={{ width: 400, padding: 20, backgroundColor: "gray", borderRadius: 15 }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                                        <div style={{ width: 50, height: 50, borderRadius: "50%", backgroundColor: "black" }}></div>
                                        <h4 style={{ color: "blue", textDecoration: "underline", cursor: "pointer" }}>შეიცვლება შემდეგ გაკვეთილზე</h4>
                                    </div>
                                    <h4 style={{ color: "white" }}>Title: {cur.title}</h4>
                                    <img src={cur.ImgUrl} style={{ width: "100%", borderRadius: 5 }} />
                                    <p>Likes: {cur.likes}</p>
                                </div>
                            );
                        })
                }
            </div>
        </div>
    );
}

export default Home;