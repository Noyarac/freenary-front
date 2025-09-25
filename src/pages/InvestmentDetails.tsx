export default function InvestmentDetails() {
    const INVESTMENT = { name: "Eurion", issuer: "Corum", invested: 30_000, TDVA: 0.056, distributionMoyenne: 100 }

    return <div className='container'>
        <h1>{INVESTMENT.issuer} {INVESTMENT.name}</h1>
        <dl>
            <div className="row row-cols-2">
                {[
                    { label: 'Investi', valeur: `${INVESTMENT.invested / 1000} k€` },
                    { label: 'Poids', valeur: `${INVESTMENT.invested / 1000} k€` },
                    { label: 'Distribution mensuelle moyenne', valeur: `${INVESTMENT.invested / 1000} k€` },
                    { label: 'TDVA', valeur: `${(INVESTMENT.TDVA * 100).toFixed(1)} %` },
                    { label: 'Break even', valeur: `${(INVESTMENT.TDVA * 100).toFixed(1)} %` },
                    { label: 'Rendement annuel moyen sur 8 ans', valeur: `${(INVESTMENT.TDVA * 100).toFixed(1)} %` },
                ]
                    .map(obj =>
                        <div className="col">
                            <dt>{obj.label}</dt>
                            <dd>{obj.valeur}</dd>
                        </div>
                    )
                }
            </div>
        </dl>
    </div>
}