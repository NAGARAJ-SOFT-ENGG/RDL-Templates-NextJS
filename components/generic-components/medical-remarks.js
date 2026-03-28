
import ConvertXml from "./convert-xml-to-html";
import IsNabl from "./is-nabl";

export default function MedicalRemarks({ item, nabl }) {


    return (
        <>
            {item.MedicalRemarks !== "" ?
                <tr className="tr">
                    <td colSpan="4">
                        <div className="d-flex gap-2 align-items-center" style={{ fontSize: "11px" }} >
                            <div style={{height:"25px", width:"25px"}}></div>
                            <div className="fw-bold col">Medical Remarks : </div><ConvertXml notes={item.MedicalRemarks} /></div></td>
                </tr> : null}
        </>
    )
}