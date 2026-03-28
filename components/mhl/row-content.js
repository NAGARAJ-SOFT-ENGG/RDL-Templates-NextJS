import Image from "next/image"
import Heading from "./heading"

export default function RowContent({ item, sample }) {

    const levels = (item) => {
        let result = parseFloat(item?.Result)
        let level
        let min = parseFloat(item?.ReferenceRange.split("-")[0])
        let max = parseFloat(item?.ReferenceRange.split("-")[1])
        if (result < min) level = "L"
        if (result > max) level = "H"
        if (result >= min && result <= max) level = ""
        return level
    }
    return (
        <>
            {item?.NAME?.includes("<B>") || item?.name?.includes("<B>") ?
                <Heading item={item} /> : <tr className="tr lh-1">
                    {/* <td></td> */}
                    <td className="d-flex gap-2 align-items-center" colSpan={item?.name?.includes("<B>")?3:1}>
                        {item.IsNabl === 1 ? <Image alt="" className="" src={"/report-engine/assets/images/NABL Logo.png"} width={25} height={25} /> : <div className="" style={{ width: "25px", height: "25px" }}></div>}
                        <div className={`${item?.name?.includes("<B>")?"text-center":""}`}>
                            <div className="fw-bold"><div dangerouslySetInnerHTML={{ __html: `${item?.name || item?.Name || item?.NAME}` }} /></div>
                            
                            {sample && item?.SampleName !== "" && <p className="m-0" style={{ fontSize: "12px", fontWeight: "normal" }}> {item?.SampleName !== "" ? `${item?.SampleName}, ` : ""}{item?.MethodName}</p>}
                        </div>
                    </td>
                    {item.IsAbnormal !== "A" ? <td colSpan={item?.Result?.includes("<p>") ? "3" : item?.PatternID == 49 ? 3 : 1}><div dangerouslySetInnerHTML={{ __html: `${item?.Result}` }} /></td> : <td><b><u>{item?.Result}</u></b></td>}
                    <td>{item?.Units}</td>
                    <td><div dangerouslySetInnerHTML={{ __html: `${item?.ReferenceRange}` }} /></td>
                </tr>}
        </>
    )
}