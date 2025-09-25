import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

// Define the shape of your API context
interface ApiContextType {
    getAllInvestments: () => Promise<any>
    post: (url: string, data: any) => Promise<any>
    login: (username: string, password: string) => Promise<any>
    // Add more methods as needed
}

const ApiContext = createContext<ApiContextType | undefined>(undefined);
const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL || "";


export const useApi = () => {
    const context = useContext(ApiContext);
    if (!context) {
        throw new Error('useApi must be used within an ApiProvider');
    }
    return context;
};

export const ApiProvider = ({ children }: { children: ReactNode }) => {
    const navigate = useNavigate();

    const getAllInvestments = async () => {
        const response = await fetch(`${API_BASE_URL}/investment/all`, {
            headers: {'Content-Type': 'application/json', 'Authorization' : `Bearer ${localStorage.getItem('token')}`}
        });
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    };

    // Example POST method
    const post = async (url: string, data: any) => {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
    };

    const login = async (username: string, password: string) => {
        try {
            const response = await fetch(`${API_BASE_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, password }),
            });
            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('token', data.token)
                navigate("/")
            }
        } catch (error) {
            // Gérez les erreurs ici
            console.error("Erreur lors de la connexion :", error);
        }
    }

    return (
        <ApiContext.Provider value={{ getAllInvestments, post, login }}>
            {children}
        </ApiContext.Provider>
    );
};
