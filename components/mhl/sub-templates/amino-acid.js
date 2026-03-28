


export default function AminoAcid({ data }) {

    return (
        <table className="table-bordered border-1 border-dark" style={{ fontSize: "12px" }}>
            <thead>
                <tr>
                    <th>Amino Acid</th>
                    <th>Result</th>
                </tr>
            </thead>
            <tbody>
                {data?.Name?.split('- (')[0]?.indexOf('<font') >= 0 || data?.InvestigationID !== '8876' ? <tr>
                    <td></td>
                    <td></td>
                </tr> : null}
                {data?.MedicalRemarks?.trim() === '' ? <tr>
                    <td colSpan={2}>Medical Remarks : {data.MedicalRemarks}</td>
                </tr> : null}
                {data?.Notes?.trim() !== '' ? <tr>
                    <td colSpan={2}> {data.Notes}</td>
                </tr> : null}

            </tbody>

        </table>
    )
}