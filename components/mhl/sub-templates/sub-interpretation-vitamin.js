


export default function SubInterpretationVitamin() {
    const data = [
        {
            column1: "Normal",
            column2: "Deficient or insufficient",
            column3: "vitamin D insufficiency with blunted PTH response- which may be due to associated magnesium deficiency, dietary calcium intake."
        },
        {
            column1: "Raised",
            column2: "Deficient or insufficient",
            column3: "vitamin D insufficiency/deficiency with secondary hyperparathyroidism or May have Primary hyperparathyroidism masked by co-existent vitamin D deficiency."
        },
        {
            column1: "Low",
            column2: "Deficient or insufficient",
            column3: "Further correlation with sr. calcium suggested-"
                + "1.Associated low or normal serum calcium consider possibility of Improper PTH response to calcium,probably hypoparathyroidism with vitamin D deficiency, Preanalytical causes - as PTH being a labile analyte, Repeat testing may be advisable if indicated."
                + "2.Associated high serum calcium consider possibility of physiological PTH response to high calcium & suspect non-parathyroid related diseases like unsuspected stimulation of bone resorption (as with thyrotoxicosis, immobilization, Paget's disease), possibility of"
                + "malignancy with increased PTH-rp (paraneoplastic syndromes)"
        },
    ]
    return (
        <table className="table-bordered border-1 border-dark" style={{fontSize:"12px"}}>
            <thead>
                <tr>
                    <th>PTH</th>
                    <th>Vitamin D</th>
                    <th>Suggested Interpretation for Vitamin D & PTH Correlation</th>
                </tr>
            </thead>
            <tbody>
                {data.map((row, index)=>
                    <tr key={index}>
                        <td>{row.column1}</td>
                        <td>{row.column2}</td>
                        <td>{row.column3}</td>
                    </tr>
                )}
            </tbody>

        </table>
    )
}