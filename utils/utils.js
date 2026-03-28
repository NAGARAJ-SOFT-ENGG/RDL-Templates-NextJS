import { useState } from "react";
import xml2js from 'xml2js';


export const convertFormattedDate = (data) => {
    if (data && typeof data !== 'undefined' && data !== null && data !== '') {
      const utcDate = new Date(data);
  
      if (isNaN(utcDate.getTime())) {
        return ''; // Invalid date, return empty or handle accordingly
      }
  
      // Create an IST Date object directly using UTC string and specifying IST timezone
      const istDate = new Date(data.replace('Z', '+05:30')); 
  
      const [date, time] = istDate.toISOString().split("T");
      const [hours24, minutes] = time.split(":").map(part => part.split(".")[0]);
      let hours = parseInt(hours24, 10);
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12; // Convert 0 to 12 for midnight
      return `${date.split("-").reverse().join("/")} ${hours}:${minutes} ${ampm}`;
    }
  
    return "";
  }


export const handleImage = (stationary, orgs) => {
    let stationaryValue = stationary != undefined && stationary != null ? stationary : false;
    let image = stationaryValue == "true" && orgs && orgs.length > 0 ? orgs[0]?.WithStationary : orgs[0]?.WithOutStationary
    image = stationaryValue == "false" ? "" : image;
    return "";
}

export const handleAccession = (accessionNumber, status, reportTemplate, templateId, bytes) => {

    reportTemplate = bytes != "true" ? reportTemplate = reportTemplate.filter(s => s.Status === "Approve" || s.Status === "Co-authorize" || s.Status === "Completed" || s.Status === "PartiallyApproved" || s.Status === "PartiallyCompleted" || s.Status === "PartiallyValidated" || s.Status === "Validate")
        : reportTemplate = reportTemplate.filter(s => s.Status === "Approve");
    reportTemplate = reportTemplate.length > 0 ? reportTemplate : []
    if (reportTemplate.length > 0) {
        let accessionArray =
            (accessionNumber !== undefined &&
                accessionNumber.length > 0 &&
                accessionNumber.length == 1)
                ? [Number(accessionNumber)]
                : (accessionNumber ? accessionNumber.split(",").map(Number).filter((value, index, self) => self.indexOf(value) === index) : []);
        let accessionl
        if (typeof status !== "undefined" && status !== undefined && status != null) {
            accessionl = () => reportTemplate && reportTemplate.length > 0 ? reportTemplate.filter(a => a.ActualTemplateID == templateId && a.Status.toLowerCase() == status.toLowerCase()).map(i => i.AccessionNumber).filter((value, index, self) => self.indexOf(value) === index).join(",") : "";
        } else {
            accessionl = () => reportTemplate && reportTemplate.length > 0 ? reportTemplate.filter(a => a.ActualTemplateID == templateId).map(i => i.AccessionNumber).filter((value, index, self) => self.indexOf(value) === index).join(",") : "";
        }
        let accession = accessionArray.length > 0 ? reportTemplate && reportTemplate.length > 0 && reportTemplate.filter(a => a.ActualTemplateID == templateId).map(i => i.AccessionNumber).filter((value, index, self) => self.indexOf(value) === index).filter(t => accessionArray.includes(t)).join(",") : accessionl()
        return accession.length > 0 ? accession : "";
    } else {
        return ""
    }
}


export const handleTemplateId = (accessionNumber, status, reportTemplate, templateId, bytes) => {

    reportTemplate = bytes != "true" ? reportTemplate = reportTemplate.filter(s => s.Status === "Approve" || s.Status === "Co-authorize" || s.Status === "Completed" || s.Status === "PartiallyApproved" || s.Status === "PartiallyCompleted" || s.Status === "PartiallyValidated" || s.Status === "Validate")
        : reportTemplate = reportTemplate.filter(s => s.Status === "Approve" || s.Status === "PartiallyApproved");
    reportTemplate = reportTemplate.length > 0 ? reportTemplate : []
    if (reportTemplate.length > 0) {
        let accessionArray =
            (accessionNumber !== undefined &&
                accessionNumber.length > 0 &&
                accessionNumber.length == 1)
                ? [Number(accessionNumber)]
                : (accessionNumber ? accessionNumber.split(",").map(Number).filter((value, index, self) => self.indexOf(value) === index) : []);
        let accessionl
        if (typeof status !== "undefined" && status !== undefined && status != null) {
            accessionl = () => reportTemplate && reportTemplate.length > 0 ? reportTemplate.filter(a => a.ActualTemplateID == templateId && a.Status.toLowerCase() == status.toLowerCase()) : [];
        } else {
            accessionl = () => reportTemplate && reportTemplate.length > 0 ? reportTemplate.filter(a => a.ActualTemplateID == templateId) : [];
        }
        let accession = accessionArray.length > 0 ? reportTemplate && reportTemplate.length > 0 && reportTemplate.filter(a => a.ActualTemplateID == templateId).filter(t => accessionArray.includes(t)) : accessionl()

        let template = accession && accession.length > 0
            ? accession.map(item => item.TemplateID).filter((value, index, self) => self.indexOf(value) === index)
            : [];
        return template && template.length > 0 ? template[0] : 0;
    } else {
        return 0
    }
}


