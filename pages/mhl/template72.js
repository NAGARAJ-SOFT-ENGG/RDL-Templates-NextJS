import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { PageWithoutTable } from "@/components/mhl/pageWithoutTable"
import Tr from "@/components/mhl/table-row"
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getMethodNameAndSample, getRandDReportValues } from "@/services/p2694"
import { getDataset3, getMolecularBiologyRandDReportValues } from "@/services/sub-molbiotest3"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
// template No   : 72
// template name : molbiotest3

export default function Template72(
    { pVisitId, orgId, requiredData, patientDetails, barcode, groupNameFish, randDReportValues, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, probeResultSNew, methodNameAndSample, molecularBiologyValuesInoderableDataset3, stationary }
) {
    return (
        <Page templateId={72} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
            {groupNameFish && groupNameFish.length > 0 && groupNameFish.map((item, index) =>
                <Tr colSpan={4} key={index}>
                    <div style={{ width: '7.20623in', height: '0.27721in', zIndex: 11, border: 'none' }}>
                        <div style={{ display: 'flex', flexDirection: 'row',  }}>
                            {/* First Column */}
                            <div>
                                <Nabl item={item} />
                            </div>

                            {/* Second Column */}
                            <div style={{ width: '6.93834in', height: '0.27721in', padding: '2pt', border: 'none', }}>
                                <div className="top-header" style={{ fontSize: '11pt', fontWeight: 'bold',paddingLeft:'10px' }}>
                                    {/* Replace with dynamic data */}
                                    {item?.NAME}
                                </div>
                            </div>
                        </div>
                    </div>
                </Tr>
            )}
            {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                !(item?.MethodName == "") &&
              
                <Tr colSpan={4} key={index}>
                <div
                    style={{
                        // position: 'absolute',
                        // top: '0.35254in',
                        // left: '0.04761in',
                        width: '6.76873in',
                        // height: '0.0625in',
                        // zIndex: 9,
                        border: 'none',
                        paddingLeft:'10px'
                    }}
                >
                    {/* First Row */}
                    <div style={{ display: 'flex', flexDirection: 'row' }}>
                        {/* Image */}
                        <div style={{ width: '0.22028in', height: '0.03125in' }}>
                            {/* <Nabl item={item} /> */}
                        </div>

                        {/* Name */}
                        <div style={{ width: '2.87806in', padding: '2pt', border: 'none' }}>
                            <span style={{ fontWeight: 'bold' }}>Test Principle</span>
                            <span style={{ fontWeight: 'bold' }}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                        </div>

                        {/* Colon */}
                        <div style={{ width: '0.24039in', padding: '2pt', border: 'none', textAlign: 'center' }}>
                            <span style={{ fontWeight: 'bold' }}>:</span>
                        </div>

                        {/* Value */}
                        <div style={{ width: '2.20979in', padding: '2pt', border: 'none' }}>
                        {item?.MethodName}
                        </div>

                        {/* Empty Cell */}
                        <div style={{ width: '1.22021in' }} />
                    </div>


                </div>

            </Tr>
            )}
            {molecularBiologyValuesInoderableDataset3 && molecularBiologyValuesInoderableDataset3.length > 0 && molecularBiologyValuesInoderableDataset3.map((item, index) =>
                <Tr colSpan={4} key={index}>
                    {/* <div style={{ display: 'flex', paddingBottom: '2px' }}>
                        <div>
                            <Nabl item={item} />
                        </div>
                        <div style={{ width: "2.64813in", fontWeight: "bold", paddingLeft: "2pt" }}>
                            {item?.Name}
                        </div>
                        <div style={{ width: "0.195in", fontWeight: "bold", textAlign: "center" }}>:</div>
                        <div colSpan={2} style={{ width: "3.28417in", paddingLeft: "2pt" }}>
                            {item?.Value}
                        </div>
                    </div> */}
                    <div
                        style={{
                            // position: 'absolute',
                            // top: '0.35254in',
                            // left: '0.04761in',
                            width: '6.76873in',
                            // height: '0.0625in',
                            // zIndex: 9,
                            border: 'none',
                            paddingLeft:'10px'
                        }}
                    >
                        {/* First Row */}
                        <div style={{ display: 'flex', flexDirection: 'row' }}>
                            {/* Image */}
                            <div style={{ width: '0.22028in', height: '0.03125in' }}>
                                <Nabl item={item} />
                            </div>

                            {/* Name */}
                            <div style={{ width: '2.87806in', padding: '2pt', border: 'none' }}>
                                <span style={{ fontWeight: 'bold' }}>{item?.Name}</span>
                                <span style={{ fontWeight: 'bold' }}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                            </div>

                            {/* Colon */}
                            <div style={{ width: '0.24039in', padding: '2pt', border: 'none', textAlign: 'center' }}>
                                <span style={{ fontWeight: 'bold' }}>:</span>
                            </div>

                            {/* Value */}
                            <div style={{ width: '2.20979in', padding: '2pt', border: 'none' }}>
                                {item?.Value}
                            </div>

                            {/* Empty Cell */}
                            <div style={{ width: '1.22021in' }} />
                        </div>


                    </div>

                </Tr>
            )}
            {randDReportValues && randDReportValues.length > 0 &&
                <tr>
                    <td colSpan={4}>
                        <div style={{ display: 'flex', paddingLeft:'10px' }}>
                            <div
                                style={{
                                    // position: 'absolute',
                                    // top: '0.55948in',
                                    // left: '0.04761in',
                                    width: '0.56719in',
                                    // height: '0.06573in',
                                    // zIndex: 7,
                                    // paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none'
                                }}
                            >
                                <span style={{ fontWeight: 'bold' }}>Result&nbsp;&nbsp;&nbsp;</span>
                            </div>
                            <div
                                style={{
                                    // position: 'absolute',
                                    // top: '0.5508in',
                                    // left: '0.67136in',
                                    width: '0.10115in',
                                    height: '0.07979in',
                                    // zIndex: 8,
                                    paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none',
                                    textAlign: 'left',
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: 'Trebuchet MS',
                                        fontSize: '9pt',
                                        fontWeight: 'bold',
                                    }}
                                >
                                    :
                                </span>
                            </div>
                        </div>
                    </td>
                </tr>}
            {randDReportValues && randDReportValues.length > 0 && randDReportValues.map((item, index) =>
                <Tr colSpan={4} key={index}>
                    {/* <table className="w-100">
                        <thead>
                            <tr style={{ borderBottom: "solid 1.5pt" }}>
                                <th style={{ width: "2.81643in", fontWeight: "bold", verticalAlign: "middle", border: "1px solid" }}>
                                    Mutation Detection
                                </th>
                                <th colSpan={2} style={{ width: "4.2329in", fontWeight: "bold", textAlign: "center", verticalAlign: "middle", border: "1px solid" }}>
                                    Interpretation
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                                <tr key={index} style={{ borderBottom: "solid 1.5pt" }}>
                                    <td style={{ width: "2.81643in", fontWeight: "bold", verticalAlign: "middle", border: "1px solid" }}>
                                        {item.SignalPattern}
                                    </td>
                                    <td colSpan={2} style={{ width: "4.2329in", fontWeight: "bold", textAlign: "center", verticalAlign: "middle", border: "1px solid" }}>
                                        {item.CountedNoofcells}
                                    </td>
                                </tr>
                          
                        </tbody>
                    </table> */}
                    <div
                        style={{
                            // position: 'absolute',
                            // top: '0.66688in',
                            // left: '0.04761in',
                            width: '7.10146in',
                            // height: '0.34792in',
                            // zIndex: 10,
                            border: 'none',
                            // visibility: 'hidden',
                            paddingLeft:'10px'
                        }}
                    >
                        <div style={{ display: 'flex', flexDirection: 'row', width: '100%' }}>
                            <div style={{ width: '2.87806in', border: 'solid 1px black', borderRight: 'none' }}>
                                <div
                                    style={{
                                        padding: '2pt',
                                        // border: 'solid 1px black',
                                        textAlign: 'center',
                                        fontWeight: 'bold',
                                    }}
                                >
                                    Mutation Detection
                                </div>
                            </div>
                            <div style={{ width: '4.2234in', border: 'solid 1px black' }}>
                                <div
                                    style={{
                                        padding: '2pt',
                                        // border: 'solid 1px black',
                                        textAlign: 'center',
                                        fontWeight: 'bold',
                                    }}
                                >
                                    Interpretation
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'row', width: '100%' }}>
                            <div
                                style={{
                                    width: '2.87806in',
                                    borderLeft: 'solid 1px black',
                                    borderRight: 'none',
                                    borderBottom: 'solid 1px black',
                                    borderTop: 'none',
                                    padding: '2pt',
                                }}
                            >
                                {item.SignalPattern}
                            </div>
                            <div
                                style={{
                                    width: '4.2234in',
                                    borderLeft: 'solid 1px black',
                                    borderRight: 'solid 1px black',
                                    borderBottom: 'solid 1px black',
                                    borderTop: 'none',
                                    padding: '2pt',
                                }}
                            >
                                {item.CountedNoofcells}
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'row', width: '100%' }}>
                            <div
                                style={{
                                    width: '2.87806in',
                                    // borderLeft: 'solid 1px black',
                                    borderRight: 'none',
                                    // borderBottom: 'solid 1px black',
                                    padding: '2pt',
                                }}
                            />
                            <div
                                style={{
                                    width: '4.2234in',
                                    // borderLeft: 'solid 1px black',
                                    // borderRight: 'solid 1px black',
                                    // borderBottom: 'solid 1px black',
                                    padding: '2pt',
                                }}
                            />
                        </div>
                    </div>


                </Tr>)}
            <tr>
                <td colSpan="4" >
                    <div
                        style={{
                            // position: 'absolute',
                            // top: '1.06193in',
                            // left: '0.04042in',
                            width: '1.80777in',
                            // height: '0.01042in',
                            // zIndex: 1,
                            border: 'none',
                            paddingLeft: '2pt',
                            paddingRight: '2pt',
                            paddingTop: '2pt',
                            paddingBottom: '2pt',
                            paddingLeft:'10px'
                        }}
                    >
                        <span style={{ fontWeight: 'bold' }}>Result Interpretation:</span>
                    </div>

                </td>
            </tr>
            <Tr colSpan={4} >
                <div
                    style={{
                        // position: 'absolute',
                        // top: '1.12724in',
                        // left: '0.0675in',
                        width: '7.06659in',
                        // height: '0.76524in',
                        // border: '1px solid',
                        paddingLeft:'10px'
                    }}
                >
                    <table style={{ borderCollapse: 'collapse', width: '100%' }}>
                        <thead>
                            <tr>
                                <th style={{ width: '2.03079in', border: '1.5px solid', padding: '2pt' }}>
                                    <span style={{ fontWeight: 'bold' }}>Drug</span>
                                </th>
                                <th
                                    colSpan={2}
                                    style={{ width: '5.0358in', border: '1.5px solid', padding: '2pt' }}
                                >
                                    <span style={{ fontWeight: 'bold' }}>Drug Resistant Mutations</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ border: '1.5px solid', padding: '2pt' }}>Lamivudine (LAM)</td>
                                <td
                                    colSpan={2}
                                    style={{ border: '1.5px solid', padding: '2pt' }}
                                >
                                    rtM204I / rtM204V ± rtL180M, rtA181V/T
                                </td>
                            </tr>
                            <tr>
                                <td style={{ border: '1.5px solid', padding: '2pt' }}>Telbivudine (LdT)</td>
                                <td
                                    colSpan={2}
                                    style={{ border: '1.5px solid', padding: '2pt' }}
                                >
                                    rtM204I / rtM204V ± rtL180M, rtA181V/T
                                </td>
                            </tr>
                            <tr>
                                <td style={{ border: '1.5px solid', padding: '2pt' }}>Emtricitabine (FTC)</td>
                                <td
                                    colSpan={2}
                                    style={{ border: '1.5px solid', padding: '2pt' }}
                                >
                                    rtM204I / rtM204V ± rtL180M, rtA181V/T
                                </td>
                            </tr>
                            <tr>
                                <td style={{ border: '1.5px solid', padding: '2pt' }}>Adefovir (ADV)</td>
                                <td
                                    colSpan={2}
                                    style={{ border: '1.5px solid', padding: '2pt' }}
                                >
                                    rtA181V/T and/or rtN236T
                                </td>
                            </tr>
                            <tr>
                                <td style={{ border: '1.5px solid', padding: '2pt' }}>Tenofovir (TDF)</td>
                                <td
                                    colSpan={2}
                                    style={{ border: '1.5px solid', padding: '2pt' }}
                                >
                                    rt236T, rtA194T, rtA181V/T
                                </td>
                            </tr>
                            <tr>
                                <td style={{ border: '1.5px solid', padding: '2pt' }}>Entecavir (ETV)</td>
                                <td
                                    colSpan={2}
                                    style={{ border: '1.5px solid', padding: '2pt' }}
                                >
                                    rtM204V/I and rtL180M mutation plus either rtT184S/A/I/L or rtS202G/C, or rtM250L
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

            </Tr>
            <Tr colSpan={4}>
                <div
                    style={{
                        // position: 'absolute',
                        // top: '1.96193in',
                        // left: '0.0425in',
                        // height: '0.06043in',
                        width: '7.00922in',
                        // zIndex: 3,
                        padding: '2pt 2pt 2pt 2pt',
                        border: 'none',
                        paddingLeft:'10px'
                    }}
                >
                    <p style={{ fontWeight: 'normal' }}>
                        Presence of one or more mutations in the HBV DNA polymerase gene indicates resistance to the corresponding antiviral drug.
                    </p>
                </div>
            </Tr>
            <Tr colSpan={4}>
                <div
                    style={{
                        // position: 'absolute',
                        // top: '2.10222in',
                        // left: '0.0425in',
                        // height: '0.09375in',
                        width: '6.95922in',
                        // zIndex: 2,
                        padding: '2pt 2pt 2pt 2pt',
                        border: 'none',
                        paddingLeft:'10px'
                    }}
                >
                    <p style={{ fontWeight: 'bold' }}>Clinical Background:</p>
                    <ul>
                        <li>
                            Hepatitis B virus infection is associated with a wide spectrum of clinical manifestations ranging from acute to chronic infection, cirrhosis and hepatocellular carcinoma.
                        </li>
                        <li>
                            Lamivudine, Telbivudine, Adefovir and Emtricitabine are nucleotide/nucleoside analogues that target the reverse transcriptase activity of HBV polymerase during viral replication. Nucleotide/Nucleoside analogue therapy allows safe, long-term suppression of hepatitis B virus and is a major milestone in the treatment of chronic hepatitis B.
                        </li>
                        <li>
                            Early detection of emerging HBV drug resistance mutations helps to monitor lamivudine treatment, and improves therapeutic decision-making like use of adefovir rescue therapy.
                        </li>
                    </ul>
                    <p style={{ fontWeight: 'bold' }}>Clinical Utility:</p>
                    <p>
                        The test is indicated in HBV-infected patients and patients undergoing Nucleotide/Nucleoside analogue therapy for chronic hepatitis B for rapid identification and sensitive treatment monitoring before HBV DNA and ALT concentrations increase.
                    </p>
                    <p style={{ fontWeight: 'bold' }}>Limitation of the Assay:</p>
                    <p>
                        PCR is a highly sensitive technique; common reasons for paradoxical results are contamination during specimen collection, selection of inappropriate specimen, and inherent PCR inhibitors in the sample.
                    </p>
                    <p style={{ fontWeight: 'bold' }}>Note:</p>
                    <p>
                        This test has been developed and its performance is validated at Metropolis Healthcare Ltd.
                    </p>
                    <p style={{ fontWeight: 'bold' }}>Reference:</p>
                    <ul>
                        <li>Journal of Clinical Microbiology, Vol. 44, No. 6, p. 1994–1997</li>
                        <li>Sayan et al., 2010. Hepatitis Monthly, 10(2): 141-146</li>
                        <li>Wu et al., 2009. US Gastroenterology &amp; Hepatology Review, 5:11-17</li>
                        <li>North American Journal of Medicine and Science, Vol. 4 No.1, p. 35-43</li>
                    </ul>
                </div>
            </Tr>
        </Page>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes ,templateId} = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),//dataset2
            getBarcode(pVisitId, orgId)//pGetReportBarcodeDetails
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [groupNameFish, randDReportValues, methodNameAndSample, molecularBiologyValuesInoderableDataset3, ...imageSourceResponses] = await Promise.all([getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getMolecularBiologyRandDReportValues(pVisitId, orgId, templateId, accession()), getMethodNameAndSample(pVisitId, orgId, templateId, accession()), getDataset3(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = randDReportValues.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.Groupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.Groupid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 72), ...interpretation]);
            let interpretationList = interpretationRes.flat()
                .map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, groupNameFish, randDReportValues, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", methodNameAndSample, molecularBiologyValuesInoderableDataset3, stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], groupNameFish: [], randDReportValues: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', probeResultSNew: [], methodNameAndSample: [], molecularBiologyValuesInoderableDataset3: [], stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], groupNameFish: [], randDReportValues: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', probeResultSNew: [], methodNameAndSample: [], molecularBiologyValuesInoderableDataset3: [], stationary: false },
        };
    }
}