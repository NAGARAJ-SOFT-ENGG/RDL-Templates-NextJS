import ConvertXmlToHtml from "@/utils/convert-xml-to-html";

export default function Notes({ item, nabl }) {
    return (
        <>
            {item?.Notes !== "" ?
                <tr className="tr lh-1">
                    <td>{nabl && nabl}</td>
                    <td colSpan={4}><ConvertXmlToHtml notes={item?.Notes} /></td>
                </tr> : null}
        </>
    )
}