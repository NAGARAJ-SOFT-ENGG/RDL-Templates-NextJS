import useMarkers from "@/hooks/useMarkers";


export default function Markers({ pVisitId, orgId, grpId }) {

    const { dataset1 } = useMarkers({ pVisitId, orgId, grpId })

    return (
        <>
            {dataset1 && dataset1.length > 0 && dataset1.map((item, index) =>
                <>
                    <div className="row border border-dark" key={index}>
                        <div className="col">{item.Type}</div>
                        <div className="col border-start border-dark border-end">{item.Result}</div>
                        <div className="col">{item.Remarks}</div>
                    </div>
                </>
            )}

        </>

    )
}