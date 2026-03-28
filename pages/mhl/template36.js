/* eslint-disable react/jsx-key */
import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getMethodNameandSample } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getRandDReportvalues } from "@/services/template31-services"
import { getGroupNameForFish } from "@/services/template36-service"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"


/**
 * 
 * template No   : 36
 * template name : T3972
 * 
 */

const TEMPLATE_ID = 36;

export default function Template36({ pVisitId, orgId, requiredData, patientDetails, barcode, randDReportValues, accessionNumbers, imageSource, departments, draftStatus, orgs, pendingList, nablData, image, stationary, groupNameForFish, methodNameAndSample }) {

    return (
        <>

            <Page templateId={36} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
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
                            <p style={{ fontFamily: 'Arial', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                The CAG repeat expansion in <em>CACNA1A</em> gene in SCA6 is determined by PCR and Capillary Electrophoresis on DNA sequencer followed by Fragment Analysis using GeneMapper software.
                            </p>
                            <p style={{ fontFamily: 'Arial', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                The accuracy of CAG repeat length may vary by +/- 1 triplet for smaller normal alleles and expanded alleles as per the reported guidelines (Sequeiros etal; 2007)                            </p>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td className='no-margin-bottom' colSpan={4} style={{ paddingLeft: "26px", fontSize: "10pt" }}>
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
                    <td  colSpan={4} style={{ paddingLeft: "26px", fontSize: "10pt" }}>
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
                                CAG Repeat Length Interpretation in SCA6:
                            </p>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} className="py-2">
                        <div style={{ marginLeft: '20px' }}>
                            <table style={{ width: '7.42296in', border: 'solid 1px' }}>
                                <tbody>
                                    <tr>
                                        <td style={{ width: '2.48821in', textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            Disease
                                        </td>
                                        <td colSpan={2} style={{ width: '2.48821in', textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            Number of CAG Repeats
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style={{ width: '2.48821in', border: 'solid 1px', padding: '2pt' }}></td>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            Normal
                                        </td>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            Reduced penetrance
                                        </td>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            Full Penetrance
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            SCA6
                                        </td>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            4-18
                                        </td>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            19
                                        </td>
                                        <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                            20-23
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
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
                            <p>
                                In the evaluation of inherited cerebellar ataxias or to confirm clinically diagnosed spinocerebellar ataxia Type 6 associated with the expansion of the CAG DNA repeat in the CACNA1A gene, the Complete Ataxia Evaluation is recommended unless a family member &apos; s mutation has been confirmed by prior molecular tests.
                            </p>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td className='no-margin-bottom' colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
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
                                Clinical implications of SCA6 DNA Test:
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
                            <ul>
                                <li>
                                    Autosomal Dominant Cerebellar Ataxia (ADCA) are a heterogeneous group of neurodegenerative disorders with variable expression and phenotypic overlap.
                                </li>
                                <li>
                                    Spinocerebellar Ataxia (SCA) is typically an autosomal dominant disorder characterized by gait disturbance, stance or limb incoordination, and dysarthria.
                                </li>
                                <li>
                                    Spinocerebellar ataxia type 6 (SCA6) is characterised by adult onset, slowly progressive cerebellar ataxia, dysarthria and nystagmus. Initial symptoms are gait unsteadiness, stumbling and imbalance in approximately 90% of individuals; the remainder present with dysarthria.  Symptoms progress slowly and eventually all persons have gait ataxia,upper  limb incoordination, intention tremor and dysarthria.  Dysphagia and choking are common. Diplopia occurs in approximately 50% of individuals. Others experience visual 
                                    disturbances related to 
                                </li>
                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ paddingLeft: '60px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p>
                            difficulty fixating  on moving objects, as well as horizontal gaze evoked nystagmus (70%-100%) and vertical nystagmus (65%-83%), which is observed in fewer than 10% of those with other forms of SCA. Other eye movement abnormalities, including periodic alternating nystagmus and rebound nystagmus, have also been described. Hyperreflexia and extensor plantar responses occur in up to 40%-50% of individuals with SCA6. Basal ganglia signs, such as dystonia and blepharospasm, are noted in up to 25% of individuals..                            </p>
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
                                    The age of onset ranges from 19 to 71 years. The mean age of onset is between 43 and 52 years. Age of onset and clinical picture vary even within the same family; sibs with the same size full-penetrance allele may differ in age of onset by as much as 12 years, or exhibit, at least initially, an episodic course.
                                </li>
                                <li>
                                    SCA6 results from a CAG repeat expansion mutation in the CACNA1A gene. People with SCA6 have from 20 to more than 33 CAG repeats.
                                </li>
                                <li>
                                    Anticipation has not been detected in SCA6. Penetrance is nearly 100%, although symptoms may not appear until the seventh decade.
                                </li>
                                <li>
                                    Several types of SCAs have been identified and can be diagnosed with available DNA tests: SCA1, 2, 3/MJD, 6, 7, 8, 10 and 12. Because of overlapping symptoms, the SCAs are difficult to diagnose clinically. An accurate diagnosis relies on detection of a mutation in a specific causative gene, which is typically an abnormal number of CAG trinucleotide repeats.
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
                            <p><strong> Indications for SCA6 DNA Test:</strong></p>
                            <ul>
                                <li>
                                    To differentiate individuals with SCA6 from other ataxias.                                </li>
                                <li>
                                    Individuals with a family history of SCA6 who want to determine their true risk.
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
                            <p><strong> Note</strong></p>
                            <p>
                                This test has been developed and its performance is validated at Metropolis Healthcare Ltd.
                            </p>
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
                            <p><strong> Limitation of the Assay:</strong></p>
                            <p>
                                Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.
                            </p>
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
                            <p ><strong> Genetic counseling is recommended for the patient and family members.</strong></p>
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
                            <p ><strong>Reference:</strong></p>
                            <ul >
                                <li>Sequeiros et al., 2010, European Journal of Human Genetics, 18, 1188–1195</li>
                                <li>Antoni Matilla-Duenas et al, 2011, The Spinocerebellar Ataxias: Clinical Aspects and Molecular Genetics, 356-357</li>
                            </ul>
                        </div>
                    </td>
                </tr>
            </Page>
        </>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes ,templateId} = context.query;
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
                getGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getMethodNameandSample(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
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