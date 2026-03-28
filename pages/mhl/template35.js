/* eslint-disable react/jsx-key */
import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getRandDReportvalues, getMethodNameandSample, getGroupNameForFish } from "@/services/template35-service"
import { handleAccession, handleImage } from "@/utils/utils"
import React from "react"


/**
 * 
 * template No   : 35
 * template name : T3860
 * 
 */

const TEMPLATE_ID = 35;

export default function Template35({ pVisitId, orgId, requiredData, patientDetails, barcode, randDReportValues, accessionNumbers, imageSource, departments, draftStatus, orgs, pendingList, nablData, image, stationary, groupNameForFish, methodNameAndSample }) {

    return (
        <>

            <Page templateId={35} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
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
                            <p style={{ fontFamily: 'Tahoma', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                The CAG repeat expansion in <em>Ataxin3/ ATXN3</em> gene in SCA3 is determined by PCR and Capillary Electrophoresis on DNA sequencer followed by Fragment Analysis using GeneMapper software.
                            </p>
                            <p style={{ fontFamily: 'Tahoma', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                The accuracy of CAG repeat length may vary by +/- 1 triplet for smaller normal alleles and by +/- 3 for expanded alleles as per the reported guidelines. (Sequeiros et al; 2007)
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
                                CAG Repeat Length Interpretation in SCA3:
                            </p>
                        </div>
                    </td>
                </tr>

                <tr>
                    <td colSpan={4} className="py-2" style={{ paddingLeft: '29px' }}>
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
                                        Intermediate
                                    </td>
                                    <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                        Full Penetrance
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                        SCA3
                                    </td>
                                    <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                        11-44
                                    </td>
                                    <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                        45-59
                                    </td>
                                    <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                        61-87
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
                            <p><strong>
                                Clinical implications of SCA3 DNA Test:
                            </strong></p>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td className='no-margin-bottom' style={{ paddingLeft: '26px', fontSize: "10pt" }}>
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
                                    Autosomal Dominant Cerebellar Ataxia (ADCA) is heterogeneous group of neurodegenerative disorders with variable expression and phenotypic overlap.
                                </li>
                                <li>
                                    Spinocerebellar ataxia type 3 (SCA3), also known as Machado-Joseph disease, is a neurodegenerative disorder,and   is characterized by ataxia, external progressive ophthalmoplegia, and other neurological manifestations.
                                </li>
                                <li>
                                    The clinical manifestations of MJD can be highly variable, even among affected persons in the same family.
                                </li>
                                <li>
                                    SCA3 follows an autosomal dominant pattern of inheritance with full penetrance and anticipation phenomenon.
                                </li>
                                <li>
                                    SCA3/ MJD results from a CAG repeat expansion mutation in the ATXN3 gene. Most of the normal individuals have CAG repeats in the range of 11-44 and individuals with SCA3  usually have more than 60 CAG repeats
                                </li>
                                <li>
                                    The longer the expansion, typically the more severe the disease. In other words, longer repeat expansions tend to cause disease that begins earlier in life and shows a broader range of neurological symptoms. In most individuals with MJD, symptoms typically begin in the third to fifth decade of life but can start as early as young childhood or as late as 70 years of age.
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
                                    Diagnosis is based on the clinical picture, familial history and ultimately on genetic testing. Differential diagnosis is broad and includes other types of SCA which may have similar features.
                                </li>
                                <li>
                                    Genetic counseling is recommended in symptomatic patients or those with a family history of the disorder due to known SCA mutation, and pre-symptomatic testing should be discussed in adults.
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
                            <p><strong> Indications for SCA3 DNA Test:</strong></p>
                            <ul>
                                <li>
                                    Individuals with a family history of SCA3 who want to determine their risk.
                                </li>
                                <li>
                                    To determine whether individuals with an ataxia and slow eye movements have SCA3
                                </li>
                                <li>
                                    To differentiate individuals with SCA3 from other ataxias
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
                                This  has been developed and its performance is validated at Metropolis care Ltd.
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
                                Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.                            </p>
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
                                <li>
                                    Sequeiros et al., 2010, European Journal of Human Genetics, 18, 1188–1195
                                </li>
                                <li>
                                    Satish et al., 2012, Neurology Asia; 17(3): 213 – 21
                                </li>
                                <li>
                                    Krishna et al., 2007, Indian J Med Res 126, pp 465-470
                                </li>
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
        const { pVisitId, orgId, accessionNumber, stationary, status, templateId } = context.query;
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
            const [draftStatus, orgs, pendingList,] = await Promise.all([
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