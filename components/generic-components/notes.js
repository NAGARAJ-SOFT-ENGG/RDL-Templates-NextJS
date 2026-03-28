
import ConvertXml from "./convert-xml-to-html";
import IsNabl from "./is-nabl";

export default function Notes({ item, nabl }) {
    return (
        <>
            {item?.Notes !== "" ?
                <tr className="tr">
                    {nabl && <td></td>}
                    <td colSpan="4"><ConvertXml notes={item?.Notes} /></td>
                </tr> : null}
        </>
    )
}