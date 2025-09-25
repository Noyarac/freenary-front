import { useState } from "react";
import { useApi } from "../contexts/ApiContext";

export default function Login() {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const {login} = useApi()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        login(username, password)
    };

    return (
        <div style={{ margin: "auto", maxWidth: "60ch" }}>
            <h1>S'identifier</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group mb-4">
                    <label htmlFor="username">Nom d'utilisateur</label>
                    <input
                        id="username"
                        type="text"
                        className="form-control"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                    />
                </div>
                <div className="form-group mb-4">
                    <label htmlFor="password">Mot de passe</label>
                    <input
                        id="password"
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit" className="btn btn-primary">Se connecter</button>
            </form>
        </div>
    );
}