export function convertSSRSToReact(ssrsExpression) {
    let reactExpression = ssrsExpression;

    // Convert IIF to ternary operator
    reactExpression = reactExpression.replace(/=IIF\(([^,]+),([^,]+),([^)]+)\)/g, (_, condition, truePart, falsePart) => {
        return `${condition.trim()} ? ${truePart.trim()} : ${falsePart.trim()}`;
    });

    // Convert Fields!FieldName.Value to item.fieldName
    reactExpression = reactExpression.replace(/Fields\!([a-zA-Z0-9_]+)\.Value/g, (_, fieldName) => {
        return `item.${fieldName}`;
    });

    // Convert Parameters!ParameterName.Value to props.parameterName
    reactExpression = reactExpression.replace(/Parameters\!([a-zA-Z0-9_]+)\.Value/g, (_, paramName) => {
        return `props.${paramName}`;
    });

    // Convert Format(Fields!FieldName.Value, "format") to JavaScript Date formatting
    reactExpression = reactExpression.replace(/=Format\(Fields\!([a-zA-Z0-9_]+)\.Value, "([^"]+)"\)/g, (_, fieldName, format) => {
        if (format === "MM/dd/yyyy") {
            return `new Date(item.${fieldName}).toLocaleDateString('en-US')`;
        }
        // Add more date formats as needed
        return `item.${fieldName}`; // Default to just outputting the field
    });

    return reactExpression;
}

export function convertSSRSTextBoxesToReact(textBoxes) {
    return textBoxes.map((textbox) => {
        const name = textbox._attributes?.Name || '';
        const valueExpression = textbox.Paragraphs?.Paragraph?.TextRuns?.TextRun?.Value?._text || '';
        const style = textbox.Paragraphs?.Paragraph?.TextRuns?.TextRun?.Style || {};
        const alignment = textbox.Paragraphs?.Paragraph?.Style?.TextAlign?._text || 'left';
        const visibilityExpression = textbox.Visibility?.Hidden?._text || null;

        const reactStyle = {
            fontStyle: style.FontStyle?._text?.toLowerCase() || 'normal',
            fontWeight: style.FontWeight?._text?.toLowerCase() || 'normal',
            textDecoration: style.TextDecoration?._text?.toLowerCase() || 'none',
            color: style.Color?._text || '#000000',
            textAlign: alignment.toLowerCase(),
            paddingLeft: textbox.Style?.PaddingLeft?._text || '2pt',
            paddingRight: textbox.Style?.PaddingRight?._text || '2pt',
            paddingTop: textbox.Style?.PaddingTop?._text || '2pt',
            paddingBottom: textbox.Style?.PaddingBottom?._text || '2pt',
        };

        // Handle conditional visibility based on the expression
        const visibilityCondition = visibilityExpression
            ? `item.${visibilityExpression.replace(/=iif\((.*)\)/i, '$1').replace(/<>/g, '!==').replace(/True/g, 'true').replace(/False/g, 'false')}`
            : null;

        const reactValue = valueExpression.replace(/=First\(Fields!([a-zA-Z0-9_]+)\.Value.*?\)/g, (_, fieldName) => {
            return `item.${fieldName}`;
        });

        return `
        <div style={${JSON.stringify(reactStyle)}} ${visibilityCondition ? `hidden={${visibilityCondition}}` : ''}>
          {${reactValue}}
        </div>
      `;
    }).join('');
}

