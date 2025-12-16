import React from "react";
import {useNavigate } from "react-router-dom";

export const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");

    const handleNavigation = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (username === "admin" && password === "test") {
        navigate("/list");
        } else {
        alert("El usuario/contraseña que ha introducido no es válida, psst... prueba admin / test");
        }
    };

        return (
            <>
            <div className="login-form">
        <form onSubmit={handleNavigation}>
            <h2>Login</h2>
            <div>
                <div>
                    <label>Username: </label>
                    <input
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter username" 
                    />
                </div>
                <div>
                    <label>Password: </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                    />
                </div>
        </div>
            <button type="submit">Login</button>
        </form>
        </div>
            </>
        );
    };