import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import Tr from "@/components/mhl/table-row";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiography, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getImagesforChromosomsGeneralPattern, getImgsForChromosoms, getImgsForInterpretation, getImgsForKaryotypeChromosoms, getInvestigationValuesReportForGeneticsDataset1, getInvValuesForKaryotype, getTestDeviceNameForReport } from "@/services/template29";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import Image from "next/image";
import React from "react";

// template No   : 29    
// template name : GeneticsValueReport

const Template29 = ({ pVisitId, imgsForInterpretation, orgId, requiredData, patientDetails, testDeviceName, imgsForChromosoms, invValKaryoType, imgsForKaryotype, imgsforchromosomsGenPattern, groupNameForFish, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) => {

    const getFontStyle = (fontFamily, fontSize, fontStyle) => ({
        fontFamily: fontFamily || 'Arial',
        fontSize: fontSize || '9pt',
        fontStyle: fontStyle || 'normal',
    });
    return (
        <>
            <Page templateId={29} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>

                {/* Group Name Section */}
                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                    <tr key={index}>
                        <td colSpan={4}>
                            <div key={index} className="d-flex">
                                <div className="" style={{ width: "0.24447in" }}>
                                    <Nabl item={item} />
                                </div>
                                <div key={index} className="d-flex ps-1  col" style={{ fontFamily: "Arial", fontSize: "10pt", color: 'rgb(0, 152, 74)' }}>
                                    <div className='fw-bold ' style={{ fontFamily: "Arial", fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                </div></div>
                        </td>
                    </tr>
                )}

                {/* Data Rows for InvestigationID !== 8876 */}
                {data && data.length > 0 && data.map((item, index) =>
                    ((item?.NAME.split("- (")[0].includes("<font") && item.InvestigationID !== 8876)) && (
                        <tr style={{ fontSize: '9pt' }} key={index}>
                            <td colSpan={4}>
                                <div className="" style={{ width: "0.24447in" }}>
                                    <Nabl item={item} />
                                </div>

                                <tr >
                                    <td colSpan={4} className="d-flex">
                                        <div className="" style={{ width: "0.24447in" }}>
                                            <Nabl item={item} />
                                        </div>
                                        <tr style={{ height: '0.23577in' }} key={index}>
                                            <td style={{ width: '2.75185in', border: 'none', padding: '2pt', paddingBottom: '5pt' }} colSpan={1}>
                                                <p style={{ fontSize: '9pt', margin: '0', whiteSpace: 'pre-wrap', textAlign: 'left' }}>
                                                    {item?.MethodName ? `${item?.MethodName}${item?.IsRejected === 'Y' ? `\n* Result Invalidated\n${item?.Description}` : ''}` : ''}
                                                </p>
                                            </td>
                                            <td style={{ width: '4.30025in', border: 'none', padding: '2pt', paddingBottom: '5pt' }} colSpan={3}>
                                                <p style={{ fontSize: '9pt', margin: '0', whiteSpace: 'pre-wrap', fontWeight: item?.IsAbnormal === 'A' || item?.IsAbnormal === 'L' || item?.IsAbnormal === 'P' ? 'bold' : 'normal', textDecoration: item?.IsAbnormal === 'A' || item?.IsAbnormal === 'L' || item?.IsAbnormal === 'P' ? 'underline' : 'none' }}>
                                                    {item?.Result}
                                                </p>
                                            </td>
                                        </tr>
                                    </td>
                                </tr>
                            </td>
                        </tr>
                    )
                )}

                {/* Data Rows for InvestigationID == 8876 */}
                {/* {data && data.length > 0 && data.map((item, index) =>
                    (!(item.NAME.split("- (")[0].includes("<font>") && item.InvestigationID == 8876)) && (
                        <tr style={{ height: '0.23577in' }} key={index}>
                            <td style={{ border: 'none', padding: '2pt', paddingBottom: '10pt' }}>
                                <p style={{ ...getFontStyle(null, '9pt', null), whiteSpace: 'pre-wrap', textAlign: 'left' }}>
                                    {(!item?.NAME?.includes('<font') && item?.InvestigationID == 8876) ? (
                                        <p style={{ fontSize: '9pt', margin: '0', whiteSpace: 'pre-wrap', fontWeight: item?.IsAbnormal === 'A' || item?.IsAbnormal === 'L' || item?.IsAbnormal === 'P' ? 'bold' : 'normal', textDecoration: item?.IsAbnormal === 'A' || item?.IsAbnormal === 'L' || item?.IsAbnormal === 'P' ? 'underline' : 'none' }}>
                                            {item?.Result}
                                        </p>
                                    ) : null}
                                    {item?.MethodName ? (
                                        <>
                                            <br />
                                            {item?.MethodName}
                                        </>
                                    ) : ''}
                                    {item?.IsRejected === 'Y' ? (
                                        <>
                                            <br />
                                            * Result Invalidated
                                            <br />
                                            {item?.Description}
                                        </>
                                    ) : ''}
                                </p>
                            </td>
                            <td style={{ border: 'none', padding: '2pt', paddingBottom: '10pt' }}>
                                <p style={{ ...getFontStyle(null, '9pt', null), fontWeight: ['A', 'L', 'P'].includes(item?.IsAbnormal) ? 'bold' : 'normal', textDecoration: ['A', 'L', 'P'].includes(item?.IsAbnormal) ? 'underline' : 'none' }}>
                                    {item?.Result}
                                </p>
                            </td>
                            <td style={{ border: 'none', padding: '2pt', paddingBottom: '10pt' }}>
                                <p style={getFontStyle('Trebuchet MS', '9pt', null)}>
                                    {item?.ReferenceRange || (item?.InvestigationID ? '-' : '')}
                                </p>
                            </td>
                            <td style={{ border: 'none', padding: '2pt', paddingBottom: '10pt' }}>
                                <p style={getFontStyle('Trebuchet MS', '9pt', 'italic')}>
                                    {item?.Units || (item?.InvestigationID ? '-' : '')}
                                </p>
                            </td>
                        </tr>
                    )
                )} */}

                <Tr colSpan={4}>
                    <table style={{ border: '1px solid black', background: '#FFFF9F', width: '100%' }}>
                        {data && data.length > 0 && data.map((item, index) => (

                            (!(item.NAME.split("- (")[0].includes("<font>") && item.InvestigationID == 8876)) && (
                                <React.Fragment key={index}>
                                    {(item.NAME == 'INTERNAL LAB NO.' || item.NAME == 'SAMPLE TYPE'
                                        || item.NAME == 'KARYOTYPE RESULT' || item.NAME == 'INTERPRETATION'
                                        || item.NAME == 'COMMENTS' || item.NAME == 'RECOMMENDATION(S)') &&
                                        <tr className="d-flex" style={{ fontSize: '9pt' }}>

                                            <td style={{ width: '33%' }}>
                                                <div className="d-flex" style={{ border: 'none', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '5pt' }}>

                                                    <div style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html: `${item?.NAME == 'INTERNAL LAB NO.' ? '<b><FONT SIZE=2>Case Number</FONT></b>' : item?.NAME?.split('- (')[0].indexOf('<font') >= 0 ? item?.NAME?.split('- (')[0] : `<b><FONT SIZE=2>${item?.NAME?.split('- (')[0]}</FONT></b>`}
                                ${item?.MethodName && item?.MethodName !== '' ? '<br>' : ''}
                                ${item?.MethodName && item?.MethodName !== '' ? '/' : ''}
                                ${item?.MethodName || ''}
                                ${item?.IsRejected === 'Y' ? `<br>* Result Invalidated <br>${item?.Description}` : ''}`,
                                                        }}
                                                        style={{ fontSize: '9pt', textWrap: 'nowrap' }}
                                                    />
                                                </div>
                                            </td>
                                            <td style={{ width: '67%' }}>
                                                <div style={{ border: 'none', paddingLeft: "26px", paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '5pt' }}>
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html: `${item?.IsAbnormal === 'A' || item?.IsAbnormal === 'L' || item?.IsAbnormal === 'P'
                                                                ? `<b><u>${item?.Result}</u></b>`
                                                                : item?.Result}`,
                                                        }}
                                                        style={{ fontSize: '9pt' }}
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    }
                                </React.Fragment>
                            )))}
                    </table>

                </Tr>
                <Tr colSpan={4}>
                    <table style={{ marginTop: '4px', width: '100%' }}>
                        {data && data.length > 0 && data.map((item, index) => (

                            (!(item.NAME.split("- (")[0].includes("<font>") && item.InvestigationID == 8876)) && (
                                <React.Fragment key={index}>
                                    {!(item.NAME == 'INTERNAL LAB NO.' || item.NAME == 'SAMPLE TYPE'
                                        || item.NAME == 'KARYOTYPE RESULT' || item.NAME == 'INTERPRETATION'
                                        || item.NAME == 'COMMENTS' || item.NAME == 'RECOMMENDATION(S)') &&
                                        <tr className="d-flex" style={{ fontSize: '9pt' }}>
                                            <td style={{ width: '33%' }}>
                                                <div className="d-flex" style={{ border: 'none', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '5pt' }}>

                                                    <div style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html: `${item?.NAME?.split('- (')[0].indexOf('<font') >= 0 ? item?.NAME?.split('- (')[0] : `<b><FONT SIZE=2>${item?.NAME?.split('- (')[0]}</FONT></b>`}
                                ${item?.MethodName && item?.MethodName !== '' ? '<br>' : ''}
                                ${item?.MethodName && item?.MethodName !== '' ? '/' : ''}
                                ${item?.MethodName || ''}
                                ${item?.IsRejected === 'Y' ? `<br>* Result Invalidated <br>${item?.Description}` : ''}`,
                                                        }}
                                                        style={{ fontSize: '9pt', textWrap: 'nowrap' }}
                                                    />
                                                </div>
                                            </td>
                                            <td style={{ width: '67%' }}>
                                                <div style={{ border: 'none', paddingLeft: "26px", paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '5pt' }}>
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html: `${item?.IsAbnormal === 'A' || item?.IsAbnormal === 'L' || item?.IsAbnormal === 'P'
                                                                ? `<b><u>${item?.Result}</u></b>`
                                                                : item?.Result}`,
                                                        }}
                                                        style={{ fontSize: '9pt' }}
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    }
                                </React.Fragment>
                            )))}
                    </table>

                </Tr>
                {/* Medical Remarks Section */}
                <tr>
                    <td colSpan={4} style={{padding:'0'}}>
                {data && data.length > 0 && data.map((item, index) => {
                    const isMedicalRemarksNotEmpty = item?.MedicalRemarks && item.MedicalRemarks.trim() !== "";
                    return isMedicalRemarksNotEmpty ? (
                        <table>
                        <tr style={{ height: '0.03125in' }} key={index}>
                            <td style={{ border: 'none', padding: '2pt', fontSize: '9pt', width: "0.24447in"  }}></td>
                            <td colSpan="4" style={{ border: 'none', fontSize: '9pt' }}>
                                {item?.MedicalRemarks !== undefined &&
                                <>
                                    <div style={{paddingTop:'5pt', paddingBottom:'5pt'}}
                                        dangerouslySetInnerHTML={{
                                            __html: `Medical Remarks : ${item.MedicalRemarks}`
                                        }}
                                    />
                                    </>
                                    }
                            </td>
                            {/* <td style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}></td> */}
                            {/* <td style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}></td> */}
                        </tr></table>
                    ) : null;
                })}
                </td>
                </tr>


                {/* Instrument Name Section */}
                {testDeviceName && testDeviceName.length > 0 && testDeviceName.map((item, index) => {
                    // Check if the current row is not the last row
                    const isNotLastRow = index < data.length - 1;

                    // Check if InstrumentName is either null, empty, or consists of whitespace
                    const isInstrumentNameEmpty = !item?.instrumentName?.trim();

                    // Determine whether to show the row
                    const shouldShowRow = isNotLastRow || isInstrumentNameEmpty;

                    // Render the row based on the condition
                    return shouldShowRow ? (
                        <tr style={{ height: '0.03125in' }} key={index}>
                            {/* Example Cell */}
                            <td style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}>
                                {/* Render something here if needed */}
                            </td>

                            {/* Example Instrument NAME Cell */}
                            <td
                                colSpan="4"
                                style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}
                            >
                                <div
                                    dangerouslySetInnerHTML={{
                                        __html: `Instrument Name : * Test done on ${item?.InstrumentName || ''}`
                                    }}
                                />
                            </td>

                            {/* Additional Empty Cells */}
                            <td style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}></td>
                            <td style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}></td>
                            <td style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}></td>
                        </tr>
                    ) : null;
                })}



                {/* Tabular Interpretation Multi column Row */}
                {data && data.length > 0 && data.map((item, index) =>
                    item.Notes?.trim() === "" ? null : (
                        <>
                            <TabluarInterpretationMultiColumnNew colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.invId === item.InvestigationID))} />

                        </>))}


                {/* Max(AuthorizerQualification) Row */}
                {false && (
                    <>
                        {data && data.length > 0 && data.map((item, index) =>
                            <tr key={index}>
                                <td style={{
                                    border: 'none',
                                    padding: '2pt',
                                    fontSize: '9pt'
                                }}>
                                    {/* Textbox29 - Empty Value */}
                                    <div style={{
                                        border: 'none',
                                        padding: '2pt',
                                        fontSize: '9pt'
                                    }}>
                                        {/* Empty */}
                                    </div>
                                </td>
                                <td style={{
                                    border: 'none',
                                    padding: '2pt',
                                    fontSize: '9pt'
                                }}>
                                    {/* Textbox60 - Empty Value */}
                                    <div style={{
                                        border: 'none',
                                        padding: '2pt',
                                        fontSize: '9pt'
                                    }}>
                                        {/* Empty */}
                                    </div>
                                </td>
                                <td style={{
                                    border: 'none',
                                    padding: '2pt',
                                    fontSize: '9pt'
                                }}>
                                    {/* Textbox61 - Maximum Authorizer Qualification */}
                                    <div style={{
                                        border: 'none',
                                        padding: '2pt',
                                        fontSize: '9pt'
                                    }}>
                                        {item?.AuthorizerQualification ?
                                            item?.AuthorizerQualification :
                                            ''}
                                    </div>
                                </td>
                                <td style={{
                                    border: 'none',
                                    padding: '2pt',
                                    fontFamily: 'Tahoma',
                                    fontSize: '9pt'
                                }}>
                                    {/* Textbox62 - Maximum Authorizer Name */}
                                    <div style={{
                                        border: 'none',
                                        padding: '2pt',
                                        fontFamily: 'Tahoma',
                                        fontSize: '9pt'
                                    }}>
                                        {item?.AuthorizerName ?
                                            item?.AuthorizerName :
                                            ''}
                                    </div>
                                </td>
                                <td style={{
                                    border: 'none',
                                    padding: '2pt',
                                    fontFamily: 'Tahoma',
                                    fontSize: '9pt'
                                }}>
                                    {/* ApprovedBy - Maximum Authorized By */}
                                    <div style={{
                                        border: 'none',
                                        padding: '2pt',
                                        fontFamily: 'Tahoma',
                                        fontSize: '9pt'
                                    }}>
                                        {item?.AuthorizedBy ?
                                            item?.AuthorizedBy :
                                            ''}
                                    </div>
                                </td>
                            </tr>)}</>)}

                {/* Last(ApproverQualification) Row */}
                {false && (
                    <>
                        {data && data.length > 0 &&
                            <tr style={{ height: '0.03125in' }} >
                                <td style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}>
                                    {/* Textbox30 - Empty Value */}
                                    <div style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}>
                                        {/* Empty */}
                                    </div>
                                </td>
                                <td style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}>
                                    {/* Textbox4 - Empty Value */}
                                    <div style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}>
                                        {/* Empty */}
                                    </div>
                                </td>
                                <td style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}>
                                    {/* Textbox9 - Last Approver Qualification */}
                                    <div
                                        style={{ border: 'none', padding: '2pt', fontSize: '9pt' }}
                                        dangerouslySetInnerHTML={{
                                            __html: data[0]?.ApproverQualification
                                                ? data[0].ApproverQualification
                                                : ''
                                        }}
                                    />
                                </td>
                                <td style={{ border: 'none', padding: '2pt', fontFamily: 'Tahoma', fontSize: '9pt' }}>
                                    {/* Textbox10 - Last Approver Name */}
                                    <div
                                        style={{ border: 'none', padding: '2pt', fontFamily: 'Tahoma', fontSize: '9pt' }}
                                        dangerouslySetInnerHTML={{
                                            __html: data[0]?.ApproverName
                                                ? data[0].ApproverName
                                                : ''
                                        }}
                                    />
                                </td>
                                <td style={{ border: 'none', padding: '2pt', fontFamily: 'Tahoma', fontSize: '9pt' }}>
                                    {/* Textbox11 - Max Approved By */}
                                    <div
                                        style={{ border: 'none', padding: '2pt', fontFamily: 'Tahoma', fontSize: '9pt' }}
                                        dangerouslySetInnerHTML={{
                                            __html: data[0]?.ApprovedBy
                                                ? data[0].ApprovedBy
                                                : ''
                                        }}
                                    />
                                </td>
                            </tr>}</>)}

                {/* Interpretation Row */}
                {imgsForInterpretation && imgsForInterpretation.length > 0 &&
                    <tr style={{ height: '0.03125in', fontSize: "10pt",fontFamily:'Arial' }} >
                        {/* First Cell with Interpretation */}
                        <td colSpan="4" style={{ border: 'none', paddingLeft: '26px', }}>
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: imgsForInterpretation[0]?.Interpretation || '',
                                }}
                                style={{ textAlign: 'Left', }}
                            />
                        </td>

                        {/* Empty Cells */}
                        <td style={{ border: 'none', padding: '2pt' }}></td>
                        <td style={{ border: 'none', padding: '2pt' }}></td>
                    </tr>}
            </Page>

            {/* ChromosomsubreportOldData */}
            {imgsForChromosoms && imgsForChromosoms.length > 0 && 
            <Page templateId={29} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {imgsForChromosoms && imgsForChromosoms.length > 0 && imgsForChromosoms.some(item => item.OutputInvestigationCode !== "STONE") && (
                    <tr>
                        <td colSpan={4}>
                            <span
                                style={{
                                    fontSize: '11pt',
                                    fontWeight: 'bold',
                                    display: 'block',
                                    textAlign: 'center'
                                }}
                            >
                                REPORT OF KARYOTYPE ANALYSIS
                            </span>
                        </td>
                    </tr>
                )}
                <tr style={{ height: '4.50152in' }}>
                    <td colSpan={4} style={{ textAlign: 'center', verticalAlign: 'middle', border: 'none' }}>
                        {imgsForInterpretation && imgsForChromosoms?.length > 0 && (

                            imgsForChromosoms.map((item, index) => (
                                <div key={index} style={{ textAlign: 'left' }}>
                                    <img
                                        src={`data:image/jpeg;base64,${item.ImageSource}`}
                                        width={660}
                                        height={400}
                                        alt={`Chromosome ${index + 1}`}
                                    />
                                </div>
                            ))
                        )}
                    </td>
                </tr>

                {imgsForChromosoms[0]?.OutputInvestigationCode != "STONE" && (
                    <tr >
                        <td className="d-flex"
                            colSpan={4}
                            style={{
                                // padding: '0.5pt',
                                // border: 'solid',
                                textAlign: 'center',
                                verticalAlign: 'middle',
                                borderColor: 'white'
                            }}
                        >
                            <div
                                className="d-flex"
                                style={{
                                    width: '4.64583in',
                                    zIndex: 2,
                                    borderColor: 'white',
                                    borderStyle: 'none',
                                    alignItems: 'center'
                                    , paddingLeft: '26px'
                                }}
                            >
                                {/* Table structure */}
                                <table>
                                    <colgroup>
                                        <col style={{ width: '1.79861in' }} />
                                        <col style={{ width: '0.07986in' }} />
                                        <col style={{ width: '2.76736in' }} />
                                    </colgroup>
                                    <tbody style={{ height: 'fit-content' }}>
                                        {invValKaryoType.length > 0 && invValKaryoType.map((item, index) =>

                                            <tr key={index}>
                                                {/* Cell 1 */}
                                                <td style={{ border: 'none', borderColor: 'LightGrey', textAlign: 'left' }}>
                                                    <strong>{item.Name}</strong>
                                                </td>
                                                {/* Cell 2 */}
                                                <td style={{ border: 'none', borderColor: 'LightGrey' }}>
                                                    <strong>:</strong>
                                                </td>
                                                {/* Cell 3 */}
                                                <td style={{ border: 'none', borderColor: 'LightGrey', textAlign: 'left' }}>
                                                    <strong>{item.Result}</strong>
                                                </td>
                                            </tr>)}
                                    </tbody>
                                </table>
                            </div>

                            {/* Conditional visibility based on OutputInvestigationCode */}
                            <div
                                style={{

                                    height: '1.7in',
                                    width: '1.7in',
                                    zIndex: 1,
                                    borderColor: 'white',
                                    // borderStyle: 'none',
                                    color: 'white',
                                    border:'1px solid black', padding:'3px'
                                }}
                            >
                                {imgsForChromosoms && imgsForChromosoms.length > 0 && imgsForChromosoms.map((item, index) =>
                                    <table key={index} style={{height:'100%'}}>
                                        <colgroup>
                                            <col style={{ width: '1.7in' , height:'1.7in'}} />
                                        </colgroup>
                                        <tbody>
                                            <tr style={{}}>
                                                <td
                                                    style={{
                                                        // border: '1px solid black',
                                                        paddingLeft: '0.5pt',
                                                        paddingRight: '0.5pt',
                                                        paddingTop: '0.5pt',
                                                        paddingBottom: '0.5pt'
                                                    }}
                                                >
                                                    <img
                                                        src={`data:image/jpeg;base64,${item.ImageSource}`}
                                                        alt="Image5"
                                                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                                    />
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>)}

                            </div>

                        </td>
                    </tr>
                )
                }

                {/* {imgsForChromosoms && imgsForChromosoms.length > 0 && imgsForChromosoms.some(item => item.OutputInvestigationCode !== "STONE") && (
                    <>
                        {invValKaryoType && invValKaryoType.length > 0 && invValKaryoType.map((item, index) => (
                            item.OutputInvestigationCode  !== "STONE" && (
                                <tr key={index} style={{ height: '0.30208in' }}>
                                    <td
                                        style={{
                                            padding: '2pt',
                                            border: 'none',
                                            borderColor: 'LightGrey',
                                            textAlign: 'left',
                                            verticalAlign: 'middle'
                                        }}
                                    >
                                        <span style={{ fontWeight: 'bold' }}>{item.NAME}</span>
                                    </td>
                                    <td
                                        style={{
                                            padding: '2pt',
                                            border: 'none',
                                            borderColor: 'LightGrey',
                                            textAlign: 'left',
                                            verticalAlign: 'middle'
                                        }}
                                    >
                                        <span style={{ fontWeight: 'bold' }}>:</span>
                                    </td>
                                    <td
                                        style={{
                                            padding: '2pt',
                                            border: 'none',
                                            borderColor: 'LightGrey',
                                            textAlign: 'left',
                                            verticalAlign: 'middle'
                                        }}
                                    >
                                        <span style={{ fontWeight: 'bold' }}>{item.Result}</span>
                                    </td>
                                </tr>
                            )
                        ))}
                    </>
                )} */}



                {imgsForChromosoms && imgsForChromosoms.length > 0 && imgsForChromosoms.some(item => item.OutputInvestigationCode !== "STONE") && (
                    <tr>
                        <td colSpan={4}>
                            <p
                                style={{
                                    fontFamily: 'Tahoma',
                                    fontSize: '9pt',
                                    margin: 0, // To remove default margin from <p> tag
                                    lineHeight: '1.3', // Adjust line height for better readability
                                    paddingLeft: '26px',
                                    paddingTop:'4px'
                                }}
                            >
                                Note: Results are interpreted on the basis of all metaphases analyzed. This Karyotype is only a representation.
                            </p>
                        </td>
                    </tr>
                )}

            </Page>}

            {/* Chromosomsubreport */}
            {imgsforchromosomsGenPattern && imgsforchromosomsGenPattern.length > 0 && (

                <Page templateId={29} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                    <tr>
                        <td colSpan={4}>
                            <span
                                style={{
                                    fontSize: '11pt',
                                    fontWeight: 'bold',
                                    display: 'block',
                                    textAlign: 'center'
                                }}
                            >
                                REPORT OF KARYOTYPE ANALYSIS
                            </span>
                        </td>
                    </tr>




                    <tr style={{ height: '4.125in' }}>
                        <td
                            colSpan={4}
                            style={{
                                paddingTop: '5pt',
                                border: 'none', // Mimics the Border Style of None
                                textAlign: 'center',
                                verticalAlign: 'middle',
                                boxSizing: 'border-box'
                            }}
                        >
                            {imgsforchromosomsGenPattern && imgsforchromosomsGenPattern.length > 0 && (
                                imgsforchromosomsGenPattern.map((item, index) =>
                                    item?.ImageSource ? (
                                        <img
                                            key={index}
                                            src={`data:image/jpeg;base64,${item.ImageSource}`}
                                            alt={`Image ${index}`}
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    ) : null
                                )
                            )}
                        </td>

                    </tr>

                    {imgsforchromosomsGenPattern && imgsforchromosomsGenPattern.length > 0 && imgsforchromosomsGenPattern.map((item, index) =>
                        <tr style={{ height: '0.09577in' }} key={index}>
                            <td
                                style={{
                                    padding: '2pt',
                                    border: 'none',
                                    textAlign: 'left',
                                    verticalAlign: 'middle',
                                    display: item && item?.FilePath % 2 !== 0 ? 'none' : 'table-cell'
                                }}
                            >
                                <span style={{ fontFamily: 'Tahoma', fontSize: '9pt' }}>
                                    {item && item?.ResultType && item.ResultType.includes('^')
                                        ? item?.ResultType.slice(0, item?.ResultType.indexOf('^')).replace('^', '')
                                        : ''
                                    }
                                </span>
                            </td>
                            <td
                                style={{
                                    padding: '2pt',
                                    border: 'none',
                                    textAlign: 'left',
                                    verticalAlign: 'middle',
                                    display: item && item?.FilePath % 2 !== 0 ? 'none' : 'table-cell'
                                }}
                            >
                                <span style={{ fontFamily: 'Tahoma', fontSize: '9pt' }}>
                                    {item && item?.ResultValue && item?.ResultValue.includes('^')
                                        ? item?.ResultValue.slice(0, item?.ResultValue.indexOf('^')).replace('^', '')
                                        : ''
                                    }
                                </span>
                            </td>
                            <td
                                style={{
                                    padding: '2pt',
                                    border: 'none',
                                    textAlign: 'left',
                                    verticalAlign: 'middle',
                                    display: item && item.FilePath % 2 !== 0 ? 'none' : 'table-cell'
                                }}
                            >
                                <span style={{ fontFamily: 'Tahoma', fontSize: '9pt' }}>
                                    {item && item.ResultType && item.ResultType.includes('^')
                                        ? item.ResultType.slice(item.ResultType.indexOf('^') + 1).replace('^', '')
                                        : ''
                                    }
                                </span>
                            </td>
                            <td
                                style={{
                                    padding: '2pt',
                                    border: 'none',
                                    textAlign: 'left',
                                    verticalAlign: 'middle',
                                    display: item && item.FilePath % 2 !== 0 ? 'none' : 'table-cell'
                                }}
                            >
                                <span style={{ fontFamily: 'Tahoma', fontSize: '9pt' }}>
                                    {item && item.ResultValue && item.ResultValue.includes('^')
                                        ? item.ResultValue.slice(item.ResultValue.indexOf('^') + 1).replace('^', '')
                                        : ''
                                    }
                                </span>
                            </td>
                        </tr>)}


                    <tr className="tr">
                        <td className="p-0" colSpan={4}>
                            <div className="d-flex justify-content-between">
                                <div className="col-8">
                                    {imgsforchromosomsGenPattern && imgsforchromosomsGenPattern.length > 0 &&
                                        <>
                                            <div className="d-flex">
                                                {imgsforchromosomsGenPattern[0].ResultType1 !== "" &&
                                                    <p>{imgsforchromosomsGenPattern[0].ResultType1}</p>}
                                                {imgsforchromosomsGenPattern[0].ResultValue1 !== "" &&
                                                    <p>{invValKaryoType[0].ResultValue1}</p>}</div>
                                            <div className="d-flex">
                                                {imgsforchromosomsGenPattern[0].ResultType2 !== "" &&
                                                    <p>{imgsforchromosomsGenPattern[0].ResultType2}</p>}
                                                {imgsforchromosomsGenPattern[0].ResultValue2 !== "" &&
                                                    <p>{invValKaryoType[0].ResultValue2}</p>}</div>
                                        </>
                                    }
                                </div>
                                <div className="col-4">
                                    {imgsforchromosomsGenPattern && imgsforchromosomsGenPattern.length > 0 && imgsforchromosomsGenPattern[0]?.ImageSource &&
                                        <Image src={`data:image/jpeg;base64,${imgsforchromosomsGenPattern[0].ImageSource}`} width={200} height={200} alt="" />
                                    }
                                </div>
                            </div>
                        </td>

                    </tr>

                    <tr>
                        <td colSpan={4}>
                            <p
                                style={{
                                    fontFamily: 'Tahoma',
                                    fontSize: '9pt',
                                    margin: 0, // Remove default margin
                                    lineHeight: '1.2' // Adjust line height for better readability
                                }}
                            >
                                Note: Results are interpreted on basis of all metaphases analyzed. This Karyotype is only a representation
                            </p>
                        </td>
                    </tr>
                </Page>)}
        </>
    );
};

