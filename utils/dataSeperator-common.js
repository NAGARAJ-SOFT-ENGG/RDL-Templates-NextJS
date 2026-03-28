import parse from 'html-react-parser';
import React from 'react';

const DataSeperatorCommon = ({ htmlString, style, colSpan, tableStyle }) => {
    if (htmlString != null) {
        const renderParentTags = (htmlString) => {
            const parsedElements = parse(htmlString);
            const elementsArray = Array.isArray(parsedElements) ? parsedElements : [parsedElements];

            // Filter out unwanted elements like <br> or whitespace strings
            const filteredElements = elementsArray.filter(element =>
                element.type !== 'br' && element !== "\n" && element !== "\n\n" && element !== " \n" && element !== '  '
            );




            const groupedElements = [];
            for (let i = 0; i < filteredElements.length; i++) {


                if (!(typeof filteredElements[i] == "string" && filteredElements[i].trim() == "")) {
                    // console.log(filteredElements[i]);
                    const element = filteredElements[i];
                    const nextElement = filteredElements[i + 1];
                    const secondNextElement = filteredElements[i + 2];

                    if (element?.type === 'p' && !Array.isArray(element.props.children) && element?.props?.children?.type === 'strong') {
                        // If the next element is a block-level element
                        if (nextElement && ['ul', 'table', 'p', 'ol'].includes(nextElement.type)) {
                            groupedElements.push(
                                <tr className='common-tabular-tr' key={i}>
                                     <td></td>
                                    <td colSpan={colSpan} style={style}>
                                        <div className={` ${i == filteredElements.length - 1 ? "mb-3" : ""}`} style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                            {element}
                                        </div>
                                        <div className={` ${i == filteredElements.length - 1 ? "mb-3" : ""}`} style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                            {nextElement}
                                        </div>
                                    </td>
                                </tr>
                            );
                            i++; // Skip the next element as it's already processed
                        } else {
                            groupedElements.push(
                                <tr className='common-tabular-tr' key={i}>
                                    <td></td>
                                    <td colSpan={colSpan} style={style}>
                                        <div className={` ${i == filteredElements.length - 1 ? "mb-3" : ""}`} style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                            {element}
                                        </div>
                                    </td>
                                </tr>
                            );
                        }
                    } else if (element?.type === 'strong' && typeof nextElement === "string") {
                        groupedElements.push(
                            <tr className='common-tabular-tr' key={i}>
                                 <td></td>
                                <td colSpan={colSpan} style={style}>
                                    <div className={` ${i == filteredElements.length - 1 ? "mb-3" : ""}`} style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {element}
                                    </div>
                                    {nextElement.trim() != "" && <div className={` ${i == filteredElements.length - 1 ? "mb-3" : "pb-2"}`} style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {nextElement}
                                    </div>}
                                </td>
                            </tr>
                        );
                        i++; // Skip the next element as it's already processed
                    } else if (element?.type === 'u' && nextElement?.type === 'strong' && typeof secondNextElement === "string") {
                        groupedElements.push(
                            <tr className='common-tabular-tr' key={i}>
                                 <td></td>
                                <td colSpan={colSpan} style={style}>
                                    <div className={` ${i == filteredElements.length - 1 ? "mb-3" : ""}`} style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {element}{nextElement}{secondNextElement}
                                    </div>
                                </td>
                            </tr>
                        );
                        i += 2; // Skip the next two elements as they're already processed
                    } else if (element?.type === 'strong' && nextElement && ['ul', 'table', 'ol'].includes(nextElement.type)) {
                        groupedElements.push(
                            <tr className='common-tabular-tr' key={i}>
                                 <td></td>
                                <td colSpan={colSpan} style={style}>
                                    <div className={` ${i == filteredElements.length - 1 ? "mb-3" : ""}`} style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {element}
                                    </div>
                                    <div className={` ${i == filteredElements.length - 1 ? "mb-3" : ""}`} style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {nextElement}
                                    </div>
                                </td>
                            </tr>
                        );
                        i++; // Skip the next two elements as they're already processed
                    } else if (element?.type === 'u' && typeof nextElement === "string") {
                        groupedElements.push(
                            <tr className='common-tabular-tr' key={i}>
                                 <td></td>
                                <td colSpan={colSpan} style={style}>
                                    <div className={` ${i == filteredElements.length - 1 ? "mb-3" : ""}`} style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {element}
                                        {/* </div>
                                <div className='pb-1' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}> */}
                                        {nextElement}
                                    </div>
                                </td>
                            </tr>
                        );
                        i++;
                    } else {
                        groupedElements.push(
                            <tr className='common-tabular-tr' key={i}>
                                 <td></td>
                                <td colSpan={colSpan} style={style}>
                                    <div className={` ${i == filteredElements.length - 1 ? "mb-3" : ""}`} style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {element}
                                    </div>
                                </td>
                            </tr>
                        );
                    }
                }
            }

            return groupedElements;
        };

        return <>{renderParentTags(htmlString)}</>;
    } else {
        return null;
    }
};

export default DataSeperatorCommon;
