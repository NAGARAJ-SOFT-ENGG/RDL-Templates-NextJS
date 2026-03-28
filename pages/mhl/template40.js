import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { PageWithoutTable } from "@/components/mhl/pageWithoutTable"
import Tr from "@/components/mhl/table-row"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getCommonGroupNameForFish, getMethodNameandSample } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getRandDReportvalues } from "@/services/template31-services"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"



/**
 * 
 * template No   : 40
 * template name : T4151
 * 
 */

const TEMPLATE_ID = 40;


export default function Template40({ pVisitId, orgId, requiredData, patientDetails, barcode, randDReportValues, accessionNumbers, imageSource, departments, draftStatus, orgs, pendingList, nablData, image, electroImages, graphData, clientStatus, stationary, groupNameForFish, methodName }) {


    return (
        <>

            {randDReportValues && randDReportValues.length > 0 && 
            <PageWithoutTable templateId={40} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                <table className="text-dark" style={{ fontSize: '10pt' }}>
                    <thead>
                        <tr>
                            <th style={{ width: '3%' }}></th>
                            <th style={{ width: '35%' }}></th>
                            <th style={{ width: '40%' }}></th>
                            <th style={{ width: '11%' }}></th>
                            <th style={{ width: '11%' }}></th>
                        </tr>
                    </thead>
                    <tbody>
                        <>

                            <tr >
                                <td colSpan={4} style={{padding:'0'}}>
                                {groupNameForFish && groupNameForFish?.length > 0 && groupNameForFish.map((item, index) =>
                                    <table key={index}>
                                        <thead>
                                            <tr key={index}>
                                                <th style={{ width: '3%' }}></th>
                                                <th style={{ width: '39.5%' }}></th>
                                                <th style={{ width: '40%' }}></th>
                                                <th style={{ width: '11%' }}></th>
                                                <th style={{ width: '6.5%' }}></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr style={{ height: '0.23489in', fontSize: "10pt" }} key={index}>

                                                <td style={{}}>
                                                    <Nabl item={item} />
                                                </td>
                                                <td style={{ padding: '0px' }}>
                                                    <strong>
                                                        Test Name
                                                    </strong>
                                                </td>
                                                <td style={{ padding: '2pt' }} colSpan={3}>

                                                    <strong><div className="" dangerouslySetInnerHTML={{ __html: `: ${item.NAME}` }} /></strong>

                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                )}
</td>
                            </tr>
                            {methodName && methodName.length > 0 && methodName.map((item, index) =>
                                <tr style={{ height: '0.23489in', fontSize: "10pt" }} key={index}>

                                    <td >
                                    </td>
                                    <td style={{ padding: '0px' }}>
                                        <strong>
                                            Specimen
                                        </strong>
                                    </td>
                                    <td style={{ padding: '2pt' }} colSpan={3}>

                                        <div className="" dangerouslySetInnerHTML={{ __html: `: ${item.SampleDesc}` }} />


                                    </td>
                                </tr>)}

                            <tr style={{ height: '0.23489in', fontSize: "10pt" }}>

                                <td >
                                </td>
                                <td style={{ padding: '0px' }}>
                                    <strong>
                                        Results
                                    </strong>
                                </td>
                            </tr>
                            <>
                                <tr>
                                    <td colSpan={4} style={{ paddingLeft: '28px' }}>
                                        <div style={{ display: 'flex', fontSize: '10pt' }}>
                                            {randDReportValues && randDReportValues.length > 0 && randDReportValues.map((item, index) =>

                                                <div style={{ display: 'flex', flexDirection: 'column' }} key={index}>
                                                    <div style={{}}>
                                                        <div style={{ width: '3.70224in', textAlign: 'center', border: '1px solid black', padding: '2pt', fontWeight: 'bold' }}>
                                                            {/* Assuming you will replace this with the actual value */}
                                                            {item.NAME}
                                                        </div>
                                                    </div>
                                                    <div style={{ marginTop: '-1px', height: '100%' }}>

                                                        <div style={{ width: '3.70224in', height: '100%', textAlign: 'center', border: '1px solid black', padding: '2pt', fontWeight: 'bold' }}>
                                                            {/* Assuming you will replace this with the actual value */}
                                                            {item.Value}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>


                                    </td>
                                </tr>
                                {/* <tr style={{ height: '0.23489in', fontSize:'10pt' }} key={index}>
                                    <td style={{ padding: '2pt' }}></td>
                                    <td style={{ padding: '2pt', width: '0.24447in', textAlign: 'center', border:'1px solid black' }} colSpan={2}>
                                        <strong>
                                            {item.NAME}
                                        </strong>


                                    </td>

                                </tr>

                                <tr style={{ height: '0.23489in', fontSize:'10pt' }}>
                                    <td style={{ padding: '2pt' }}></td>
                                    <td style={{ padding: '2pt', width: '0.24447in', textAlign: 'center',border:'1px solid black' }} colSpan={2}>
                                        <strong>
                                           {item.Value}
                                        </strong>


                                    </td>

                                </tr> */}
                            </>

                            {methodName && methodName.length > 0 && methodName.map((item, index) =>
                                <tr style={{ height: '0.23489in', fontSize: '10pt' }} key={index}>

                                    <td >
                                    </td>
                                    <td style={{ padding: '0px' }}>
                                        <strong>
                                            Method
                                        </strong>
                                    </td>
                                    <td style={{ padding: '' }}>


                                        <div className="" dangerouslySetInnerHTML={{ __html: `: ${item.MethodName}` }} />

                                    </td>
                                </tr>)}


                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} className="py-1" style={{ padding: '0px' }}>
                                    <div style={{ width: '7.5in' }}>
                                        <p>
                                            The CAG repeat expansion in PPP2R2B gene for diagnostic confirmation of SCA12 is determined by PCR and Capillary Electrophoresis on DNA sequencer followed by Fragment Analysis using GeneMapper software.                                    </p>
                                        <p>
                                            {/* Empty paragraph */}
                                        </p>
                                        <p>
                                            The accuracy of CAG repeat length may vary by +/- 1 triplet for smaller normal alleles and by +/- 3 for expanded alleles as per the reported guidelines. (Sequeiros et al; 2007)                                    </p>
                                    </div>

                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>

                                <td >
                                </td>
                                <td style={{ padding: '0px' }}>
                                    <strong>
                                        Interpretation
                                    </strong>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>

                                <td >
                                </td>
                                <td style={{ padding: '0px' }} colSpan={4}>
                                    <strong>
                                        CAG Repeat Length Interpretation in SCA12:
                                    </strong>
                                </td>
                            </tr>

                            <tr>
                                <td colSpan={4} className="py-2" style={{ paddingLeft: '28px' }}>
                                    <table style={{ width: '7.42296in', border: 'solid 1px' }}>
                                        <tbody>
                                            <tr>
                                                <td style={{ width: '2.48821in', textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                                    Disease
                                                </td>
                                                <td colSpan={3} style={{ width: '2.48821in', textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                                    Number of CAG Repeats
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style={{ width: '2.48821in', border: 'solid 1px', padding: '2pt' }}></td>
                                                <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                                    Normal
                                                </td>
                                                <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                                    Uncertain
                                                </td>
                                                <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                                    Full Penetrance
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                                    SCA12
                                                </td>
                                                <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                                    4-32
                                                </td>
                                                <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                                    40-45
                                                </td>
                                                <td style={{ textAlign: 'center', border: 'solid 1px', padding: '2pt' }}>
                                                    51-78
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </td>
                            </tr>

                            {/* <tr style={{ fontSize: "10pt" }}>
                            <td></td>
                            <td colSpan={4} style={{padding:'0px'}}>
                                <p style={{width:'7.5in'}}>
                                    In the evaluation of inherited cerebellar ataxias or to confirm clinically diagnosed spinocerebellar ataxia Type 1 associated with the expansion of the CAG DNA repeat in the ataxin-1 gene, the Complete Ataxia Evaluation is recommended unless a family members mutation has been confirmed by prior molecular tests.
                                </p>
                            </td>
                        </tr> */}
                            <tr style={{ fontSize: "10pt" }} >
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <p style={{ width: '7.5in' }}>
                                        <strong>
                                            Clinical implications of SCA12 DNA Test:
                                        </strong>
                                    </p>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <ul style={{ width: '7.5in', marginBottom: '0px' }}>
                                        <li>
                                            Autosomal Dominant Cerebellar Ataxia (ADCA) is heterogeneous group of neurodegenerative disorders with variable expression and phenotypic overlap.                                    </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <ul style={{ width: '7.5in', marginBottom: '0px' }}>
                                        <li>
                                            Spinocerebellar ataxia type 12 (SCA12) is an autosomal dominant (AD) neurologic disorder in which tremor and ataxia are prominent signs.                                    </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <ul style={{ width: '7.5in', marginBottom: '0px' }}>
                                        <li>
                                            The world-wide frequency of SCA12 is quite low, but its prevalent is high in India. It is now believed that it is the third common cause of ADCA in India.                                    </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <ul style={{ width: '7.5in', marginBottom: '0px' }}>
                                        <li>
                                            The age of onset of SCA12 tremors is highly variable and ranges between 8-55 years of age, but seems to cluster primarily between third and fifth decade of life.                                    </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <ul style={{ width: '7.5in', marginBottom: '0px' }}>
                                        <li>
                                            SCA12 has been linked to a trinucleotide CAG repeat expansion mutation in the gene PPP2R2B.                                    </li>

                                    </ul>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <ul style={{ width: '7.5in', marginBottom: '0px' }}>
                                        <li>
                                            Individuals with PPP2R2B CAG repeats in the range of 4-32 are negative for SCA12 and those with repeats ≥51 have high probability of having SCA12.                                    </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <ul style={{ width: '7.5in', marginBottom: '0px' }}>
                                        <li>
                                            Diagnosis is based on the clinical picture, familial history and ultimately on genetic testing. Differential diagnosis is broad and includes other types of SCA which may have similar features.                                    </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <ul style={{ width: '7.5in', marginBottom: '0px' }}>
                                        <li>

                                            Genetic counseling is recommended in symptomatic patients or those with a family history of the disorder due to known SCA mutation, and pre-symptomatic testing should be discussed in adults.                                    </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <p>
                                        <strong>
                                            Indications for SCA12 DNA Test:
                                        </strong>
                                    </p>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <ul style={{ width: '7.5in' }}>
                                        <li>
                                            Individuals with a family history of SCA12 who want to determine their risk.
                                        </li>
                                        <li>
                                            To differentiate individuals with SCA12 from other ataxias.
                                        </li>

                                    </ul>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <p>
                                        <strong>
                                            Note:
                                        </strong>
                                    </p>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <p style={{ width: '7.5in' }}>
                                        This  has been developed and its performance is validated at Metropolis care Ltd.
                                    </p>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }} >
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <p>
                                        <strong>
                                            Limitation of the Assay:
                                        </strong>
                                    </p>
                                </td>
                            </tr>
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <p style={{ width: '7.5in' }}>
                                        <ul>
                                            <li>
                                                Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of  inappropriate specimens and contamination during specimen collection.                                    </li>
                                            <li>
                                                Genetic Counseling is recommended for the patient and family members.
                                            </li>
                                        </ul>                                </p>
                                </td>
                            </tr>
                            {/* <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <p style={{ width: '7.5in' }}>
                                        <strong>
                                            Genetic Counseling is recommended for the patient and family members.
                                        </strong>
                                    </p>
                                </td>
                            </tr> */}
                            <tr style={{ fontSize: "10pt" }}>
                                <td></td>
                                <td colSpan={4} style={{ padding: '0px' }}>
                                    <p><strong>References:</strong></p>
                                    <ul style={{ width: '7.5in' }}>
                                        <li>
                                            Sequeiros et al., 2010, European Journal of Human Genetics, 18, 1188–1195</li>
                                        <li>Sumathipala et al., 2013, BMC Neurology 2013, 13:39</li>
                                        <li>Spears eta al., 2010, Labmedicene, Vol. 41, No.1</li>
                                    </ul>
                                </td>
                            </tr>
                        </>
                    </tbody>
                </table>
            </PageWithoutTable>}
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
            let [randDReportValues, groupNameForFish, methodName, ...imageSourceResponses] = await Promise.all([
                getRandDReportvalues(pVisitId, orgId, TEMPLATE_ID, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getMethodNameandSample(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 40),
                getPendingListPendingItems(pVisitId, orgId),
                ])
            let departments = []
            let image = handleImage(stationary, orgs)
            let grouped = randDReportValues.reduce((acc, item) => {
                const key = `${item.Name}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            randDReportValues = Object.values(grouped).flat().sort((a) => {
                if (a.Name) {
                    return a.Name ;
                }
            })

            return {
                props: { reportTemplate, randDReportValues, pVisitId, orgId, patientDetails, barcode, groupNameForFish, methodName, accessionNumbers, imageSource, departments, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}