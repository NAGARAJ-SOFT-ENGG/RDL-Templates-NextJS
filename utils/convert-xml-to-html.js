import { useEffect, useState } from 'react';

const ConvertXmlToHtml = ({ notes }) => {
    const [html, setHtml] = useState('');

    useEffect(() => {
        if (notes!== "" && notes?.includes("<Interpretation>")) {
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(notes, "text/xml");
            let htmlContent = "<table className='border-0' >";
            const items = xmlDoc.getElementsByTagName("Item");
            for (let i = 0; i < items.length; i++) {
                const type = items[i].getAttribute("Type");
                const columnNo = items[i].getAttribute("ColumnNo");
                const value = items[i].getAttribute("Value");
                if (type === "table1") {
                    if (columnNo === "1") {
                        htmlContent += "<tr className='border-1 border-dark' style='border: 1px solid black !important'><td className='border-1 border-dark' style='border: 1px solid black !important;' >" + value + "</td>";
                    } else {
                        htmlContent += "<td style='border: 1px solid black !important; padding:4px !important'>" + value + "</td>";
                    }
                    if (columnNo === "4") {
                        htmlContent += "</tr>";
                    }
                } else if (type === "text2" || type === "text1") {
                    htmlContent += "<tr className='border-0' ><td colspan='4'>" + value + "</td></tr>";
                }
            }
            htmlContent += "</table>";
            setHtml(htmlContent);
        }
    }, [notes]);

    return html ? <div dangerouslySetInnerHTML={{ __html: html }} /> :<div dangerouslySetInnerHTML={{ __html: notes }} />;
};

export default ConvertXmlToHtml;
