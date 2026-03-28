import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getCommonGroupNameForFish, getMethodNameandSample } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import { Nabl } from "@/components/mhl/Nabl"
import React from "react"
import { getRandDReportvalues } from "@/services/template31-services"
import { Page } from "@/components/mhl/page"
/**
 * 
 * template No   : 59
 * template name : T2323
 * 
 */


const TEMPLATE_ID = 59;
export default function Template59({ pVisitId, orgId, requiredData, patientDetails, barcode, accessionNumbers, imageSource, departments, draftStatus, orgs, pendingList, nablData, image, stationary, randDReportValues, groupNameForFish, methodNameAndSample }) {

    return (
        <>

            {randDReportValues && randDReportValues.length > 0 && <Page templateId={59} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>


                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                    <tr className="no-margin-bottom" style={{ fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                <p className="no-margin-bottom" style={{ fontWeight: 'bold' }}>
                                    Test Name
                                </p>
                            </div>
                            <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                <p className="no-margin-bottom" style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                    :
                                </p>
                            </div>
                            <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                <p className="no-margin-bottom" style={{ textAlign: 'left', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.NAME}
                                </p>
                            </div>
                        </td>
                    </tr>)}
                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                    <tr className="no-margin-bottom" style={{ height: '0.25971in', fontSize: "10pt" }} key={index}>
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                <p className="no-margin-bottom" style={{ fontWeight: 'bold' }}>
                                    Specimen
                                </p>
                            </div>
                            <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', padding: '2pt', border: 'none' }}>
                                <p className="no-margin-bottom" style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                    :
                                </p>
                            </div>
                            <div style={{ zIndex: 12, left: '2.57325in', height: '0.19073in', width: '5.3068in', padding: '2pt', border: 'none' }}>
                                <p className="no-margin-bottom" style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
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
                            <p className="no-margin-bottom" style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                Results
                            </p>
                        </div>

                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ paddingLeft: "65px" }}>
                        <table style={{ width: '85%', border: 'none', height: '0.26in' }}>
                            {randDReportValues && randDReportValues.length > 0 && (
                                <>
                                    <thead>
                                        <tr style={{ height: '0.26in', fontSize: "10pt" }}>
                                            {randDReportValues.map((item, index) => (
                                                <th key={index} style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                                    {item.NAME}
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

                <tr>
                    <td colSpan={2} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none',
                                paddingTop: "5px !important",

                            }}
                        >
                            <p><strong>
                                Method
                            </strong></p>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td  style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p>The CAG repeat expansion in Huntingtin gene (HTT), also called IT15 gene is determined by two separate PCR assays:</p>
                            <ul>
                                <li>
                                    PCR Amplification flanking CAG Repeats/ Fragment Analysis - This assay determines the accurate size of the triplet repeat – up to approximately 60 - 70 repeats and excludes amplification of CCG polymorphism which is positioned 3’ to CAG repeats and thus avoids misclassification of alleles.
                                </li>
                                <li>
                                    Triplet primed PCR (TP-PCR) – This assay indicates the absence or presence of large expansion. It is used to distinguish true homozygous cases from cases where the expanded allele failed to amplify on the direct PCR.
                                </li>
                            </ul>
                            <p>The accuracy of CAG repeat length may vary by +/- 1 repeat for alleles  42 and +/- 3 repeats for alleles  42 as per the reported guidelines (Losekoot et al; 2013).</p>

                        </div>
                    </td>
                </tr>

                {/* <tr>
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
                            <p>The accuracy of CAG repeat length may vary by +/- 1 repeat for alleles  42 and +/- 3 repeats for alleles  42 as per the reported guidelines (Losekoot et al; 2013).</p>

                        </div>
                    </td>
                </tr> */}

                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong> Clinical implications of Huntington’s Disease:</strong></p>
                            <ul>
                                <li>
                                    Huntington disease (HD) is a progressive neurodegenerative disorder that presents with motor symptoms, cognitive impairment and psychiatric disturbances.
                                </li>
                                <li>
                                    HD is caused by the expansion of an unstable polymorphic trinucleotide (CAG)n repeat in exon 1 of the HTT gene or IT15 gene, which translates into an extended polyglutamine tract in the protein and is believed to cause a dominant gain of function, leading to neuronal dysfunction and neurodegeneration.
                                </li>
                                <li>
                                    The first symptoms usually manifest between 35 and 50 years of age and the duration of the disease is between 15 and 20 years. A small number of cases present before the age of 20 (juvenile onset) and about 25% of cases present after 50 years of age.
                                </li>
                                <li>HD is inherited in an autosomal dominant fashion with an incidence of 3–10 in 100 000 in populations of Western European descent. It is much less frequent (0.1–0.4:100 000) in other populations including India.</li>
                                <li>The CAG repeat expansion is unstable and can lengthen during transmission from parent to offspring. Thus, the age can decrease from one generation to the next, a phenomenon known as anticipation.</li>

                            </ul>
                        </div>
                    </td>
                </tr>
                
                <tr>
                    <td colSpan={3} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong> Indications for HD Mutation Analysis:</strong></p>
                            <ul>
                                <li>
                                    Confirmation of clinical diagnosis in a symptomatic individual.
                                </li>
                                <li>
                                    Presymptomatic testing for adults with a family history of HD.
                                </li>
                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={5} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p><strong> Interpretation</strong></p>
                            <p><strong>Implications of different repeat ranges for the individual tested and family members</strong></p>
                        </div>
                    </td>
                </tr>


                <tr>
                    <td colSpan={8}>
                        <table style={{ borderCollapse: 'collapse', marginLeft: '22px' }}>
                            <tbody>

                                <tr style={{ height: '0.23489in', fontSize: "10pt" }} >

                                    <td style={{ padding: '0pt', border: 'solid 1px', textAlign: "center" }} colSpan={12}>
                                        <strong>Implications for individual/patient</strong>
                                    </td>
                                </tr>
                                <tr style={{ height: '0.03125in' }}>
                                    <td style={{ width: '11.5rem', textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        No. of repeats
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Diagnostic test
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Predictive test
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Implications for family members
                                    </td>
                                </tr>

                                <tr style={{ height: '0.03125in' }}>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        6–26 - Normal Allele
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Diagnosis of HD excluded
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Will not develop HD
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        No increased risk for HD
                                    </td>
                                </tr>

                                <tr style={{ height: '0.03125in' }}>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        27–35 - Intermediate Allele
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Diagnosis of HD excluded
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Will not develop HD
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Increased risk for HD
                                        (Few %; &lt;10%)
                                    </td>
                                </tr>

                                <tr style={{ height: '0.03125in' }}>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        36–39 - Reduced Penetrance
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Diagnosis of HD confirmed In Symptomatic Individuals
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        May or may not develop HD; in range of reduced penetrance
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Increased risk for HD
                                    </td>
                                </tr>

                                <tr style={{ height: '0.03125in' }}>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        40 and over – Full Penetrance
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Diagnosis of HD confirmed
                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Will develop HD                                    </td>
                                    <td style={{ textAlign: 'center', verticalAlign: 'middle', padding: '2pt', border: '1px solid black' }}>
                                        Increased risk for HD
                                    </td>
                                </tr>
                            </tbody>
                        </table>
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
                            <p><strong> Note:</strong></p>
                            <p>This  has been developed and its performance is validated at Metropolis Healthcare Ltd.</p>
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
                            <p>Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.</p>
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
                                <li>Quarrell et al., 2012, European Journal of Human Genetics, 20, 20–26</li>
                                <li>Losekoot et al., 2012, European Journal of Human Genetics, 1–7</li>
                                <li>Todorov et al., 2010, Mol Biotechnol, 45:150–154</li>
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
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes,templateId } = context.query;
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
                getRandDReportvalues(pVisitId, orgId, TEMPLATE_ID, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getMethodNameandSample(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = randDReportValues.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 4),
                getPendingListPendingItems(pVisitId, orgId),])
            let departments = []
            let image = handleImage(stationary, orgs)

            return {
                props: { reportTemplate, randDReportValues, pVisitId, orgId, patientDetails, barcode, groupNameForFish, methodNameAndSample, accessionNumbers, imageSource, departments, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}