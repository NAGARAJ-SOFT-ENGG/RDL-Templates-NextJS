import { PageWithoutTable } from "@/components/mhl/pageWithoutTable"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getMethodNameandSample, getCommonGroupNameForFish } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getRandDReportValues } from "@/services/template34-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import { Nabl } from "@/components/mhl/Nabl"
import React from "react"
import { Page } from "@/components/mhl/page"



/**
 * 
 * template No   : 34
 * template name : T3848
 * 
 */

const TEMPLATE_ID = 34;
export default function Template34({ pVisitId, orgId, requiredData, patientDetails, barcode, randDReportValues, accessionNumbers, imageSource, departments, draftStatus, orgs, pendingList, nablData, image, stationary, groupNameForFish, methodNameAndSample }) {

    return (
        <>
            {randDReportValues && randDReportValues.length > 0 && <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    Test Name
                                </p>
                            </div>

                            <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                    :
                                </p>
                            </div>

                            <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.NAME}

                                </p>
                            </div>

                        </td>
                    </tr>)}
                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>

                    <tr style={{ height: '0.25971in', fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    Specimen
                                </p>
                            </div>

                            <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                    :
                                </p>
                            </div>

                            <div style={{ zIndex: 12, left: '2.57325in', height: '0.19073in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.SampleDesc}

                                </p>
                            </div>
                        </td>
                    </tr>)}

                <tr>
                    <td colSpan={4} style={{ paddingLeft: "26px", fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                Results
                            </p>
                        </div>

                    </td>
                </tr>


                <tr>
                    <td colSpan={4} style={{ paddingLeft: "30px" }}>
                        <table style={{ width: '95%', border: 'none', height: '0.26in' }}>
                            {randDReportValues && randDReportValues.length > 0 && (
                                <>
                                    <thead>
                                        <tr style={{ height: '0.26in', fontSize: "10pt" }}>
                                            {randDReportValues.map((item, index) => (
                                                <th key={index} style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                                    {item.Name}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            {randDReportValues.map((item, index) => (
                                                <td key={index} style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                                    {item.Value}
                                                </td>
                                            ))}
                                        </tr>
                                    </tbody>
                                </>
                            )}
                        </table>

                    </td>
                </tr>

                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                    item.MethodName.trim() == "" ? null :
                        <tr style={{ height: '0.25971in', fontSize: "10pt" }} key={index}>
                            <td style={{
                                padding: '2pt',
                                border: 'none',
                                fontWeight: 'bold',
                                fontSize: "10pt",
                                paddingTop: "5px !important",
                            }} colSpan={4} className="d-flex">
                                <div style={{ width: "0.24447in" }}></div>
                                <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                    <p style={{ fontWeight: 'bold' }}>
                                        Method
                                    </p>
                                </div>

                                <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                    <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                        :
                                    </p>
                                </div>

                                <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                    <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                        {item.MethodName}

                                    </p>
                                </div>

                            </td>
                        </tr>)}


                <tr>
                    <td  style={{ paddingLeft: "26px", fontSize: "10pt" }}>
                        <div
                            style={{
                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p style={{ fontFamily: 'Arial', color: '#000000', textDecoration: 'none' }}>
                                The CAG repeat expansion in <em>Ataxin2/ ATXN2</em> gene in SCA2 is determined by PCR and Capillary Electrophoresis on DNA sequencer followed by Fragment Analysis using GeneMapper software.                            </p>
                            <p style={{ fontFamily: 'Arial', color: '#000000', textDecoration: 'none' }}>
                                The accuracy of CAG repeat length may vary by +/- 1 triplet for smaller normal alleles and by +/- 3 for expanded alleles as per the reported guidelines. (Sequeiros et al; 2007)                            </p>

                        </div>
                    </td>


                </tr>



                <tr>
                    <td colSpan={4} style={{ paddingLeft: "26px", fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                Interpretation
                            </p>
                        </div>

                    </td>
                </tr>

                <tr>
                    <td colSpan={4} style={{ paddingLeft: "26px", fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                CAG Repeat Length Interpretation in SCA2:
                            </p>
                        </div>

                    </td>
                </tr>


                <tr>
                    <td colSpan={4} className="py-2">
                        <div style={{ paddingLeft: '22px' }}>
                            <table style={{ width: '7.42296in', border: 'solid 1px' }}>
                                <tbody>
                                    <tr>
                                        <td style={{ width: '2.48821in', textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            Disease
                                        </td>
                                        <td colSpan={4} style={{ width: '2.48821in', textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            Number of CAG Repeats
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style={{ width: '2.48821in', border: 'solid 1px', padding: '2pt' }}></td>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            Normal
                                        </td>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            Intermediate
                                        </td>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            Full Penetrance
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            SCA2
                                        </td>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            14-31
                                        </td>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            32-34
                                        </td>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            35-500
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>


                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong>
                                Clinical implications of SCA2 DNA Test:
                            </strong></p>
                        </div>
                    </td>
                </tr>

                <tr>
                    <td colSpan={2} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <ul>
                                <li>
                                    Autosomal Dominant Cerebellar Ataxia (ADCA) are a heterogeneous group of neurodegenerative disorders with variable expression and phenotypic overlap.
                                </li>
                            </ul>
                        </div>
                    </td>
                </tr>


                <tr>
                    <td colSpan={2} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <ul>
                                <li>
                                    Spinocerebellar Ataxia (SCA) is typically an autosomal dominant disorder characterized by gait disturbance, stance or limb incoordination, and dysarthria.
                                </li>

                            </ul>
                        </div>
                    </td>
                </tr>


                <tr>
                    <td colSpan={2} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <ul>
                                <li>
                                    Spinocerebellar ataxia type 2 (SCA2) is characterized by ataxia, poor coordination of hand, speech and eye movements, uncoordinated and unsteady gait.
                                </li>
                            </ul>
                        </div>
                    </td>
                </tr>


                <tr>
                    <td colSpan={2} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <ul>
                                <li>
                                    SCA2 presents in the third or fourth decade (average age 30 years; age range is from 2 to 65 years).
                                </li>
                            </ul>
                        </div>
                    </td>
                </tr>


                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <ul>
                                <li>
                                    Several types of SCAs have been identified and can be diagnosed with available DNA tests: SCA1, 2, 3/MJD, 6, 7, 8, 10 and 17. Because of overlapping symptoms, the SCAs are difficult to diagnose clinically. An accurate diagnosis relies on detection of a mutation in a specific causative gene, which is typically an abnormal number of CAG trinucleotide repeats.
                                </li>
                            </ul>
                        </div>
                    </td>
                </tr>


                <tr>
                    <td colSpan={6} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <ul>
                                <li>
                                    SCA2 results from a CAG repeat expansion mutation in the ATXN2 gene. Most of the normal individuals have CAG repeats in the range of 14 - 31 and individuals with SCA2 usually have more than 34 to 500 CAG repeats.
                                </li>
                            </ul>
                        </div>
                    </td>
                </tr>

                <tr>
                    <td colSpan={6} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <ul>
                                <li>
                                    The CAG repeat expansion is unstable and can lengthen during transmission from parent to offspring. Thus, the age can decrease from one generation to the next, a phenomenon known as anticipation.
                                </li>
                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={6} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong> Indications for SCA2 DNA Test:</strong></p>
                            <ul>
                                <li> To confirm clinical diagnosis in individuals with clinical features consistent with Spinocerebellar Ataxia</li>
                                <li> To determine risk of individuals with a family history of SCA2</li>
                                <li> To determine whether individuals with an ataxia and slow eye movements have SCA2</li>
                                <li> To differentiate individuals with SCA2 from other ataxias.</li>
                            </ul>
                        </div>

                    </td>
                </tr>

                <tr>
                    <td colSpan={6} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong> Note</strong></p>
                            <p>
                                This test has been developed and its performance is validated at Metropolis Healthcare Ltd.</p>

                        </div>

                    </td>
                </tr>

                <tr>
                    <td colSpan={6} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong> Limitation of the Assay:</strong></p>
                            <p>
                                Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due to the selection of inappropriate specimens and contamination during specimen collection. </p>
                        </div>

                    </td>
                </tr>


                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong> Genetic counseling is recommended for the patient and family members.</strong></p>

                        </div>

                    </td>
                </tr>

                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong>Reference:</strong></p>
                            <ul>
                                <li> Sequeiros et al., 2010, European Journal of Human Genetics, 18, 1188–1195</li>
                                <li>Spears et al., 2009, LabMedicine, 41, 5-9</li>
                                <li>Krishna et al., 2007, Indian J Med Res 126, pp 465-470</li>
                            </ul>
                        </div>

                    </td>
                </tr>


            </Page>}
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
        let reportTemplate =[]
        let TEMPLATE_ID = templateId;
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [randDReportValues, groupNameForFish, methodNameAndSample, ...imageSourceResponses] = await Promise.all([
                getRandDReportValues(pVisitId, orgId, TEMPLATE_ID, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getMethodNameandSample(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList,] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 4),
                getPendingListPendingItems(pVisitId, orgId), ])
            let departments = []
            let image = handleImage(stationary, orgs)

            return {
                props: { reportTemplate, randDReportValues, pVisitId, orgId, patientDetails, barcode, groupNameForFish, methodNameAndSample, accessionNumbers, imageSource, departments,  draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}