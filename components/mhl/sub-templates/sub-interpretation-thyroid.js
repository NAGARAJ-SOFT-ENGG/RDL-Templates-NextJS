


export default function SubInterpretationThyroid() {
    const data = [
        {
            column1: "Raised",
            column2: "Within Range",
            column3: "Within Range",
            column4: ["•Isolated High TSHespecially in the range of 4.7 to 15 mIU/ml  is commonly associated with Physiological & Biological TSH Variability.",
                "•Subclinical Autoimmune Hypothyroidism",
                "•Intermittent T4 therapy for hypothyroidism",
                "•Recovery phase after Non-Thyroidal illness"]
        },
        {
            column1: "Raised",
            column2: "Decreased",
            column3: "Decreased",
            column4: ["•Chronic Autoimmune Thyroiditis",
                "•Post thyroidectomy,Post radioiodine",
                "•Hypothyroid phase of transient thyroiditis"]
        },
        {
            column1: "Raised or within Range",
            column2: "Raised",
            column3: "Raised or within Range",
            column4: ["•Interfering antibodies to thyroid hormones (anti-TPO antibodies)",
                "•Intermittent T4 therapy or T4 overdose",
                "•Drug interference- Amiodarone, Heparin,Beta blockers,steroids,anti-epileptics"]
        },
        {
            column1: "Decreased",
            column2: "Raised or withinRange",
            column3: "Raised or withinRange",
            column4: ["•Isolated Low TSH -especially in the range of 0.1 to 0.4 often seen in elderly & associated with Non-Thyroidal illness",
                "•Subclinical Hyperthyroidism",
                "•Thyroxine ingestion"]
        },
        {
            column1: "Decreased",
            column2: "Decreased",
            column3: "Decreased",
            column4: ["•Central Hypothyroidism",
                "•Non-Thyroidal illness",
                "•Recent treatment for Hyperthyroidism (TSH remains suppressed)"]
        },
        {
            column1: "Decreased",
            column2: "Raised",
            column3: "Raised",
            column4: ["•Primary Hyperthyroidism (Graves’ disease),Multinodular goitre,Toxic nodule",
                "•Transient thyroiditis:Postpartum, Silent (lymphocytic), Postviral(granulomatous,subacute, DeQuervain’s),Gestationalthyrotoxicosis with hyperemesis gravidarum"]
        },
        {
            column1: "Decreased or within Range",
            column2: "Raised",
            column3: "Within Range",
            column4: ["•T3 toxicosis",
                "•Non-Thyroidal illness"]
        },
    ]
    return (
        <>
        <p className="m-0 text-decoration-underline fw-bold pb-1">INTERPRETATION</p>
            <table className="table-bordered border-1 border-dark" style={{ fontSize: "12px" }}>
                <thead>
                    <tr>
                        <th>TSH</th>
                        <th>T3 / FT3</th>
                        <th>T4 / FT4</th>
                        <th>Suggested Interpretation for the Thyroid Function Tests Pattern</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) =>
                        <tr key={index}>
                            <td>{row.column1}</td>
                            <td>{row.column2}</td>
                            <td>{row.column3}</td>
                            <td>{row.column4.map((item, tdIndex) => <div key={tdIndex}>{item}</div>)}</td>
                        </tr>
                    )}
                </tbody>

            </table>
            <div className="d-flex">
                <p className="m-0"> References: </p>
                <div>
                    <p className="m-0">1.  Interpretation of thyroid function tests. Dayan et al. THE LANCET • Vol 357 • February 24, 2001</p>
                    <p className="m-0">2.  Laboratory Evaluation of Thyroid Function, Indian Thyroid Guidelines, JAPI, January 2011,vol. 59</p>
                </div>
            </div>
        </>
    )
}