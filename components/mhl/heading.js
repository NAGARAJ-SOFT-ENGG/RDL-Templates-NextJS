import Image from "next/image";

export default function Heading({ item, sample }) {
    return (
        <>
            <tr className="tr lh-1" style={{"height":"0.23489in"}}>
                <td colSpan={4}>
                    <div className="d-flex gap-2 align-items-center">
                        {item.IsNabl === 1 ? <Image className="" alt="" src={"/report-engine/assets/images/NABL Logo.png"} width={25} height={25} /> : <div className="" style={{ width: "25px", height: "25px" }}></div>}
                        <div className="" >
                            <div dangerouslySetInnerHTML={{ __html: `${item?.name || item?.Name || item?.NAME} ` }} /></div>
                        {sample && item.SampleName !== "" && <p className="m-0" style={{ fontSize: "12px", fontWeight: "normal" }}> {item.SampleName !== "" ? `${item.SampleName}, ` : ""}{item.MethodName}</p>}
                    </div></td>
            </tr>
        </>
    )
}