import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getCommonGroupNameForFish, getMethodNameandSample } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { getRandDReportvalues } from "@/services/template31-services"
import { getFishReportResults, getprobeResultS4 } from "@/services/template231-service"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
/**
 * 
 * template No   : 231
 * template name : GeneticsFishValuesReportApp_A0134
 * 
 */

// 67260957
export default function Template231({ fishReportResults, pVisitId, patientDetails, barcode, imageSource, draftStatus, orgs, nablData, image, stationary, groupNameForFish, probeResultS4 }) {
    return (
        <>

            <Page templateId={231} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>

                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) => (
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt', border: 'none', fontSize: "10pt", textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'center', paddingLeft: '50pt'
                        }} colSpan={12} className="d-flex">
                            <div style={{ width: "0.24447in" }}>
                                <Nabl item={item} /> </div>
                            <div style={{ zIndex: 12, width: '5.3068in', padding: '2pt', border: 'none', textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'center', paddingLeft: '50pt' }}>
                                <p style={{ color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none', margin: 0 }}>
                                    {item.NAME}
                                </p>
                            </div>
                        </td>
                    </tr>
                ))}
                {fishReportResults && fishReportResults.length > 0 && (
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '35px' }}>
                            <table style={{ width: '95%', border: 'none', height: '0.26in', paddingTop: '2pt', paddingBottom: '20pt', marginTop: '20px', marginBottom: '20px' }}>
                                <tbody>
                                    {fishReportResults.map((item, index) => (
                                        !(item.Name === "RESULTS" || item.Name === "INTERPRETATION" || item.Name === "FISH RECOMMENDATION(S)") ? (
                                            <tr key={index} style={{ height: '0.26in', fontSize: "10pt" }}>
                                                <td style={{ width: "0.24447in", border: 'none', padding: '2pt', textAlign: 'center' }}>
                                                    <Nabl item={item} />
                                                </td>
                                                <td style={{ padding: '2pt', textAlign: 'left', fontSize: '10pt', width: '37%' ,verticalAlign:'unset'}}>
                                                    <strong>{item.Name}</strong>
                                                </td>
                                                <td style={{ padding: '2pt', textAlign: 'left', fontSize: '10pt' }}>
                                                    <span className={'d-flex'}><p>: </p> <p style={{ paddingLeft: '2px', width: '90%' }} dangerouslySetInnerHTML={{ __html: `${item.Value}` }}></p></span >
                                                </td>
                                            </tr>
                                        ) : null
                                    ))}
                                </tbody>
                            </table>
                        </td>
                    </tr>
                )}


                {probeResultS4 && probeResultS4.length > 0 &&
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: "26px", fontSize: "10pt" }}>
                            <div style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }} >
                                <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                    RESULTS
                                </p>
                            </div>

                        </td>
                    </tr>
                }
                <tr>
                    <td colSpan={6} style={{ paddingLeft: '26px' }}>
                        <table style={{ width: '95%' }}>
                            {probeResultS4 && probeResultS4.length > 0 && probeResultS4.map((item, index) =>
                                <tr style={{ fontSize: "10pt" }} key={index}>
                                    <td style={{
                                        padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "10pt", border: '1px solid #C0C0C0'
                                    }} colSpan={3} className="d-flex">
                                        <div style={{ zIndex: 10, left: '0.33325in', padding: '0pt 2pt', border: 'none', alignItems: 'center' }}>
                                            <p className="no-margin" style={{ fontWeight: 'bold', width: '110%' }}>
                                                Probe Name :
                                            </p>
                                        </div>

                                        <div style={{ zIndex: 12, padding: ' 0pt 2pt', border: 'none' }}>
                                            <p className="no-margin" style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none', marginBottom: '0px !important' }}>
                                                {item.ProbeName}
                                            </p>
                                        </div>
                                    </td>
                                </tr>)}
                        </table>
                    </td>
                </tr>


                <tr>
                    <td colSpan={6} style={{ paddingLeft: '26px' }}>
                        <table style={{ width: '95%' }}>
                            {probeResultS4 && probeResultS4.length > 0 && probeResultS4.map((item, index) =>
                                <tr style={{ fontSize: "10pt" }} key={index} >
                                    <td style={{ padding: '2pt', border: 'none', fontWeight: 'normal', fontSize: "10pt", paddingRight: "15px", border: '1px solid #C0C0C0' }} colSpan={4} className="d-flex">

                                        <div style={{ zIndex: 12, left: '2.57325in', padding: '2pt', border: 'none' }}>
                                            <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                                {item.Description}
                                            </p>
                                        </div>
                                    </td>
                                </tr>)}
                        </table>
                    </td>
                </tr>

                {probeResultS4 && probeResultS4.length > 0 && probeResultS4.map((item, index) =>

                    <tr key={index}>
                        <td colSpan={4} style={{ paddingLeft: '26px' }}>
                            <table style={{ width: '95%' }}>
                                <tr style={{}} key={index}>
                                    <td style={{ padding: '2pt', fontSize: '10pt', border: '1.5px solid', }}>
                                        ALK BA signal pattern on
                                        50 interphase cells
                                    </td>
                                    <td style={{ padding: '2pt', fontSize: '10pt', border: '1.5px solid', }}>
                                        NO.OF CELLS
                                    </td>
                                    <td style={{ padding: '2pt', fontSize: '10pt', border: '1.5px solid', }}>
                                        RESULT TYPE
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '2pt', fontSize: '10pt', border: '1.5px solid', }}>
                                        {item.SignalPattern}
                                    </td>
                                    <td style={{ padding: '2pt', fontSize: '10pt', border: '1.5px solid', }}>
                                        {item.ResultantNoofcells}
                                    </td>
                                    <td style={{ padding: '2pt', fontSize: '10pt', border: '1.5px solid', }}>
                                        {item.ResultType}
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                )}
                {/* {probeResultS4 && probeResultS4.length > 0 && probeResultS4.map((item, index) =>
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                            <div style={{ zIndex: 10, left: '0.33325in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    Probe Name
                                </p>
                            </div>
                            <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                    :
                                </p>
                            </div>
                            <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.ProbeName}
                                </p>
                            </div>
                        </td>
                    </tr>)} */}

                {/* {probeResultS4 && probeResultS4.length > 0 && probeResultS4.map((item, index) =>

                    <tr key={index}>
                        <td colSpan={4} style={{ paddingLeft: '26px' }}>
                            <table>
                                <tr style={{ height: '0.26929in' }} key={index}>
                                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', width: '13%' }}>
                                        ALK BA signal pattern on
                                        50 interphase cells
                                    </td>
                                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', width: '13%' }}>
                                        NO.OF CELLS
                                    </td>
                                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', width: '13%' }}>
                                        RESULT TYPE
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', width: '13%' }}>
                                        {item.SignalPattern}
                                    </td>
                                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', width: '13%' }}>
                                        {item.ResultantNoofcells}
                                    </td>
                                    <td style={{ padding: '2pt', fontSize: '9pt', border: '1px solid', width: '13%' }}>
                                        {item.ResultType}
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                )} */}
                {probeResultS4 && probeResultS4.length > 0 &&
                    <tr >
                        <td colSpan={4} style={{ paddingLeft: "26px", fontSize: "10pt" }}>
                            <div style={{ paddingLeft: '2pt', paddingRight: '2pt', border: 'none' }} >
                                <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none', marginTop: '16px' }}>
                                    <u>FISH IMAGE</u>
                                </p>
                            </div>

                        </td>
                    </tr>
                }

                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px' }}>
                        {probeResultS4 && probeResultS4.length > 0 && (
                            <table style={{ border: '1.5px solid black', width: '95%' }}>
                                <tbody>
                                    {probeResultS4.map((item, index) => (
                                        <tr style={{ fontSize: "10pt" }} key={index}>
                                            <td
                                                style={{
                                                    padding: '2pt',
                                                    fontWeight: 'normal',
                                                    fontSize: "10pt",
                                                    paddingLeft: "18px",
                                                    textAlign: "left",
                                                }}
                                            >
                                                <img
                                                    src={
                                                        item.ImageSource.startsWith("data:") || item.ImageSource.startsWith("http")
                                                            ? item.ImageSource
                                                            : `data:image/jpeg;base64,${item.ImageSource}`
                                                    }
                                                    alt="Image"
                                                    style={{
                                                        width: '150px',
                                                        height: '100px',
                                                        objectFit: 'cover',
                                                        marginTop: '12px',
                                                        marginBottom: '12px',
                                                    }}
                                                />
                                            </td>
                                            <td
                                                style={{
                                                    padding: '2pt',
                                                    fontWeight: 'normal',
                                                    fontSize: "10pt",
                                                    paddingLeft: "10px",
                                                    verticalAlign: "middle",
                                                }}
                                            >
                                                {item.Results}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </td>
                </tr>

                {probeResultS4 && probeResultS4.length > 0 && probeResultS4.map((item, index) =>
                    <tr style={{ fontSize: "8pt" }} key={index} >
                        <td style={{ padding: '2pt', border: 'none', fontWeight: 'normal', fontSize: "8pt", paddingLeft: "26px" }} colSpan={4} className="d-flex">

                            <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.SPLegend}
                                </p>
                            </div>
                        </td>
                    </tr>)}

                {fishReportResults && fishReportResults.length > 0 && (
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '55px' }}>
                            {/* <table style={{ width: '85%', border: 'none', height: '0.26in', paddingTop: '2pt', whiteSpace: 'nowrap' }}> */}
                            <table style={{ width: '95%', border: 'none', height: '0.26in', paddingTop: '2pt', paddingBottom: '20pt', marginTop: '20px', marginBottom: '20px' }}>
                                <tbody>
                                    {fishReportResults.map((item, index) => (
                                        (item.Name === "INTERPRETATION" || item.Name === "FISH RECOMMENDATION(S)") ? (
                                            <tr key={index} style={{ height: '0.26in', fontSize: "10pt" }}>
                                                <td style={{ border: 'none', padding: '2pt', textAlign: 'center' }}>
                                                    <Nabl item={item} />
                                                </td>
                                                <td style={{ padding: '2pt', textAlign: 'left', fontSize: '10pt', width: '37%',verticalAlign:'unset' }}>
                                                    <strong>{item.Name}</strong>
                                                </td>
                                                <td style={{ padding: '2pt', textAlign: 'left', fontSize: '10pt',paddingLeft:'9px' }}>
                                                    {/* <p dangerouslySetInnerHTML={{ __html: `: ${item.Value}` }}></p> */}
                                                    <span className={'d-flex'}><p>: </p> <p style={{ paddingLeft: '2px', width: '90%' }} dangerouslySetInnerHTML={{ __html: `${item.Value}` }}></p></span >
                                                </td>
                                            </tr>
                                        ) : null
                                    ))}
                                </tbody>
                            </table>
                        </td>
                    </tr>
                )}
                {/* {fishReportResults && fishReportResults.length > 0 && (
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '35px' }}>
                            <table style={{ width: '95%', border: 'none', height: '0.26in', paddingTop: '2pt', paddingBottom: '20pt', marginTop: '20px', marginBottom: '20px' }}>
                                <tbody>
                                    {fishReportResults.map((item, index) => (
                                        (item.Name === "INTERPRETATION" || item.Name === "FISH RECOMMENDATION(S)") ? (
                                            <tr key={index} style={{ height: '0.26in', fontSize: "10pt" }}>
                                                <td style={{ width: "0.24447in", border: 'none', padding: '2pt', textAlign: 'center' }}>
                                                    <Nabl item={item} />
                                                </td>
                                                <td style={{ padding: '2pt', textAlign: 'left', fontSize: '10pt', minWidth: '13rem' }}>
                                                    <strong>{item.Name}</strong>
                                                </td>
                                                <td style={{ padding: '2pt', textAlign: 'left', fontSize: '10pt' }}>
                                                    <span className={'d-flex'}><p>: </p> <p style={{ paddingLeft: '2px', width: '90%' }} dangerouslySetInnerHTML={{ __html: `${item.Value}` }}></p></span >
                                                </td>
                                            </tr>
                                        ) : null
                                    ))}
                                </tbody>
                            </table>
                        </td>
                    </tr>
                )} */}
                <tr>
                    <td style={{ paddingLeft: '26px' }}>
                        {fishReportResults && fishReportResults.length > 0 &&
                            <table style={{ width: '100%', whiteSpace: 'nowrap' }}>
                                <tbody>
                                    {fishReportResults.map((item, index) => (
                                        (item.InterPretation || item.InterPretation === "") &&
                                        <tr key={index} style={{ fontSize: "10pt" }}>
                                            <td style={{ border: 'none', padding: '2pt', paddingRight: '5px' }}>
                                                <div style={{ width: "0.24447in", paddingRight: '5px' }}>
                                                    <Nabl item={item} />
                                                </div>
                                            </td>
                                            <td style={{ border: 'none', padding: '2pt', paddingRight: '5px' }}>
                                                <div dangerouslySetInnerHTML={{ __html: `${item.InterPretation ? item.InterPretation.trim() : ""}` }} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        }
                    </td>
                </tr>

            </Page>
        </>
    )
}
export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId),
        ]);
        let reportTemplate = []
        let TEMPLATE_ID = templateId;
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [fishReportResults, probeResultS4, randDReportValues, groupNameForFish, methodNameAndSample, ...imageSourceResponses] = await Promise.all([
                getFishReportResults(pVisitId, orgId, TEMPLATE_ID, accession()),
                getprobeResultS4(pVisitId, orgId, TEMPLATE_ID, accession()),
                getRandDReportvalues(pVisitId, orgId, TEMPLATE_ID, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getMethodNameandSample(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = randDReportValues.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 4),
                getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = []
            let image = handleImage(stationary, orgs)

            return {
                props: { fishReportResults, probeResultS4, reportTemplate, randDReportValues, pVisitId, orgId, patientDetails, barcode, groupNameForFish, methodNameAndSample, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { fishReportResults: [], probeResultS4: [], reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { fishReportResults: [], probeResultS4: [], reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}