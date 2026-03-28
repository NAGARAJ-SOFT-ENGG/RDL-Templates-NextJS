
export default function Markers({ data }) {

    return (
        <>
            {data && data.length > 0 && data.map((item, index) =>
                <div className="d-flex border border-dark" key={index}>
                    <div className="col ps-1">{item.Type}</div>
                    <div className="col border-start border-dark border-end text-center">{item.Result}</div>
                    <div className="col text-center">{item.Remarks}</div>
                </div>
            )}

        </>

    )
}