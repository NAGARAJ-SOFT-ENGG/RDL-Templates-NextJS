
export default function PendingList({ data }) {

    return (
        <div className="w-100">

            <p className="fw-bold mb-1" style={{fontSize:"13px"}}>Reports to follow - Kindly await following pending reports :</p>
            {data && data.length > 0 && <table className="table table-bordered border-1 border-dark">
                <thead>
                    <tr>
                        <th className="text-nowrap">Investigation</th>
                        <th className="text-nowrap">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {data?.map((item, index) =>
                        !item?.Name?.includes("<B>") &&
                        <tr key={index}>
                            <td className="text-nowrap">{item?.Name}</td>
                            <td className="text-nowrap">{item?.Status}</td>
                        </tr>
                    )}
                </tbody>
            </table>}


        </div>

    )
}