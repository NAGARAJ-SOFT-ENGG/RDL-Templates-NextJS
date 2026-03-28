import IsNabl from "./is-nabl";


export default function RowContent({ item }) {
    return (
        <>
            <tr className="tr">
                <IsNabl item={item} />
                <td className="">
                    <div>
                        <p className="m-0"> {item?.NAME}</p>
                        <p className="m-0" style={{ fontSize: "12px", fontWeight: "normal" }}> {item?.SampleName !== "" ? `${item?.SampleName}, ` : ""}{item?.MethodName}</p>
                    </div>
                </td>
                {item.IsAbnormal !== "A" ? <td colSpan={item.Result.includes("<p") ? "3" : "1"}><div dangerouslySetInnerHTML={{ __html: `${item?.Result}` }} /></td> : <td><b><u>{item?.Result}</u></b></td>}
                <td>{item?.Units}</td>
                <td className="text-center"><div dangerouslySetInnerHTML={{ __html: `${item?.ReferenceRange}` }} /></td>
            </tr>
        </>
    )
}