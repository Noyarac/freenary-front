import { Link, useNavigate } from "react-router-dom"
import InvestmentCard from "../components/InvestmentCard"
import { useEffect, useState } from "react"
import { useApi } from "../contexts/ApiContext"

interface Investment {
    name: string;
    issuer: string;
    invested: number;
    TDVA: number;
    distributionMoyenne: number;
}

export default function InvestmentList() {
    const navigate = useNavigate()
    const {getAllInvestments} = useApi()
    const [investments, setInvestments] = useState<Investment[]>([])
    // const INVESTMENTS = [
    //     { name: "Eurion", issuer: "Corum", invested: 30_000, TDVA: 0.056, distributionMoyenne: 100 },
    //     { name: "Pf Grand Paris", issuer: "Perial", invested: 30_000, TDVA: 0.02, distributionMoyenne: 100 },
    //     { name: "Truc", issuer: "Arkea", invested: 30_000, TDVA: 0.041, distributionMoyenne: 100 },
    // ]

    useEffect(() => {
        if (localStorage.getItem('token') === null) navigate("/login")
        getAllInvestments().then(investments => {
            console.log(investments)
            if (Array.isArray(investments)) {
                setInvestments(investments)
            }
        })
    }, [navigate])

    return <div className='container'>
        <div className='row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4'>
            <div
                className="card"
                onMouseEnter={e => e.currentTarget.classList.add('text-bg-primary')}
                onMouseLeave={e => e.currentTarget.classList.remove('text-bg-primary')}
            >
                <div className="display-1 d-flex justify-content-center align-items-center" style={{ height: "100%" }}>
                    <i className="bi bi-plus-lg"></i>
                </div>
            </div>
            {investments.map(i => <div className='col'>
                <Link className="text-reset text-decoration-none" to='/investmentDetails'>
                <InvestmentCard name={i.name} issuer={i.issuer} invested={i.invested} TDVA={i.TDVA} />
                </Link>
            </div>)}
        </div>
    </div>
}