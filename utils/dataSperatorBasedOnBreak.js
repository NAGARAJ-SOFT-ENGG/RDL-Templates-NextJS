import React from 'react';

const DataSeperatorBasedOnBreak = ({ htmlString, style, colSpan, tableStyle, classNameDSBT, td }) => {

    let splittedContent = htmlString && htmlString != null ? htmlString.split(/<br\s*\/?>|<\/?ol>|<\/?ul>/i) : []
    return (
        <>
            {splittedContent && splittedContent.length > 0 && splittedContent.map((i, iIndex) =>
                <React.Fragment key={iIndex}>
                    {i.includes("<li") ?
                        <>
                            {i.split(/<li\s*\/?>/i).map((li, liIndex) =>
                                <React.Fragment key={liIndex}>
                                    {li.trim() != "" &&
                                        <tr>
                                            {td && <td></td>}
                                            <td className='interpretation-td' colSpan={colSpan} style={style}>
                                                <ul className={`${classNameDSBT ? classNameDSBT : ""} seperatorBreakTag`} style={tableStyle} dangerouslySetInnerHTML={{ __html: `<li style=${tableStyle}>${li}</li>` }} />
                                            </td>
                                        </tr>}
                                </React.Fragment>
                            )}
                        </> :
                        <tr>
                            {td && <td></td>}
                            <td className='interpretation-td' colSpan={colSpan} style={style}>
                                <div className={`${classNameDSBT ? classNameDSBT : ""} seperatorBreakTag`} style={tableStyle} dangerouslySetInnerHTML={{ __html: i }} />
                            </td>
                        </tr>
                    }

                </React.Fragment>
            )}
        </>
    )
}

export default DataSeperatorBasedOnBreak;


// let splittedContent = [];
// if (htmlString && htmlString != null) {
//   // Split by <br> or <ol>/<ul> tags, but keep the tags in the result
//   let parts = htmlString.split(/(<\/?br\s*\/?>|<\/?ol>|<\/?ul>)/i);

//   // Temporary container to group <ol> and <ul> contents together
//   let currentGroup = [];

//   // Iterate through the parts and group <ol> and <ul> content
//   parts.forEach(part => {
//     if (part.match(/<ol>|<ul>/i)) {
//       if (currentGroup.length > 0) {
//         splittedContent.push(currentGroup.join(''));
//       }
//       currentGroup = [part];  // Start a new group for <ol> or <ul>
//     } else if (part.match(/<\/ol>|<\/ul>/i)) {
//       currentGroup.push(part);  // Add closing tag
//       splittedContent.push(currentGroup.join(''));  // Push the grouped content
//       currentGroup = [];  // Reset the group
//     } else if (part.trim()) {
//       currentGroup.push(part);  // Add other content outside tags
//     }
//   });

//   // If there's content left in the current group, push it
//   if (currentGroup.length > 0) {
//     splittedContent.push(currentGroup.join(''));
//   }
// }


