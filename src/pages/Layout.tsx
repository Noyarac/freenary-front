import { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

export default function Layout() {
    const [colorTheme, setColorTheme] = useState(localStorage.getItem('colorTheme') || 'dark')
    useEffect(() => applyTheme(), [colorTheme])
    function applyTheme() {
        localStorage.setItem('colorTheme', colorTheme)
        document.body.setAttribute('data-bs-theme', colorTheme)
    }
    const navigate = useNavigate()
    const logout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    return (
        <>
            <nav className='navbar navbar-expand-lg bg-body-tertiary mb-4'>
                <div className='container-fluid'>
                    <Link className=' navbar-brand' to="/">myInvestments</Link>
                    <div>
                        <button
                            className='btn'
                            onClick={() => setColorTheme(colorTheme === 'dark' ? 'light' : 'dark')}
                        >
                            {colorTheme === 'light' ?
                                <i className="bi bi-moon-stars-fill"></i> :
                                <i className="bi bi-brightness-high-fill"></i>
                            }
                        </button>
                        {
                            localStorage.getItem('token') ? 
                                <button
                                className="btn btn-secondary"
                                onClick={logout}
                                >
                                    <i className="bi bi-box-arrow-right"></i>
                                </button>
                            :
                        <Link className="btn btn-primary" to='/login'>
                            <i className="bi bi-person-fill"></i>
                        </Link>
                        }
                    </div>
                </div>
            </nav>
            <main>
                <Outlet />
            </main>
        </>
    )
}