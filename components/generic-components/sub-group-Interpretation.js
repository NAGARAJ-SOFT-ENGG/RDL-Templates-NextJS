
import ConvertXml from "./convert-xml-to-html.js"
import IsNabl from "./is-nabl.js"

export default function SubGroupInterpretation({ item, nabl }) {
    return (
        <>
            {item?.SubGroupInterpretation !== "" ?
                <tr className="tr">
                  {nabl &&  <td></td>}
                    <td colSpan="4"><ConvertXml notes={item?.SubGroupInterpretation} /></td>
                </tr> : null}
        </>
    )
}