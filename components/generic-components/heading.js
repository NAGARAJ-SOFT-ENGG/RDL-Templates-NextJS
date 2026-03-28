import IsNabl from "./is-nabl";


export default function Heading({item, nabl}) {
    return (
        <>
            <tr className="tr">
               {nabl && <IsNabl item={item}/>}
                <td colSpan={4}><div className="d-flex gap-2 align-items-center">
                    <div className="" dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                    <p className="m-0" style={{ fontSize: "12px", fontWeight: "normal" }}> {item.SampleName !== "" ? `${item.SampleName}, ` : ""}{item.MethodName}</p>
                </div></td>
            </tr>
        </>
    )
}