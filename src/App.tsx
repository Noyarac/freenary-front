import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Layout from './pages/Layout';
import InvestmentList from './pages/InvestmentList';
import InvestmentDetails from './pages/InvestmentDetails';
import Login from './pages/Login';
import { ApiProvider } from './contexts/ApiContext';

function App() {

    return (
        <BrowserRouter>
            <ApiProvider>
                <Routes>
                    <Route path='/' element={<Layout />}>
                        <Route index element={<InvestmentList />} />
                        <Route path='/login' element={<Login />} />
                        <Route path='/investmentDetails' element={<InvestmentDetails />} />
                        <Route path='*' element={<h1>404 - Page non-trouvée</h1>} />
                    </Route>
                </Routes>
            </ApiProvider>
        </BrowserRouter>
    )
}

export default App
