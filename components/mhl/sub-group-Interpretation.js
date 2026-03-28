import ConvertXmlToHtml from "@/utils/convert-xml-to-html";


export default function SubGroupInterpretation({ item }) {
    return (
        <>
            {item?.SubGroupInterpretation !== "" ?
                <tr className="tr">
                    <td colSpan="4"><ConvertXmlToHtml notes={item?.SubGroupInterpretation} /></td>
                </tr> : null}
        </>
    )
}