export default Template29;


export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes ,templateId} = context.query
        const [patientDetails, barcode] = await Promise.all([ 
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            let [
                data,
                testDeviceName,
                imgsForChromosoms,
                invValKaryoType,
                imgsForKaryotype,
                imgsforchromosomsGenPattern,
                groupNameForFish,
                imgsForInterpretation,
                ...imageSourceResponses
            ] = await Promise.all([
                getInvestigationValuesReportForGeneticsDataset1(pVisitId, orgId, templateId, accession()),
                getTestDeviceNameForReport(pVisitId, orgId, templateId, accession()),
                getImgsForChromosoms(pVisitId, orgId, templateId, accession()),
                getInvValuesForKaryotype(pVisitId, orgId, templateId, accession()),
                getImgsForKaryotypeChromosoms(pVisitId, orgId, templateId, accession()),
                getImagesforChromosomsGeneralPattern(pVisitId, orgId, templateId, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()),
                getImgsForInterpretation(pVisitId, orgId, templateId, accession()),
                ...imageSourcePromises
            ]);
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 29), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat()
            let stationaryValue = stationary !== undefined && stationary != null ? stationary : false
            let image = handleImage(stationary, orgs)
            let grouped = imgsForChromosoms.reduce((acc, item) => {
                const key = `${item.ImageID}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            imgsForChromosoms = Object.values(grouped).flat().sort((a) => {
                if (a.ImageID) {
                    return a.ImageID;
                }
            })
            let groupe2 = imgsforchromosomsGenPattern.reduce((acc, item) => {
                const key = `${item.id}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            imgsforchromosomsGenPattern = Object.values(groupe2).flat().sort((a) => {
                if (a.id) {
                    return a.id;
                }
            })
            let grouped3 = data.reduce((acc, item) => {
                const key = `${item.ParentPageNumber}-${item.ChildPageNumber}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            data = Object.values(grouped3).flat().sort((a, b) => {
                if (a.ParentPageNumber === b.ChildPageNumber) {
                    return a.ParentPageNumber - b.ChildPageNumber;
                }
            })
            return {
                props: { reportTemplate, imgsForInterpretation, pVisitId, testDeviceName, imgsForChromosoms,orgId, patientDetails, groupNameForFish,  barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false, invValKaryoType, imgsForKaryotype, imgsforchromosomsGenPattern },
            };
        } else {
            return {
                props: { reportTemplate :[], imgsForInterpretation :[], pVisitId: null, testDeviceName:[], imgsForChromosoms:[], orgId:null, patientDetails:[], groupNameForFish:[], barcode:[], data:[], accessionNumbers:'', imageSource:[], interpretationList:[], draftStatus:[], orgs:[], pendingList:[], nablData:[], image: "", stationary: false,  invValKaryoType:[], imgsForKaryotype:[], imgsforchromosomsGenPattern:[] },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate :[], imgsForInterpretation :[], pVisitId: null, testDeviceName:[], imgsForChromosoms:[], orgId:null, patientDetails:[], groupNameForFish:[], barcode:[], data:[], accessionNumbers:'', imageSource:[], interpretationList:[], draftStatus:[], orgs:[], pendingList:[], nablData:[], image: "", stationary: false,  invValKaryoType:[], imgsForKaryotype:[], imgsforchromosomsGenPattern:[] },
        };
    }
}
