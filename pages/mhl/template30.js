import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiography, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getImagesforChromosomsGeneralPattern, getImgsForChromosoms, getImgsForInterpretation, getImgsForKaryotypeChromosoms, getInvestigationValuesReportForGeneticsDataset1, getInvValuesForKaryotype, getTestDeviceNameForReport } from "@/services/template29";
import Image from "next/image";
import React from "react";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import { getFishResultsReport, getProbeResults, getprobeResultSCount, getprobeResultSValues, getprobeResultSValuesS4 } from "@/services/template30-services";
import { Nabl } from "@/components/mhl/Nabl";
import DataSeperator from "@/utils/dataSeperator";
// template No   : 30    
// template name : GeneticsFishValuesReportApp

export default function Template30({ pVisitId, orgId, patientDetails, probeResultsCount, probeResultSValuesS4, probeResultSValues, fishResultsReport, probeResults, groupNameForFish, barcode, data, imageSource, draftStatus, orgs, nablData, image, stationary }) {


    const renderXmlContent = (xmlContent) => {
        try {
            // Remove any non-XML characters that might break the parsing
            const cleanedContent = xmlContent.replace(/&nbsp;/g, ' ');
            let parser = new DOMParser();
            let xmlDoc = parser.parseFromString(cleanedContent, "text/xml");

            // Check for XML parsing errors
            if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
                throw new Error('XML Parsing Error');
            }

            // Extract table data from XML
            const tableContainer = xmlDoc.querySelector('ProbeDetails');

            if (tableContainer) {
                // Define headers and their corresponding attributes
                const headers = {
                    SignalPattern: 'Test',
                    ResultType: 'Result'
                };

                return (
                    <>
                        {/* Render XML table */}
                        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid black' }}>
                            <thead>
                                <tr>
                                    {Object.values(headers).map((header, index) => (
                                        <th key={index} style={{ border: '1px solid black', padding: '8px' }}>
                                            {header}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {Array.from(tableContainer.children).map((probe, index) => (
                                    <tr key={index}>
                                        {Object.keys(headers).map((key, i) => (
                                            <td key={i} style={{ border: '1px solid black', padding: '8px' }}>
                                                {probe.getAttribute(key)}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <br />
                        {/* Render other XML content if needed */}
                        <div>{xmlDoc.querySelector('InvestigationName')?.textContent}</div>
                        <div>{xmlDoc.querySelector('InvestigationID')?.textContent}</div>
                    </>
                );
            }
        } catch (error) {
            // XML parsing failed, treat content as plain text
        }

        // Render plain text if XML parsing fails or if content is plain text
        return <div>{xmlContent}</div>;
    };

    return (

        <>
{fishResultsReport && fishResultsReport.length > 0 &&
            <Page templateId={30} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {/* group name title */}
                    <tr style={{ fontSize: "10pt" }} className="top-header">
                    <td colSpan={4}>
                        {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                            <div key={index} className="d-flex">
                                <div className="" style={{ width: "0,24447in"}}>
                                    <Nabl item={item} />
                                </div>
                                <div key={index} className=" ps-1  col" style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                    <div className={`fw-bold`} style={{ fontFamily: "Arial", fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                </div></div>
                        )}
                    </td>
                </tr>

                <tr>
                    <td colSpan={4}>
                        <table style={{ border: "none", width: "7.17299in", height: "0.23941in", paddingTop: "2px" }}>
                            <colgroup>
                                <col style={{ width: "0.24447in" }} />
                                <col style={{ width: "2.6746in" }} />
                                <col style={{ width: "0.0973in" }} />
                                <col style={{ width: "4.15662in" }} />
                            </colgroup>
                            <tbody style={{ fontSize: "10pt" }}>
                                {fishResultsReport && fishResultsReport.length > 0 && fishResultsReport.map((item, index) =>
                                    <>
                                        {(["RESULTS", "INTERPRETATION", "FISH RECOMMENDATION(S)"].includes(item.Name))
                                            ? null : (
                                                <tr key={index} style={{ height: "0.23941in", fontSize: "10pt" }} >
                                                    <td style={{ border: "none" }} >
                                                        {item.IsNabl == 1 &&
                                                            <img
                                                                src={item.Paths}
                                                                alt=""
                                                                style={{ width: "0.24447in", height: "0.23214in", border: "none", marginTop: "0.00363in" }}
                                                            />}
                                                    </td>
                                                    <td >
                                                        <div
                                                            style={{
                                                                padding: '2pt', fontWeight: 'bold'
                                                            }}>
                                                            {item.Name}
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <div
                                                            style={{
                                                                padding: '2pt', fontWeight: 'bold'
                                                            }}>
                                                            :
                                                        </div>
                                                    </td>
                                                    <td
                                                    >
                                                        <div
                                                            style={{
                                                                padding: '2pt', textAlign: 'left', lineHeight: '16px'
                                                            }}
                                                            dangerouslySetInnerHTML={{ __html: item.Value }}
                                                        />
                                                    </td>
                                                </tr>)}


                                    </>
                                )}
                            </tbody>
                        </table>
                    </td>
                </tr>
                {probeResultSValues && probeResultSValues.length > 0 && probeResultSValues.map((item, index) =>
                    <>
                        {(item.Probeid == 1) &&
                            <>
                                {probeResultSValuesS4 && probeResultSValuesS4.length > 0 && probeResultSValuesS4.map((item, index) =>
                                    <React.Fragment key={index}>
                                        <tr>
                                            <td colSpan={4}>
                                                <div>
                                                    <div className="d-flex">
                                                        {index == 0 &&
                                                            <div className="d-flex w-100 ">

                                                                <div style={{ width: "0.24447in" }} > <Nabl item={item} /></div>
                                                                <p className="fw-bold" style={{ fontSize: "10pt" }}>RESULTS:</p></div>}</div>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td colSpan={4}>
                                                <table name="Tablix4" className="w-100">
                                                    <colgroup>
                                                        <col style={{ width: '1.68574in' }} />
                                                        <col style={{ width: '2.48584in' }} />
                                                        <col style={{ width: '2.89497in' }} />
                                                    </colgroup>
                                                    <tbody>
                                                        <tr style={{ height: '0.05268in', fontSize: '10pt' }}>
                                                            <td colSpan="3" style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                                <div
                                                                    style={{ fontFamily: 'Tahoma', textAlign: 'left', fontSize: "10pt" }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: `<b>Probe Name: </b>${item.ProbeName1}`
                                                                    }}
                                                                />
                                                            </td>
                                                            <td />
                                                            <td />
                                                        </tr>
                                                        <tr style={{ height: '0.05268in', fontSize: '10pt' }}>
                                                            <td colSpan="3" style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                                <div
                                                                    style={{ fontFamily: 'Tahoma', textAlign: 'left', marginBottom: '20px', lineHeight: '16px' }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: `<br/> ${item.Description1}<br/>`
                                                                    }}
                                                                />
                                                            </td>
                                                            <td />
                                                            <td />
                                                        </tr>

                                                        <tr style={{ height: '0.05268in', fontSize: '10pt' }}>
                                                            <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }} >
                                                                SIGNAL PATTERN
                                                            </td>
                                                            <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                NO.OF CELLS
                                                            </td>
                                                            <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                RESULT TYPE
                                                            </td>
                                                        </tr>
                                                        {item.ResultType1 &&
                                                            <tr style={{ height: '0.10476in', fontSize: '10pt' }}>
                                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                    {item.SignalPattern1}
                                                                </td>
                                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                    {item.ResNoCells1}
                                                                </td>
                                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                    {item.ResultType1}
                                                                </td>
                                                            </tr>}
                                                        {item.ResultType2 &&
                                                            <tr style={{ height: '0.0631in', fontSize: '10pt' }}>
                                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                    {item.SignalPattern2}
                                                                </td>
                                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                    {item.ResNoCells2}
                                                                </td>
                                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                    {item.ResultType2}
                                                                </td>
                                                            </tr>}
                                                        <tr style={{ height: '1.3756in', }}>
                                                            <td style={{ border: '1px solid', padding: '14pt' }}>
                                                                <img
                                                                    src={`data:image/jpeg;base64,${item.ImageSource1}`}
                                                                    alt=""
                                                                    style={{ width: '100%', height: '100px', marginTop: '12pt' }}
                                                                />
                                                            </td>
                                                            <td colSpan="2" style={{ border: '1px solid', padding: '2pt', verticalAlign: 'middle', fontSize: '10pt' }}>
                                                                <div style={{ lineHeight: '16px' }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: item?.Results1 + (item?.Results2 ? item.Results2 : "")
                                                                    }}
                                                                />
                                                            </td>
                                                            <td />
                                                        </tr>
                                                        <tr style={{ height: '0.24018in' }}>
                                                            <td colSpan="3" style={{ padding: '2pt', fontFamily: 'Tahoma', fontSize: '8pt' }}>
                                                                {item.SPLegend1}
                                                            </td>
                                                            <td />
                                                            <td />
                                                        </tr>


                                                    </tbody>
                                                </table></td>
                                        </tr>
                                    </React.Fragment>)}
                            </>}</>)}


                {probeResultSValues && probeResultSValues.length > 0 &&
                    <tr>
                        <td colSpan={4}>
                            <table>
                                <thead>
                                    <th style={{ width: "0.24447in" }}></th>
                                    <th style={{ width: "2.76514in" }}></th>
                                    <th style={{ width: "4.17951in" }}></th>
                                </thead>
                                <tbody>
                                    {probeResultSValues && probeResultSValues.length > 0 && probeResultSValues.map((item, index) =>
                                        item.ProbeName == '0' ? null : (
                                            <>
                                                {index == 0 &&
                                                    <>
                                                        <tr style={{ height: "0.23577in" }}>
                                                            <td>
                                                                {probeResultSValues.some(t => t.IsNabl == 1) && (
                                                                    <img
                                                                        src={item?.Paths}
                                                                        alt=""
                                                                        style={{
                                                                            // position: "relative",
                                                                            top: "0.00363in",
                                                                            height: "0.23214in",
                                                                            width: "0.24447in",
                                                                            borderStyle: "none",
                                                                            objectFit: "scale-down"
                                                                        }}
                                                                    />)}
                                                            </td>
                                                            <td colSpan="2" style={{ border: "1pt solid", padding: "2pt" }}>
                                                                <span style={{ fontWeight: "bold", textDecoration: "underline", textAlign: "left" }}>
                                                                    RESULTS:
                                                                </span>
                                                            </td>
                                                            <td></td>
                                                        </tr>
                                                        <tr style={{ height: "0.03125in" }}>
                                                            <td style={{ border: "none", padding: "2pt", textAlign: "center" }}>
                                                                <span style={{ fontWeight: "bold" }}></span>
                                                            </td>
                                                            <td style={{ border: "1pt solid", padding: "2pt", textAlign: "center" }}>
                                                                <span style={{ fontWeight: "bold" }}>TEST</span>
                                                            </td>
                                                            <td style={{ border: "1pt solid", padding: "2pt", textAlign: "center" }}>
                                                                <span style={{ fontWeight: "bold" }}>RESULT</span>
                                                            </td>
                                                        </tr>
                                                    </>}

                                                <tr style={{ height: "0.03125in" }}>
                                                    <td style={{ border: "none", padding: "2pt", textAlign: "left" }}>
                                                        <span style={{ fontWeight: "bold" }}></span>
                                                    </td>
                                                    <td style={{ border: "1pt solid", padding: "2pt", textAlign: "left" }}>
                                                        <span style={{ fontWeight: "bold" }}>{item?.ProbeName}</span>
                                                    </td>
                                                    <td style={{ border: "1pt solid", padding: "2pt", textAlign: "center" }}>
                                                        <span style={{ fontWeight: "bold" }}>{item?.ResultType}</span>
                                                    </td>
                                                </tr>

                                            </>))}
                                </tbody>
                            </table>
                        </td>
                    </tr>}


                <tr>
                    <td colSpan={4}>
                        <table style={{ border: "none", width: "7.17299in", height: "0.23941in", paddingTop: "2px" }}>
                            <colgroup>
                                <col style={{ width: "0.24447in" }} />
                                <col style={{ width: "2.6746in" }} />
                                <col style={{ width: "0.0973in" }} />
                                <col style={{ width: "4.15662in" }} />
                            </colgroup>
                            <tbody style={{ fontSize: "10pt" }}>
                                {fishResultsReport && fishResultsReport.length > 0 && fishResultsReport.map((item, index) =>
                                    !(item.Name == "INTERPRETATION" || item.Name == "FISH RECOMMENDATION(S)") ? null : (
                                        <tr key={index} style={{ height: "0.23941in", fontSize: "10pt" }} >
                                            <td style={{ border: "none" }} >
                                                {item.IsNabl == 1 &&
                                                    <img
                                                        src={item.Paths}
                                                        alt=""
                                                        style={{ width: "0.24447in", height: "0.23214in", border: "none", marginTop: "0.00363in" }}
                                                    />}
                                            </td>
                                            <td >
                                                <div
                                                    style={{
                                                        padding: '2pt', fontWeight: 'bold'
                                                    }}>
                                                    {item.Name}
                                                </div>
                                            </td>
                                            <td>
                                                <div
                                                    style={{
                                                        padding: '2pt', fontWeight: 'bold'
                                                    }}>
                                                    :
                                                </div>
                                            </td>
                                            <td
                                            >
                                                <div
                                                    style={{
                                                        padding: '2pt', textAlign: 'left', lineHeight: '16px'
                                                    }}
                                                    dangerouslySetInnerHTML={{ __html: item.Value }}
                                                />
                                            </td>
                                        </tr>))}
                            </tbody>
                        </table>
                    </td>
                </tr>
            </Page>
}

            {probeResultsCount && probeResultsCount.length > 0 && probeResultsCount.map((item, index) =>
                <>
                    {(item.Countval > 1) &&
                        <>
                            {probeResultSValuesS4 && probeResultSValuesS4.length > 0 && probeResultSValuesS4.map((item, index) =>
                                <React.Fragment key={index}>
                                    <Page templateId={30} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>

                                        <tr>
                                            <td colSpan={4}>
                                                <div>
                                                    <div className="d-flex">
                                                        {index == 0 &&
                                                            <div className="d-flex w-100 ">

                                                                <div style={{ width: "0.24447in" }} > <Nabl item={item} /></div>
                                                                <p className="fw-bold" style={{ fontSize: "10pt" }}>RESULTS:</p></div>}</div>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td colSpan={4}>
                                                <table name="Tablix4" className="w-100">
                                                    <colgroup>
                                                        <col style={{ width: '1.68574in' }} />
                                                        <col style={{ width: '2.48584in' }} />
                                                        <col style={{ width: '2.89497in' }} />
                                                    </colgroup>
                                                    <tbody>
                                                        <tr style={{ height: '0.05268in', fontSize: '10pt' }}>
                                                            <td colSpan="3" style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                                <div
                                                                    style={{ fontFamily: 'Tahoma', textAlign: 'left', fontSize: "10pt" }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: `<b>Probe Name: </b>${item.ProbeName1}`
                                                                    }}
                                                                />
                                                            </td>
                                                            <td />
                                                            <td />
                                                        </tr>
                                                        <tr style={{ height: '0.05268in', fontSize: '10pt' }}>
                                                            <td colSpan="3" style={{ border: '1px solid LightGrey', padding: '2pt' }}>
                                                                <div
                                                                    style={{ fontFamily: 'Tahoma', textAlign: 'left', marginBottom: '20px', lineHeight: '16px' }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: `<br/> ${item.Description1}<br/>`
                                                                    }}
                                                                />
                                                            </td>
                                                            <td />
                                                            <td />
                                                        </tr>

                                                        <tr style={{ height: '0.05268in', fontSize: '10pt' }}>
                                                            <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }} >
                                                                SIGNAL PATTERN
                                                            </td>
                                                            <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                NO.OF CELLS
                                                            </td>
                                                            <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                RESULT TYPE
                                                            </td>
                                                        </tr>
                                                        {item.ResultType1 &&
                                                            <tr style={{ height: '0.10476in', fontSize: '10pt' }}>
                                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                    {item.SignalPattern1}
                                                                </td>
                                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                    {item.ResNoCells1}
                                                                </td>
                                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                    {item.ResultType1}
                                                                </td>
                                                            </tr>}
                                                        {item.ResultType2 &&
                                                            <tr style={{ height: '0.0631in', fontSize: '10pt' }}>
                                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                    {item.SignalPattern2}
                                                                </td>
                                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                    {item.ResNoCells2}
                                                                </td>
                                                                <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                                                    {item.ResultType2}
                                                                </td>
                                                            </tr>}
                                                        <tr style={{ height: '1.3756in', }}>
                                                            <td style={{ border: '1px solid', padding: '14pt' }}>
                                                                <img
                                                                    src={`data:image/jpeg;base64,${item.ImageSource1}`}
                                                                    alt=""
                                                                    style={{ width: '100%', height: '100px', marginTop: '12pt' }}
                                                                />
                                                            </td>
                                                            <td colSpan="2" style={{ border: '1px solid', padding: '2pt', verticalAlign: 'middle', fontSize: '10pt' }}>
                                                                <div style={{ lineHeight: '16px' }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: item?.Results1 + (item?.Results2 ? item.Results2 : "")
                                                                    }}
                                                                />
                                                            </td>
                                                            <td />
                                                        </tr>
                                                        <tr style={{ height: '0.24018in' }}>
                                                            <td colSpan="3" style={{ padding: '2pt', fontFamily: 'Tahoma', fontSize: '8pt' }}>
                                                                {item.SPLegend1}
                                                            </td>
                                                            <td />
                                                            <td />
                                                        </tr>


                                                    </tbody>
                                                </table></td>
                                        </tr>


                                    </Page>
                                </React.Fragment>

                            )}
                        </>}
                </>)}

            {fishResultsReport && fishResultsReport.length > 0 &&
                <Page templateId={30} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                    {fishResultsReport && fishResultsReport.length > 0 && fishResultsReport.map((item, index) =>


                        <DataSeperator key={index} tableStyle={{ lineHeight: '16px' }} htmlString={item?.InterPretation?.replace(/<br\s*\/?>/gi, "")} colSpan={4} />


                    )}
                </Page>}
        </>
    )
}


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
            const [probeResultsCount, probeResultSValuesS4, probeResultSValues, fishResultsReport, probeResults, data, testDeviceName, imgsForChromosoms, invValKaryoType, imgsForKaryotype, imgsforchromosomsGenPattern, groupNameForFish, imgsForInterpretation, ...imageSourceResponses] = await Promise.all([getprobeResultSCount(pVisitId, orgId, templateId, accession()), getprobeResultSValuesS4(pVisitId, orgId, templateId, accession()), getprobeResultSValues(pVisitId, orgId, templateId, accession()), getFishResultsReport(pVisitId, orgId, templateId, accession()), getProbeResults(pVisitId, orgId, templateId, accession()), getInvestigationValuesReportForGeneticsDataset1(pVisitId, orgId, templateId, accession()), getTestDeviceNameForReport(pVisitId, orgId, templateId, accession()), getImgsForChromosoms(pVisitId, orgId, templateId, accession()), getInvValuesForKaryotype(pVisitId, orgId, templateId, accession()), getImgsForKaryotypeChromosoms(pVisitId, orgId, templateId, accession()), getImagesforChromosomsGeneralPattern(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getImgsForInterpretation(pVisitId, orgId, templateId, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList,] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 30), getPendingListPendingItems(pVisitId, orgId),])
            let image = handleImage(stationary, orgs)


            return {
                props: { probeResultsCount, probeResultSValuesS4, fishResultsReport, probeResultSValues, probeResults, reportTemplate, pVisitId, groupNameForFish, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { probeResultsCount: [], probeResultSValuesS4: [], fishResultsReport: [], probeResultSValues: [], probeResults: [], reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            }
        }
    } catch (e) {
        return {
            props: { probeResultsCount: [], probeResultSValuesS4: [], fishResultsReport: [], probeResultSValues: [], probeResults: [], reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
        };
    }
}