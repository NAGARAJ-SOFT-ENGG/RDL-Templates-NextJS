// import parse from 'html-react-parser';
// import React from "react";



// const DataSeperatorForPanel = ({ htmlString, style, colSpan }) => {
//     // Remove <br/> tags from the htmlString
//     const cleanHtmlString = htmlString;

//     const renderParentTags = (cleanHtmlString) => {

//         const parsedElements = parse(cleanHtmlString);
//         const elementsArray = Array.isArray(parsedElements) ? parsedElements : [parsedElements];

//         return elementsArray.map((element, index) => (
//             <>
//                 {
//                     !(element.type == undefined || element.type == 'undefined') &&
//                     <tr key={index}>
//                         <td colSpan={colSpan} style={style}>
//                             <div className="d-flex gap-1">
//                                 <div className="col-3"></div>
//                                 <div className="col">
//                                     <div className="py-1" style={{ fontSize: "9pt !important", lineHeight: "16px" }}>
//                                         {element}
//                                     </div>
//                                 </div>
//                             </div>
//                         </td>
//                     </tr>
//                 }
//             </>
//         ));
//     };

//     return (
//         <>
//             {renderParentTags(cleanHtmlString)}
//         </>
//     );
// };


// export default DataSeperatorForPanel;

import parse from 'html-react-parser';
import React from 'react';

const DataSeperatorForPanel = ({ htmlString, style, colSpan, tableStyle }) => {
    if (htmlString != null) {
        const renderParentTags = (htmlString) => {
            const parsedElements = parse(htmlString);
            const elementsArray = Array.isArray(parsedElements) ? parsedElements : [parsedElements];

            const filteredElements = elementsArray.filter(element =>
                element && element.type !== 'br' && element !== "\n" && element !== '  '
            );
            const groupedElements = [];
            for (let i = 0; i < filteredElements.length; i++) {
                const element = filteredElements[i];
                if (element.type === 'p' && !Array.isArray(element.props.children) && element.props.children.type === 'strong') {
                    const nextElement = filteredElements[i + 1];
                    if (nextElement) {
                        if (['ul', 'table', 'p', 'ol'].includes(nextElement.type)) {
                            groupedElements.push(
                                <tr key={i}>
                                    <td colSpan={colSpan} style={style}>
                                        <div className="d-flex gap-1">
                                            <div className="col-3"></div>
                                            <div className="col">
                                                <div className='pb-1' style={{ fontSize: '9pt', lineHeight: '14px', ...tableStyle }}>
                                                    {element} {nextElement}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            );
                            i++;
                        } else {
                            groupedElements.push(
                                <tr key={i}>
                                    <td colSpan={colSpan} style={style}>
                                    <div className="d-flex gap-1">
                                            <div className="col-3"></div>
                                            <div className="col">
                                        <div className='pb-1' style={{ fontSize: '9pt', lineHeight: '14px', ...tableStyle }}>
                                            {element}
                                        </div>
                                        </div>
                                        </div>
                                    </td>
                                </tr>
                            );
                        }
                    }
                } else if (element.type === 'strong' && typeof filteredElements[i + 1] == "string") {
                    groupedElements.push(
                        <tr key={i}>
                            <td colSpan={colSpan} style={style}>
                            <div className="d-flex gap-1">
                                            <div className="col-3"></div>
                                            <div className="col d-flex">
                                <div className='pb-1' style={{ fontSize: '9pt', lineHeight: '14px', ...tableStyle }}>
                                    {element} {filteredElements[i + 1]}
                                </div>
                                </div>
                                </div>
                            </td>
                        </tr>
                    );
                    i++;
                } else {
                    groupedElements.push(
                        <tr key={i}>
                            <td colSpan={colSpan} style={style}>
                            <div className="d-flex gap-1">
                                            <div className="col-3"></div>
                                            <div className="col">
                                <div className='pb-1' style={{ fontSize: '9pt', lineHeight: '14px', ...tableStyle }}>
                                    {element}
                                </div>
                                </div>
                                </div>
                            </td>
                        </tr>
                    );
                }
            }

            return groupedElements;
        };

        return <>{renderParentTags(htmlString)}</>;
    } else {
        return <></>;
    }
};

export default DataSeperatorForPanel;
