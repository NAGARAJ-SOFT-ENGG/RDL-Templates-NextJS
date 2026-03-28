import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getMethodNameandSample } from "@/services/template31-services";
import { getRandDReportvaluesT1900 } from "@/services/template41-service";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 *
 * template No   : 81
 * template name : MERRF
 *
 */

const Template81 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary }) => {
    return (
        <>
            {data && data.length > 0 &&
                <Page templateId={81} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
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
                                    <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }} colSpan={3}>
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
                                    <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }} colSpan={3}>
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
                        <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    Results
                                </p>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td colSpan={5}>
                            <table style={{ borderCollapse: 'collapse', width: '90%', fontSize: '10pt', marginLeft: '22px !important' }}>
                                <tbody>
                                    <tr style={{ height: '0.20833in' }}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                            Mitochondrial Genes
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                            Reported Mutations
                                        </td>

                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                            Mutations Observed
                                        </td>
                                    </tr>
                                    <tr style={{ height: '0.13526in' }}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            tRNA Lys
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                            {data[0]?.NAME}
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                            {data[0]?.Value}
                                        </td>
                                    </tr>
                                    <tr style={{ height: '0.13526in' }}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            tRNA Lys
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                            {data[1]?.NAME}
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                            {data[1]?.Value}
                                        </td>
                                    </tr>
                                    <tr style={{ height: '0.13526in' }}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            tRNA Lys
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                            {data[2]?.NAME}
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                            {data[2]?.Value}
                                        </td>
                                    </tr>
                                    <tr style={{ height: '0.13526in' }}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            tRNA His
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                            {data[3]?.NAME}
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                            {data[3]?.Value}
                                        </td>
                                    </tr>

                                </tbody>
                            </table>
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
                                    Interpretation:
                                </p>
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td style={{ paddingLeft: "26px", fontSize: "10pt" }}>
                            <div
                                style={{

                                    paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none'
                                }}
                            >
                                <p style={{ fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                    Myoclonic Epilepsy Associated with Ragged-red Fibres (MERRF) is a rare inherited disorder characterized by myoclonus, generalized epilepsy, ataxia, and ragged-red fibres observed in histologic sections of muscle biopsy tissue. The A8344G mutation in the tRNA Lys (MTTK) gene of mitochondrial DNA accounts for about 80% of patients with typical clinical findings. Two additional mutations in the same gene, T8356C and G8363A, are present in 10% of patients. The age of onset and the clinical course for diseases caused by mitochondrial mutations are highly variable due to mitochondrial heteroplasmy ie. concurrent presence of wild type and mutant mitochondrial DNA in tissues and cells. The heteroplasmy also underlies the phenotypic variability characteristics of mitochondrial diseases.However symptomatic mitochondrial diseases generally reflect presence of 70-80% mutant mitochondrial DNA in the cells.                    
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
                                    Test Indications:
                                </p>
                            </div>
                        </td>
                    </tr>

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
                                <p style={{ fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                    The test is indicated in individuals with multisystem organ involvement and / or children with unidentified complex neurologic features.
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
                                    Test Specifications:
                                </p>
                            </div>
                        </td>
                    </tr>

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
                                <p style={{ fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                    DNA PCR is used in diagnostic testing for MERFF by mutation analysis of mitochondrial A8344G, T8356C and G8363A mutation in the tRNA Lys (MTTK) gene, followed by direct nucleotide sequencing of the PCR products. A negative result does not rule out the diagnosis of MERRF.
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
                                    Clinical Significance:
                                </p>
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={3} style={{ paddingLeft: "26px", fontSize: "10pt" }}>
                            <div
                                style={{

                                    paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none'
                                }}
                            >
                                <p style={{ fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                    Detection of the mutations in a symptomatic individual is indicative of the mitochondrial disease.However,100% genotype phenotype correlation is not observed i.e. every case of the disease may not show the characteristic mutation, nor the detected mutation be invariably associated with MERFF.                                 </p>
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
                                    Limitation of the Assay:
                                </p>
                                <ul>
                                    <li>
                                        Presence of PCR inhibitors in the sample prevent mitochondrial DNA amplification for mutation detection. Rare, novel mutations may not be detected by the specific assay. If the mitochondrial DNA heteroplasmy favours wild type DNA, the MERFF associated mutations may not be detected.
                                    </li>
                                    <li>
                                        Genetic counseling is recommended in patients and family members of maternal descent.
                                    </li>
                                </ul>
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
                                    References:
                                </p>
                                <ul>
                                    <li>
                                        Shoffner JM, Lott MT, Wallace DC et al. Myoclonic epilepsy and ragged-red fiber disease (MERRF) is associated with a mitochondrial DNA tRNA(Lys) mutation. Cell 1990; 61:931 937.
                                    </li>
                                    <li>
                                        Noer AS, Sudoyo H, Lertrit P et al. A tRNA(Lys) mutation in the mtDNA is the causal genetic lesion underlying myoclonic epilepsy and ragged-red fiber (MERRF) syndrome. Am J Hum Genet 1991; 49:715-722.
                                    </li>
                                </ul>
                            </div>
                        </td>
                    </tr>
   {/* <tr>
                        <td>
                            {data && data.length > 0 && data.map((item, index) => {
                                if (item.Interpretation && item.Interpretation.trim() !== "") {
                                    // Clean up unwanted spaces and <br> tags (including <br type="_moz" />) in Interpretation
                                    const cleanedInterpretation = item.Interpretation
                                        .replace(/\s+/g, ' ')                // Replace multiple spaces with a single space
                                        .replace(/<br\s*[^>]*\/?>/gi, '');   // Remove all <br> tags, including those with attributes

                                    return (
                                        <tr key={index}>
                                            <td colSpan={4} style={{ fontSize: '10pt', width: '7.34618in', display: 'flex' }}>
                                                <span dangerouslySetInnerHTML={{ __html: cleanedInterpretation }} />
                                            </td>
                                        </tr>
                                    );
                                }
                                return null;
                            })}
                        </td>
                    </tr> */}

                  

                </Page >
            }


        </>
    );
};

export default Template81;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let accession = () => accessionNumber

        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [groupNameForFish, methodNameAndSample, data, ...imageSourceResponses] = await Promise.all([
                getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()),
                getMethodNameandSample(pVisitId, orgId, templateId, accession()),
                getRandDReportvaluesT1900(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            const interpretation = data.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.Groupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.Groupid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 49), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, methodNameAndSample, groupNameForFish, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };

        } else {
            return {
                props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            }
        }
    } catch (e) {
        return {
            props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
        };
    }
}
