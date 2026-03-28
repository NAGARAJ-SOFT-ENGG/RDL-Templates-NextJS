import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { PageWithoutTable } from "@/components/mhl/pageWithoutTable"
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column"
// import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new"
import TabluarInterpretationMultiColumnNewTemplate62 from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new-template62"
import Tr from "@/components/mhl/table-row"
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getFungalDetails, getMolecularBiologyRandDReportValues, getMolecularBiologyValuesInoderableDataset3 } from "@/services/molbiotest"
import { getMethodNameAndSample } from "@/services/p2694"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import DataSeperator from "@/utils/dataSeperator"
import DataSeperatorCommon from "@/utils/dataSeperator-common"
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
/**
 * 
 * template No   : 62
 * template name : molbiotest
 * 
 */
export default function Template62({ accessionData }) {
    return (
        <>
            {accessionData && accessionData?.length > 0 && accessionData.map((accessionDataItem, aIndex) =>
                <Page key={aIndex} noHeader templateId={62} data={accessionDataItem?.patientDetails[0]} barcode={accessionDataItem?.barcode} image={""} orgs={accessionDataItem?.orgs} pVisitId={accessionDataItem?.pVisitId} inv={accessionDataItem?.imageSource} bgImage={accessionDataItem?.image} imageData={accessionDataItem?.orgs} draftStatus={accessionDataItem?.draftStatus} nablData={accessionDataItem?.nablData} stationary={accessionDataItem?.stationary} >
                    {accessionDataItem?.groupNameFish && accessionDataItem?.groupNameFish.length > 0 &&
                        <tr >
                            <td colSpan={4} style={{ paddingLeft: '0.45653in' }}>
                                <table>
                                    <thead>
                                        <tr>
                                            <th style={{ width: '3.84%' }}> {/* 0.24447 / 6.37116 * 100 */}
                                            </th>
                                            <th style={{ width: '41.56%' }}> {/* 2.64813 / 6.37116 * 100 */}
                                            </th>
                                            <th style={{ width: '3.06%' }}> {/* 0.195 / 6.37116 * 100 */}
                                            </th>
                                            <th style={{ width: '34.66%' }}> {/* 2.20979 / 6.37116 * 100 */}
                                            </th>
                                            <th style={{ width: '16.07%' }}> {/* 1.07438 / 6.37116 * 100 */}
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {accessionDataItem?.groupNameFish && accessionDataItem?.groupNameFish.length > 0 && accessionDataItem?.groupNameFish.map((item, index) =>

                                            <tr key={index} className="">
                                                <td>
                                                    {(item.IsNabl == 1 || item.IsNabl == "1") ? <Nabl item={item} /> : <div style={{ width: '0.24447in', height: '0.23941in', objectFit: 'contain', border: 'none' }} />}
                                                </td>
                                                <td colSpan={4}>
                                                    <div className="fw-bold d-flex top-header" style={{ fontSize: "11pt" }} dangerouslySetInnerHTML={{ __html: `${item?.NAME}` }} />
                                                </td>
                                            </tr>)}
                                    </tbody>
                                </table>
                            </td>
                        </tr>}
                    {accessionDataItem?.methodNameAndSample && accessionDataItem?.methodNameAndSample.length > 0 &&
                        <tr >
                            <td colSpan={4} style={{ paddingLeft: '0.45653in' }}>
                                <table style={{ border: 'none' }}>
                                    <tbody>
                                        {accessionDataItem?.methodNameAndSample && accessionDataItem?.methodNameAndSample.length > 0 && accessionDataItem?.methodNameAndSample.map((item, index) =>
                                            !(item?.TestCode == "B0084" || item?.TestCode == "B0083") &&
                                            <React.Fragment key={index}>
                                                {(item?.MethodName && item.MethodName != "") &&
                                                    <>
                                                        <tr style={{}}>
                                                            <td style={{ fontSize: "10pt" }}>
                                                                <div style={{ width: '0.24447in', height: '0.23941in', objectFit: 'contain', border: 'none' }} />
                                                            </td>
                                                            <td style={{ width: '2.64813in', fontWeight: 'bold', border: 'none', fontSize: "10pt" }}>
                                                                Test Principle
                                                            </td>
                                                            <td style={{ width: '0.195in', fontWeight: 'bold', padding: '2pt', border: 'none' }}>:</td>
                                                            <td colSpan={2} style={{ width: '2.20979in', padding: '2pt', border: 'none', fontSize: "10pt" }}>
                                                                {item?.MethodName}
                                                            </td>
                                                        </tr>
                                                        {/* <tr style={{ height: '0.03125in' }}>
                                            <td colSpan={5} style={{ padding: '2pt', border: 'none', display: item.Hidden ? 'none' : 'table-cell', fontWeight: 'bold' }} />
                                        </tr> */}
                                                    </>
                                                }
                                            </React.Fragment>)}
                                    </tbody>
                                </table>

                            </td>
                        </tr>}
                    <tr >
                        <td colSpan={4} style={{ paddingLeft: '0.45653in' }}>
                            <table style={{ width: '6.37177in', border: 'none' }}>
                                <tbody>
                                    {accessionDataItem?.molecularBiologyValuesInoderableDataset3 && accessionDataItem?.molecularBiologyValuesInoderableDataset3.length > 0 && accessionDataItem?.molecularBiologyValuesInoderableDataset3.map((item, index) =>
                                        <React.Fragment key={index}>
                                            <tr style={{}}>
                                                <td style={{ width: '0.24447in', padding: '0', border: 'none' }}>
                                                    {(item.IsNabl == 1 || item.IsNabl == "1") ? <Nabl item={item} /> : <div style={{ width: '0.24447in', height: '0.23941in', objectFit: 'contain', border: 'none' }} />}
                                                </td>
                                                <td style={{ width: '2.64813in', fontWeight: 'bold', padding: '2pt', border: 'none' }}>
                                                    {item.Name}
                                                </td>
                                                <td style={{ width: '0.195in', fontWeight: 'bold', padding: '2pt', border: 'none' }}>:</td>
                                                <td colSpan={2} style={{ width: '2.20979in', padding: '2pt', border: 'none' }}>
                                                    {item.Value}
                                                </td>
                                            </tr>
                                            {/* <tr style={{ height: '0.03125in' }}>
                                    <td colSpan={5} style={{ padding: '2pt', border: 'none', display: item.Hidden ? 'none' : 'table-cell', fontWeight: 'bold' }} />
                                </tr> */}
                                        </React.Fragment>)}
                                </tbody>
                            </table>
                        </td>
                    </tr>
                    {accessionDataItem?.randDReportValues && accessionDataItem?.randDReportValues.length > 0 &&
                        <tr >
                            <td colSpan={4} style={{ paddingLeft: '0.45653in' }}>
                                <table style={{ width: '7.04933in', border: 'none', fontSize: "10pt" }}>
                                    <tbody>
                                        <tr >
                                            <td colSpan={4} style={{ padding: '2pt', fontWeight: 'bold', border: 'none', width: '0.56719in', height: '0.06573in' }} >Result :</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>}
                    {accessionDataItem?.randDReportValues && accessionDataItem?.randDReportValues.length > 0 &&
                        <tr >
                            <td colSpan={4} style={{ paddingLeft: '0.45653in' }}>
                                <table style={{ width: '7.04933in', border: 'none', fontSize: "10pt", marginBottom: '8px' }} className="py-1">
                                    <tbody>
                                        {accessionDataItem?.randDReportValues && accessionDataItem?.randDReportValues.length > 0 && accessionDataItem?.randDReportValues.map((item, index) =>
                                            <React.Fragment key={index}>
                                                <tr style={{ height: '0.03125in' }}>
                                                    <td style={{ width: '2.81643in', padding: '2pt', border: '1pt solid', verticalAlign: 'middle' }}>
                                                        <div dangerouslySetInnerHTML={{ __html: item.Name }} style={{ fontWeight: 'bold' }} />
                                                    </td>
                                                    <td colSpan={2} style={{ width: '4.2329in', padding: '2pt', textAlign: 'center', border: '1pt solid', verticalAlign: 'middle' }}>
                                                        <div style={{ fontWeight: 'bold' }}>
                                                            {item.Value} {item.UOMCode}
                                                        </div>
                                                    </td>
                                                </tr>
                                                {(item.MedicalRemarks && item.MedicalRemarks !== "") && (
                                                    <tr style={{ height: '0.03125in' }}>
                                                        <td colSpan={3} style={{ width: '7.04933in' }}>
                                                            <div dangerouslySetInnerHTML={{ __html: `<br/><b>Comments: </b>${item.MedicalRemarks}` }} style={{ fontWeight: 'bold' }} />
                                                        </td>
                                                    </tr>
                                                )}
                                            </React.Fragment>)}
                                    </tbody>
                                </table>
                            </td>
                        </tr>}
                    {/* {randDReportValues && randDReportValues.length > 0 && <Tr colSpan={4}>
                <table style={{ width: '6.98796in', border: 'none', marginLeft: '0.3074in', marginTop: '10px' }}>
                    <tbody>
                        {randDReportValues && randDReportValues.length > 0 && randDReportValues.map((item, index) =>
                            // (item.seqno === null || item.seqno === 1 || (item.Interpretation && item.Interpretation !== "")) && (
                                ((item.seqno === 1 || (item.seqno == null && item.seqno == "null" && item.Interpretation !== ""))) && ( 

                                <tr style={{ height: '0.03125in' }} key={index}>
                                    <td colSpan={3} style={{ width: '6.98796in', padding: '2pt', textAlign: 'left', border: 'none' }}>
                                        <div dangerouslySetInnerHTML={{ __html: item.Interpretation }} />
                                    </td>
                                </tr>
                            )

                        )}
                    </tbody>
                </table>
            </Tr>} */}
                    {accessionDataItem?.randDReportValues && accessionDataItem?.randDReportValues.length > 0 && accessionDataItem?.randDReportValues.map((item, index) =>
                        <React.Fragment key={index}>
                            {((item.seqno == 1 || (!item.seqno && item.Interpretation !== ""))) && 
                                <DataSeperatorCommon colSpan={4} htmlString={item?.Interpretation?.replace(/<br\s*\/?>/gi, "").replace(/&nbsp;/g, "")?.replaceAll(/<strong>/gi, "<strong><br/>").replace(/(<strong[^>]*>)(?!<br\/?>)(?=[^<]+)/gi, '<br>$1')} style={{ width: '7.04933in', border: 'none', paddingLeft: '0.45653in' }} />
                            }
                        </React.Fragment>)}

                    {accessionDataItem?.randDReportValues && accessionDataItem?.randDReportValues.length > 0 && accessionDataItem?.randDReportValues.reduce((acc, current) => {
                        if (!acc.some(item => item.Groupid === current.Groupid)) {
                            acc.push(current);
                        }
                        return acc;
                    }, []).map((item, index) =>
                        (item.Seqno == 1 || item.Seqno == null || item.Seqno == undefined && item.Subgroupinterpretation !== "") &&

                        <TabluarInterpretationMultiColumnNewTemplate62 style={{ paddingLeft: '0.45653in', paddingTop: '10px' }} tableStyle={{ width: '7.4in' }} colSpan={4} key={index} object={convertInterpretationTo(accessionDataItem.interpretationList.filter(t => t.grpId === item.Groupid))} />

                    )}

                    {/* <Tr colSpan={4}>
                <div className="mt-2"
                    style={{
                        width: '6.98796in', border: 'none', marginLeft: '0.29826in',
                        border: 'none',
                        overflow: 'hidden',
                    }}>
                    <table className="table table-bordered" style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <tbody>
                            <tr style={{ height: '0.04479in' }}>
                                <td style={{
                                    width: '1.72949in',
                                    border: '1px solid lightgrey',
                                    verticalAlign: 'middle',
                                    padding: '2pt',
                                    textAlign: 'center',
                                    fontWeight: 'bold'
                                }}>
                                    Result
                                </td>
                                <td style={{
                                    width: '4.81283in',
                                    border: '1px solid lightgrey',
                                    verticalAlign: 'middle',
                                    padding: '2pt',
                                    textAlign: 'center',
                                    fontWeight: 'bold'
                                }}>
                                    Interpretation
                                </td>
                            </tr>
                            <tr style={{ height: '0.04479in' }}>
                                <td style={{
                                    border: '1px solid lightgrey',
                                    verticalAlign: 'middle',
                                    padding: '2pt',
                                    textAlign: 'center'
                                }}>
                                    Detected
                                </td>
                                <td style={{
                                    border: '1px solid lightgrey',
                                    verticalAlign: 'middle',
                                    padding: '2pt'
                                }}>
                                    This indicates that Mucorales Spp. is present in the tested specimen
                                </td>
                            </tr>
                            <tr style={{ height: '0.04479in' }}>
                                <td style={{
                                    border: '1px solid lightgrey',
                                    verticalAlign: 'middle',
                                    padding: '2pt',
                                    textAlign: 'center'
                                }}>
                                    Not Detected
                                </td>
                                <td style={{
                                    border: '1px solid lightgrey',
                                    verticalAlign: 'middle',
                                    padding: '2pt'
                                }}>
                                    This indicates that Mucorales Spp is absent or below the limit of detection in the tested specimen
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div style={{
                    width: '6.98796in', border: 'none', marginLeft: '0.29826in',
                    zIndex: 1,
                    border: 'none',
                    padding: '2pt',
                    boxSizing: 'border-box'
                }}>
                    <p style={{
                        margin: 0,
                        textAlign: 'left'
                    }}>
                        Result Interpretation :
                    </p>
                </div>
            </Tr> */}
                    <Tr colSpan={4}>
                        {accessionDataItem?.groupNameFish && accessionDataItem?.groupNameFish.length > 0 && accessionDataItem?.groupNameFish.map((item, index) =>
                            item.CodeName == "M0183" && (
                                <table key={index} style={{ width: '7.01106in', marginLeft: '0.3074in' }}>
                                    <thead>
                                        <tr>
                                            <th colSpan={2} style={{ border: 'none', textAlign: 'left', }} className="py-2">Result Interpretation :</th>
                                        </tr>
                                        <tr className="text-center">
                                            <th style={{ border: '1px solid black', textAlign: 'left', width: '25%' }} className="text-center">Result</th>
                                            <th style={{ border: '1px solid black', textAlign: 'left' }} className="text-center">Interpretation</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style={{ border: '1px solid black', borderTop: '0px', borderRight: '0px' }} className="text-center">Detected</td>
                                            <td style={{ border: '1px solid black', borderTop: '0px' }}>This indicates that Mucorales Spp. is present in the tested specimen</td>
                                        </tr>
                                        <tr>
                                            <td style={{ border: '1px solid black', borderTop: '0px', borderRight: '0px' }} className="text-center">Not Detected</td>
                                            <td style={{ border: '1px solid black', borderTop: '0px' }}>This indicates that Mucorales Spp is absent or below the limit of detection in the tested specimen</td>
                                        </tr>
                                    </tbody>
                                </table>
                            )
                        )}
                    </Tr>

                    {accessionDataItem?.groupNameFish && accessionDataItem?.groupNameFish.length > 0 && accessionDataItem?.groupNameFish.map((item, index) =>
                        item.CodeName == "M0183" &&
                        <Tr key={index} colSpan={4}>
                            <div style={{ fontSize: "10pt", width: '7.01106in', marginLeft: '0.3074in' }}>
                                <p className="py-1"><strong>Result Interpretation Notes:</strong></p>
                                <p>
                                    1. This test is to be used for patients with a clinical history and symptoms consistent with Mucormycosis.
                                </p>
                                <p>
                                    2. Detected result does not exclude co-infection with other pathogens. The pathogen(s) detected may not be the definite cause of disease. Other laboratory tests, imaging investigations like CT scan, and assessment of clinical presentation must be included in the final diagnosis.
                                </p>
                                <p>
                                    3. Not detected result does not necessarily indicate the absence of fungal infection. Negative result should not be used as the sole basis for diagnosis, therapy, or other treatment decisions.
                                </p>
                                <p><strong>Clinical Background:</strong></p>
                                <p>
                                    1. Mucormycosis is a rapidly progressive life-threatening disease in critically ill patients due to the angio-invasive nature of the fungus. The most common species in invasive mucormycosis are Rhizopus, Rhizomucor, Lichtheimia, and Mucor, accounting for 90% of all cases. Other species (Cunninghamella, Apophysomyces, Saksenaea, Cokeromyces, Actinomucor, and Syncephalastrum) are individually responsible for &lt;1% to 5% of reported cases of mucormycosis.
                                </p>
                                <p>
                                    2. The predisposing factors for Mucormycosis include granulocytopenia, particularly in hematological malignancies, solid organ transplant, uncontrolled diabetes mellitus, immunocompromised conditions, long-term intake of steroids, chronic kidney disease, patients on dialysis, iron overload, burn injuries, and IV drug abuse.
                                </p>
                            </div>
                        </Tr>
                    )}
                    {accessionDataItem?.groupNameFish && accessionDataItem?.groupNameFish.length > 0 && accessionDataItem?.groupNameFish.map((item, index) =>
                        item.CodeName == "M0183" &&
                        <Tr key={index} colSpan={4}>
                            <div style={{ fontSize: "10pt", width: '7.01106in', marginLeft: '0.3074in' }}>

                                <p><strong>Clinical Utility:</strong></p>
                                <p>
                                    1. PCR assays demonstrate sensitive, specific, and rapid detection of Mucorale spp.<br />
                                    2. Early diagnosis of Mucormycosis by PCR aids in treatment decisions and improves the survival rate in patients.
                                </p></div>
                        </Tr>
                    )}
                    {accessionDataItem?.groupNameFish && accessionDataItem?.groupNameFish.length > 0 && accessionDataItem?.groupNameFish.map((item, index) =>
                        item.CodeName == "M0183" &&
                        <Tr key={index} colSpan={4}>
                            <div style={{ fontSize: "10pt", width: '7.01106in', marginLeft: '0.3074in' }}>

                                <p><strong>Limitation of the Assay:</strong></p>
                                <p>
                                    1. Rare mutations within highly conserved regions of the Mucorales covered may result in failure to detect fungal DNA.<br />
                                    2. Prior history of antifungal drug administration may influence the result of the assay.<br />
                                    3. Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due to selection of inappropriate specimens and contamination during specimen collection.
                                </p>
                                <p><strong>Note:</strong> The test performance of this assay is verified at Metropolis Healthcare Ltd.</p>
                                <p>
                                    <strong>Mandatory Field:</strong> Kindly mention the <strong>Specimen Type</strong> in the <strong>Test Requisition Form</strong>.
                                </p></div>
                        </Tr>)}

                    {accessionDataItem?.groupNameFish && accessionDataItem?.groupNameFish.length > 0 && accessionDataItem?.groupNameFish.map((item, index) =>
                         {(item.CodeName == "M0183") && (
                        <Tr key={index} colSpan={4}>
                            <div style={{ width: '7.01106in', height: '0.26598in', border: 'none', marginLeft: '0.3074in' }} key={index}>
                                {(item.CodeName == "M0183") && (
                                    <div style={{ width: '1.34375in', height: '0.01042in', padding: '2pt', border: 'none' }}>
                                        <p style={{ fontWeight: 'bold', margin: 0 }}>Associated Tests  :</p>
                                    </div>
                                )}

                                {(item.CodeName == "M0183") && (
                                    <img
                                        src={fungalDetails.FungalImage}
                                        alt="Fungal Image"
                                        style={{
                                            position: 'absolute',
                                            top: '0.03819in',
                                            left: '0.03309in',
                                            width: '0.1875in',
                                            height: '0.17708in',
                                            border: 'none'
                                        }}
                                    />
                                )}
                            </div>
                        </Tr>)}
                    )}

                    {accessionDataItem?.groupNameFish && accessionDataItem?.groupNameFish.length > 0 && accessionDataItem?.groupNameFish.map((item, index) =>
                        (item.CodeName == "M0183") &&
                        <Tr key={index} colSpan={4}>
                            <div style={{ fontSize: "10pt", width: '7.01106in', marginLeft: '0.3074in' }}>
                                <p><strong>References:</strong></p>
                                <p>
                                    1. A Skiada, C Lass-Floerl, N Klimko, A Ibrahim, E Roilides, G Petrikkos, Challenges in the diagnosis and treatment of mucormycosis. Medical Mycology. 56(1); 2018: S93–S101.<br />
                                    2. Guegan H, Iriart X, Bougnoux ME, Berry A, Robert-Gangneux F, and Gangneux JP. Evaluation of MucorGenius® mucorales PCR assay for the diagnosis of pulmonary mucormycosis Journal of Infection 81:2020: 311–7.
                                </p></div>
                        </Tr>
                    )}
                </Page>
            )}
        </>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes,templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),//dataset2
            getBarcode(pVisitId, orgId)//pGetReportBarcodeDetails
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        let accessionData = []
        if (accession().length > 0) {

            const accessionValues = accession().split(",");

            for (let i = 0; i < accessionValues.length; i++) {
                let [groupNameFish, fungalDetails, randDReportValues, methodNameAndSample, molecularBiologyValuesInoderableDataset3, ...imageSourceResponses] = await Promise.all([getCommonGroupNameForFish(pVisitId, orgId, templateId, accessionValues[i]), getFungalDetails(pVisitId, orgId, templateId, accessionValues[i]), getMolecularBiologyRandDReportValues(pVisitId, orgId, templateId, accessionValues[i]), getMethodNameAndSample(pVisitId, orgId, templateId, accessionValues[i]), getMolecularBiologyValuesInoderableDataset3(pVisitId, orgId, templateId, accessionValues[i]), ...imageSourcePromises]);
                let accessionNumbers = accession();
                const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
                const interpretation = randDReportValues.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
                { id: e.Groupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.Groupid, "GRP") }]).flat()
                    .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
                let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
                const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accessionValues[i]), getCommonTemplateForORGS(pVisitId, orgId, 62), getPendingListPendingItems(pVisitId, orgId), ...interpretation]);
                let interpretationList = interpretationRes.flat()
                let image = handleImage(stationary, orgs)
                let grouped = randDReportValues.reduce((acc, item) => {
                    const key = `${item.Groupid}`;
                    if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                    return acc;
                }, {});
                randDReportValues = Object.values(grouped).flat().sort((a) => {
                    if (a.Groupid) {
                        return a.Groupid;
                    }
                })
                accessionData.push({ reportTemplate, pVisitId, fungalDetails, orgId, patientDetails, barcode, groupNameFish, randDReportValues, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", methodNameAndSample, molecularBiologyValuesInoderableDataset3, stationary: stationary != undefined ? stationary : false })
            }

            return {
                props: { accessionData },
            };
        } else {
            return {
                props: { accessionData: [] },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { accessionData: [] },
        };
    }
}