export function convertSsrSTablixToReact(tablixData) {
    // Generate columns and their styles from TablixColumns
    // const columns = tablixData.TablixBody.TablixColumns.TablixColumn.map((col, index) => ({
    //   width: col.Width?._text || 'auto',
    //   index: index
    // }));

    // Generate rows and cells from TablixRowHierarchy and TablixBody
    const rows = tablixData.TablixBody.TablixRows.TablixRow.map((row) => {
        return {
            height: row.Height?._text || 'auto',
            cells: row.TablixCells.TablixCell.map((cell) => {
                const textRun = cell.CellContents?.TextBox?.Paragraphs?.Paragraph?.TextRuns?.TextRun;
                const value = textRun?.Value?._text || '';
                const style = textRun?.Style || {};
                const visibilityCondition = cell.Visibility?.Hidden?._text || '';

                // Handle dynamic expressions and conditions
                let visibility = evaluateVisibility(visibilityCondition);

                return {
                    value: value.replace(/=First\(Fields!([a-zA-Z0-9_]+)\.Value.*?\)/g, 'Data Placeholder'), // Placeholder for dynamic data
                    style: {
                        fontStyle: style.FontStyle?._text?.toLowerCase() || 'normal',
                        fontWeight: style.FontWeight?._text?.toLowerCase() || 'normal',
                        textDecoration: style.TextDecoration?._text?.toLowerCase() || 'none',
                        color: style.Color?._text || '#000000',
                    },
                    hidden: visibility
                };
            })
        };
    });

    // Generate the table headers from TablixColumnHierarchy
    const headers = tablixData.TablixColumnHierarchy?.TablixMembers?.TablixMember.map((header) => ({
        value: header.Label?._text || 'Header'
    }));

    // JSX code for table with visibility conditions
    return (
        <table>
            <thead>
                <tr>
                    {headers.map((header, index) => (
                        <th key={index}>{header.value}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rows.map((row, rowIndex) => (
                    <tr key={rowIndex} style={{ height: row.height }}>
                        {row.cells.map((cell, cellIndex) => (
                            !cell.hidden && (
                                <td
                                    key={cellIndex}
                                    style={{
                                        fontStyle: cell.style.fontStyle,
                                        fontWeight: cell.style.fontWeight,
                                        textDecoration: cell.style.textDecoration,
                                        color: cell.style.color,
                                    }}
                                >
                                    {cell.value} {/* Data placeholder */}
                                </td>
                            )
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export function convertInterpretation(data) {
    let dataType = data && data.length > 0 && data.map(item => item.Type).filter((value, index, self) => {
        return self.indexOf(value) === index;
    })
    let header = [];
    let row = [];
    data.forEach(item => {
        if (item.Type === "table1") {
            let rowNo = parseInt(item.RowNo);
            let colNo = parseInt(item.ColumnNo);

            if (rowNo === 1) {
                if (!header[colNo - 1]) {
                    header[colNo - 1] = item.Value;
                }
            } else {
                if (!row[rowNo - 2]) {
                    row[rowNo - 2] = [];
                }
                row[rowNo - 2][colNo - 1] = item.Value;
            }
        }
    });

    return {
        dataType,
        header,
        row,
        textData: data.filter(t => t?.Type?.includes("text"))
    }
}

export function convertInterpretationTo(data) {
    if (data.length > 0) {
        data = data[0].data
        let dataType = data && data.length > 0 && data.map(item => item.Type).filter((value, index, self) => {
            return self.indexOf(value) === index;
        })
        let textDataList = []
        let tableDataList = []
        if (dataType.length > 0) {

            for (let q of dataType) {


                if (q.includes("text")) {
                    textDataList.push({ data: data.filter(t => t?.Type?.includes(q)), type: q })
                }
                if (q.includes("table")) {
                    let header = [];
                    let row = [];
                    data.forEach(item => {
                        if (item.Type == q) {
                            let rowNo = parseInt(item.RowNo);
                            let colNo = parseInt(item.ColumnNo);

                            if (rowNo === 1) {
                                if (!header[colNo - 1]) {
                                    header[colNo - 1] = item.Value;
                                }
                            } else {
                                if (!row[rowNo - 2]) {
                                    row[rowNo - 2] = [];
                                }
                                row[rowNo - 2][colNo - 1] = item.Value;
                            }
                        }
                    });
                    tableDataList.push({ header, row, type: q })
                }
            }
        }


        return {
            dataType,
            textDataList,
            tableDataList
        }
    }
    else {
        return {
            dataType: [],
            textDataList: [],
            tableDataList: []
        }
    }
}




export const xmlToHtml = async (notes) => {

    let htmlContent = '';

    if (notes && notes.includes("<Interpretation>")) {
        const parser = new xml2js.Parser();
        const xmlResult = await parser.parseStringPromise(notes);
        const items = xmlResult?.Interpretation?.Item || [];

        htmlContent = "<table className='border-0'>";

        items.forEach((item) => {
            const type = item.$.Type;
            const columnNo = item.$.ColumnNo;
            const value = item.$.Value;

            if (type === "table1") {
                if (columnNo === "1") {
                    htmlContent += "<tr className='border-1 border-dark' style='border: 1px solid black !important'><td className='border-1 border-dark' style='border: 1px solid black !important;'>" + value + "</td>";
                } else {
                    htmlContent += "<td style='border: 1px solid black !important; padding:4px !important;'>" + value + "</td>";
                }
                if (columnNo === "4") {
                    htmlContent += "</tr>";
                }
            } else if (type === "text2" || type === "text1") {
                htmlContent += "<tr className='border-0' ><td colspan='4'>" + value + "</td></tr>";
            }
        });

        htmlContent += "</table>";
    }

    return htmlContent;
};


// export function groupAccessionNumbers(dataList) {
//     const groupedData = [];

//     if (dataList.length === 0) {
//         return groupedData;
//     }

//     let currentGroup = null;
//     let accessionNumbers = [];
//     let currentTemplateID = null;
//     let currentOrgID = null;

//     TransVisitID, TransOrgID,TemplateID,ReportTemplateName,IsSeperatePrint,OrderedReportFormatId,OrderedReportFormatSequence, ActualTemplateID

//     for (const entry of dataList) {
//         const templateID = entry.TemplateID;
//         const orgID = entry.TransOrgID;
//         const accessionNumber = entry.AccessionNumber.toString();

//         // Group based on TemplateID and TransOrgID
//         if (templateID !== currentTemplateID || orgID !== currentOrgID) {
//             // Save the previous group
//             if (currentGroup) {
//                 currentGroup.AccessionNumbers = [...new Set(accessionNumbers)].join(","); // remove duplicates
//                 groupedData.push(currentGroup);
//             }

//             // Start a new group
//             currentGroup = {
//                 ActualTemplateID: entry.ActualTemplateID,
//                 TransOrgID: orgID,
//                 TransVisitID: entry.TransVisitID,
//                 Status: entry.Status,
//                 TemplateId: templateID,
//                 TemplateSeq: entry.TemplateSeq
//             };
//             accessionNumbers = [];
//             currentTemplateID = templateID;
//             currentOrgID = orgID;
//         }

//         // Add the current accession number to the group
//         accessionNumbers.push(accessionNumber);
//     }

//     // Add the last group
//     if (currentGroup) {
//         currentGroup.AccessionNumbers = [...new Set(accessionNumbers)].join(","); // remove duplicates
//         groupedData.push(currentGroup);
//     }

//     // Sort the grouped data: TemplateSeq = -1 first, then others
//     groupedData.sort((a, b) => (a.TemplateSeq === -1 ? -1 : b.TemplateSeq === -1 ? 1 : 0));

//     return groupedData;
// }

// export function groupAccessionNumbers(dataList) {
//     const groupedData = [];

//     if (dataList.length === 0) {
//         return groupedData;
//     }

//     let currentGroup = null;
//     let accessionNumbers = [];
//     let currentGroupKey = null;

//     for (const entry of dataList) {
//         // Generate a key for the group based on the new fields
//         const groupKey = [
//             entry.TransVisitID,
//             entry.TransOrgID,
//             entry.TemplateID,
//             entry.ReportTemplateName.trim(),
//             entry.IsSeperatePrint.trim(),
//             entry.OrderedReportFormatId,
//             entry.OrderedReportFormatSequence,
//             entry.ActualTemplateID
//         ].join("-");

//         // Group based on the generated key
//         if (groupKey !== currentGroupKey) {
//             // Save the previous group
//             if (currentGroup) {
//                 currentGroup.AccessionNumbers = [...new Set(accessionNumbers)].join(","); // remove duplicates
//                 groupedData.push(currentGroup);
//             }

//             // Start a new group
//             currentGroup = {
//                 TransVisitID: entry.TransVisitID,
//                 TransOrgID: entry.TransOrgID,
//                 TemplateID: entry.TemplateID,
//                 ReportTemplateName: entry.ReportTemplateName,
//                 IsSeperatePrint: entry.IsSeperatePrint,
//                 OrderedReportFormatId: entry.OrderedReportFormatId,
//                 OrderedReportFormatSequence: entry.OrderedReportFormatSequence,
//                 ActualTemplateID: entry.ActualTemplateID
//             };
//             accessionNumbers = [];
//             currentGroupKey = groupKey;
//         }

//         // Add the current accession number to the group
//         accessionNumbers.push(entry.AccessionNumber.toString());
//     }

//     // Add the last group
//     if (currentGroup) {
//         currentGroup.AccessionNumbers = [...new Set(accessionNumbers)].join(","); // remove duplicates
//         groupedData.push(currentGroup);
//     }
//     groupedData.sort((a, b) => {
//         const nameComparison = a.ReportTemplateName.localeCompare(b.ReportTemplateName);
//         if (nameComparison === 0) {
//             return a.OrderedReportFormatSequence - b.OrderedReportFormatSequence;
//         }
//         return nameComparison;
//     });

//     groupedData.sort((a, b) => a.OrderedReportFormatSequence - b.OrderedReportFormatSequence)

//     return groupedData;
// }

export function groupAccessionNumbers(dataList) {
    dataList = dataList.filter(s => s.Status === "Approve" || s.Status === "PartiallyApproved");
    const groupedData = [];

    if (dataList.length === 0) {
        return groupedData;
    }

    for (const entry of dataList) {
        // Check if a similar object already exists in groupedData
        const existingGroup = groupedData.find(group =>
            group.TransVisitID === entry.TransVisitID &&
            group.TransOrgID === entry.TransOrgID &&
            group.TemplateID === entry.TemplateID &&
            group.ReportTemplateName === entry.ReportTemplateName &&
            group.IsSeperatePrint === entry.IsSeperatePrint &&
            group.OrderedReportFormatId === entry.OrderedReportFormatId &&
            group.OrderedReportFormatSequence === entry.OrderedReportFormatSequence &&
            group.ActualTemplateID === entry.ActualTemplateID
        );

        if (existingGroup) {
            // Merge accession numbers into the existing group
            const newAccessionNumbers = entry.AccessionNumber.toString();
            existingGroup.AccessionNumbers = [...new Set([...existingGroup.AccessionNumbers.split(","), newAccessionNumbers])].join(",");
        } else {
            // Add a new group
            groupedData.push({
                TransVisitID: entry.TransVisitID,
                TransOrgID: entry.TransOrgID,
                TemplateID: entry.TemplateID,
                ReportTemplateName: entry.ReportTemplateName,
                IsSeperatePrint: entry.IsSeperatePrint,
                OrderedReportFormatId: entry.OrderedReportFormatId,
                OrderedReportFormatSequence: entry.OrderedReportFormatSequence,
                ActualTemplateID: entry.ActualTemplateID,
                AccessionNumbers: entry.AccessionNumber.toString()
            });
        }
    }

    // Sort the grouped data: first by ReportTemplateName (lexicographically), then by OrderedReportFormatSequence (numerically)
    groupedData.sort((a, b) => {
        const nameComparison = a.ReportTemplateName.localeCompare(b.ReportTemplateName);
        if (nameComparison === 0) {
            return a.OrderedReportFormatSequence - b.OrderedReportFormatSequence;
        }
        return nameComparison;
    });

    groupedData.sort((a, b) => a.OrderedReportFormatSequence - b.OrderedReportFormatSequence)

    const index = groupedData.findIndex(group => group.ActualTemplateID === 139);
    let groupIds = dataList && dataList.length > 0 && dataList.map(item => item.TransOrgID).filter((value, index, self) => {
        return self.indexOf(value) === index;
    })
    if (index !== -1) {
        const [element] = groupedData.splice(index, 1);
        groupedData.unshift({ ...element, groupIds: groupIds });
    }


    return groupedData;
}











