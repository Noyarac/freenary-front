function InvestmentCard({
    name = "Default",
    issuer = "Default",
    invested = 0,
    TDVA = 0.0,
    poids = 0.0,
}) {
    return <>
        <div
            className="card" 
            style={{ height: "100%" }}
            onMouseEnter={e => e.currentTarget.classList.add('text-bg-secondary')}
            onMouseLeave={e => e.currentTarget.classList.remove('text-bg-secondary')}
        >
            <div className="card-body">
                <h1 className="h3 mb-3 card-title">{issuer} {name}</h1>
                <dl className="row row-cols-2">
                    {[
                        { label: "Investi", value: `${Math.round(invested / 1000)} k€` },
                        { label: "Poids", value: `${(poids * 100).toFixed(0)} %` },
                        { label: "TDVA", value: <span className={`badge text-bg-${TDVA < 0.038 ? 'danger' : TDVA > 0.055 ? 'success' : 'secondary'}`} >{(TDVA * 100).toFixed(1)} %</span> },
                    ].map(obj =>
                        <div className="col">
                            <dt>{obj.label}</dt>
                            <dd>{obj.value}</dd>
                        </div>)
                    }
                </dl>
            </div>
        </div>
    </>
}

export default InvestmentCard