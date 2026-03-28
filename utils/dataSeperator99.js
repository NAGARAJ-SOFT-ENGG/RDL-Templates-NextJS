import parse from 'html-react-parser';
import React from 'react';

const DataSeperator99 = ({ htmlString, style, colSpan, tableStyle }) => {
    if (htmlString != null) {
        // const removeBrTags = (element) => {
        //     if (!React.isValidElement(element)) return element;

        //     // Recursively filter out <br> elements
        //     const newChildren = React.Children.map(element.props.children, child => {
        //         if (child?.type === 'br') return null; // Remove <br>
        //         if (React.isValidElement(child)) return removeBrTags(child); // Recurse if child is an element
        //         return child;
        //     });

        //     return React.cloneElement(element, { children: newChildren });
        // };
        const removeBrTags = (element) => {
            if (!React.isValidElement(element)) return element;
          
            // Track whether the previous child was a <br> tag
            let previousWasBr = false;
          
            const newChildren = React.Children.map(element.props.children, (child) => {
              if (child?.type === 'br') {
                if (previousWasBr) return null; // Remove this <br> if the previous was also a <br>
                previousWasBr = true; // Mark that the current child is a <br>
                return child;
              }
          
              previousWasBr = false; // Reset if the current child is not a <br>
              if (React.isValidElement(child)) return removeBrTags(child); // Recurse for nested elements
              return child;
            });
          
            return React.cloneElement(element, { children: newChildren });
          };
          


        const renderParentTags = (htmlString) => {
            const parsedElements = parse(htmlString);
            const elementsArray = Array.isArray(parsedElements) ? parsedElements : [parsedElements];

            // Filter out unwanted elements like <br> or whitespace strings
            const filteredElements = elementsArray.filter(element =>
                element && element.type !== 'br' && element !== "\n" && element !== '  '
            );


            const groupedElements = [];
            for (let i = 0; i < filteredElements.length; i++) {
                const element = removeBrTags(filteredElements[i]);
                const nextElement = removeBrTags(filteredElements[i + 1]);
                const secondNextElement = removeBrTags(filteredElements[i + 2]);

                if (element?.type === 'p' && !Array.isArray(element.props.children) && element?.props?.children?.type === 'strong') {
                    // If the next element is a block-level element
                    if (nextElement && ['ul', 'table', 'p', 'ol'].includes(nextElement.type)) {
                        groupedElements.push(
                            <tr key={i}>
                                <td colSpan={colSpan} style={style}>
                                    <div className='py-1' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {element}
                                    </div>
                                    <div className='' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {nextElement}
                                    </div>
                                </td>
                            </tr>
                        );
                        i++; // Skip the next element as it's already processed
                    } else {
                        groupedElements.push(
                            <tr key={i}>
                                <td colSpan={colSpan} style={style}>
                                    <div className='py-1' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {element}
                                    </div>
                                </td>
                            </tr>
                        );
                    }
                } else if (element?.type === 'strong' && typeof nextElement === "string") {
                    groupedElements.push(
                        element.props.children.some(child =>
                            typeof child === 'string' && child.includes('References-')
                        ) ? (
                            <tr key={i}>
                                <td colSpan={colSpan} style={style}>
                                    <div className='pt-1' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {element}
                                    </div>
                                    <div className='' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {nextElement}
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            <tr key={i}>
                                <td colSpan={colSpan} style={style}>
                                    <div className='py-1' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {element}{nextElement}
                                    </div>
                                </td>
                            </tr>
                        )
                    );

                    i++; // Skip the next element as it's already processed
                } else if (element?.type === 'u' && nextElement?.type === 'strong' && typeof secondNextElement === "string") {
                    groupedElements.push(
                        <tr key={i}>
                            <td colSpan={colSpan} style={style}>
                                <div className='py-1' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                    {element}{nextElement}{secondNextElement}
                                </div>
                            </td>
                        </tr>
                    );
                    i += 2; // Skip the next two elements as they're already processed
                } else if (element?.type === 'strong' && nextElement && ['ul', 'table', 'ol'].includes(nextElement.type)) {
                    nextElement.type === 'ul' ?
                        groupedElements.push(
                            <tr key={i}>
                                <td colSpan={colSpan} style={style}>
                                    <div className='py-1' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {element}
                                    </div>
                                    <div className='' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {React.cloneElement(nextElement, { id: 'no-margin-element', style: { margin: '0 !important' } })}

                                    </div>
                                </td>
                            </tr>
                        ) :
                        groupedElements.push(
                            <tr key={i}>
                                <td colSpan={colSpan} style={style}>
                                    <div className='py-1' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {element}
                                    </div>
                                    <div className='' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                        {nextElement}
                                    </div>
                                </td>
                            </tr>
                        );
                    i++; // Skip the next two elements as they're already processed
                } else if (element?.type === 'u' && typeof nextElement === "string") {
                    groupedElements.push(
                        <tr key={i}>
                            <td colSpan={colSpan} style={style}>
                                <div className='py-1' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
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
                        <tr key={i}>
                            <td colSpan={colSpan} style={style}>
                                <div className='' style={{ fontSize: '9pt', lineHeight: '16px', ...tableStyle }}>
                                    {element}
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
        return null;
    }
};

export default DataSeperator99;
