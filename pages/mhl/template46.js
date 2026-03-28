import { Page } from "@/components/mhl/page"
import Tr from "@/components/mhl/table-row"
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getMethodNameAndSample, getRandDReportValues } from "@/services/p2694"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getRandDReportvalues } from "@/services/template67-services"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
/**
 * 
 * template No   : 46
 * template name : P2707
 * 
 */

export default function Template46({ pVisitId, orgId, requiredData, patientDetails, barcode, groupNameFish, randDReportValues, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image, probeResultSNew, methodNameAndSample, stationary }) {
    return (
        <Page noHeader templateId={46} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary} >

            {groupNameFish && groupNameFish.length > 0 && groupNameFish.map((item, index) =>
                <Tr colSpan={4} key={index}>
                    <div className="row" style={{ fontFamily: "Arial", fontSize: '10pt' }}>
                        <div className="col-4 fw-bold">Test Name</div>
                        <div className="col fw-bold" dangerouslySetInnerHTML={{ __html: `: ${item?.NAME}` }} />
                    </div>
                </Tr>
            )}

            {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                <Tr colSpan={4} key={index}>
                    <div className="row pt-1" style={{ fontFamily: "Arial", fontSize: '10pt' }}>
                        <div className="col-4 fw-bold">Specimen</div>
                        <div className="col"  ><span className="fw-bold" style={{paddingRight:'6px'}}>:</span>{item?.SampleDesc}</div>
                    </div>
                </Tr>
            )}

            <Tr colSpan={4}>
                <div className="row pb-1 pt-1" >
                    <div className="col fw-bold">Results</div>
                </div>
            </Tr>

       
<tr>
    <td colSpan={4}>
        <table>
            <tbody>
            {randDReportValues && randDReportValues.length > 0 && randDReportValues.map((item, index) =>
                <>
                <tr key={index} style={{ height: "0.07275in" }}> 
                <td style={{ border: "1pt solid", padding: "2pt", textAlign: "center",width:'2.17844in' }}>
                <div style={{ fontWeight: "bold" }}>{item?.NAME}</div>
                </td>
                <td className="" style={{ border: "1pt solid", padding: "2pt", textAlign: "center",width:'4.68065in' }}>
                <div style={{ fontWeight: "bold" }}>{item?.Value}</div>
                </td>
                </tr>
                </>
            )}
            </tbody>
        </table>
    </td>
</tr>
              

            

            {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                <Tr colSpan={4} key={index}>
                    <div className="row pt-2" style={{ fontFamily: "Arial", fontSize: '10pt' }}>
                        <div className="col-4 fw-bold">Method</div>
                        <div className="col"  ><span className="fw-bold" style={{paddingRight:'6px'}}>:</span>{item?.MethodName}</div>                       
                    </div>
                </Tr>
            )}

            <Tr colSpan={4}>
                <div className="col fw-bold" style={{ fontFamily: "Arial", fontSize: '10pt' }}>Interpretation</div>
                <ul className="pt-2">
                    <li><div style={{paddingLeft:'10px'}}>A “Not Detected” report indicates absence of mutation.</div></li>
                    <li><div style={{paddingLeft:'10px',lineHeight:'1.3'}}>A “Detected – Heterozygous/ Homozygous” report indicates presence mutation in one allele or both the alleles respectively.</div></li>
                </ul>

                <div className="col fw-bold" style={{ fontFamily: "Arial", fontSize: '10pt' }}>Clinical Significance and Utility:</div>
                <ul className="pt-2">
                    <li className="pb-2 "><div style={{paddingLeft:'10px',lineHeight:'1.3'}}>Thrombophilia is an inherited or acquired susceptibility to thrombosis due to an abnormality of blood coagulation.
                        Factor V Leiden thrombophilia is the most common form of inherited thrombophilia, followed by factor II (prothrombin)-related thrombophilia. In addition, hyperhomocysteinemia, which can be caused by mutations in MTHFR, may compound the risk for thrombosis, when observed along with factor V Leiden or factor II-related thrombophilia.<br/>
                        Risks associated with thrombophilia can include deep-vein thrombosis, pulmonary embolism, and cerebral-vein thrombosis.</div></li>
                    <li><div style={{paddingLeft:'10px',lineHeight:'1.3'}}>The assay detects factor V Leiden mutation (c.1691G&gt;A or p.R506Q), factor II (prothrombin) mutation (p.G20210A), and the MTHFR variants (C677T and A1298C).</div> </li>
                </ul>
                <strong>Indications for Testing:</strong>
                <ul className="pt-2">
                    <li><div style={{paddingLeft:'10px'}}>An individual with unprovoked venous thromboembolism (VTE) before the age of 50.</div></li>
                    <li><div style={{paddingLeft:'10px'}}>An individual with recurrent VTE.</div></li>
                    <li><div style={{paddingLeft:'10px'}}>An individual with VTE at an unusual site (cerebral, mesenteric, portal, or hepatic veins).</div></li>
                    <li><div style={{paddingLeft:'10px'}}>A woman with VTE during pregnancy. </div></li>
                    <li><div style={{paddingLeft:'10px'}}>A woman with VTE associated with the use of oral contraceptives or hormone replacement therapy.</div> </li>
                    <li><div style={{paddingLeft:'10px'}}>An individual with VTE at any age in an individual with a first-degree relative with VTE before age 50.</div> </li>
                </ul>
                <p><strong>Note:</strong></p>
                    <p className="pt-2">This test has been developed and its performance is validated at Metropolis Healthcare Ltd.</p>
            </Tr>

            <Tr colSpan={4}>
                <div className="col fw-bold" style={{ fontFamily: "Arial", fontSize: '10pt' }}>Limitation of the Assay:</div>
                <p className="pt-2" style={{lineHeight:'1.3'}}>Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.</p>

                <div className="col fw-bold pt-2" style={{ fontFamily: "Arial", fontSize: '10pt' }}>References:</div>
                <ul className="pt-2">
                    <li><div style={{paddingLeft:'10px'}}>Madjunkova et al., 2012 Genetic Testing and Molecular Biomarkers. Vol.16 Issue 4, pp 259-264</div></li>
                    <li><div style={{paddingLeft:'10px'}}>Hussein et al., 2012. . Journal of Thrombosis and Thrombolysis, DOI: 10.1007/s11239-012-0731-9</div></li>
                    <li><div style={{paddingLeft:'10px'}}>Bagheri et al., Archives of Gynecology and Obstetrics, Vol. 284, No. 5, 1311-1315</div></li>
                </ul>
            </Tr>

        </Page>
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
        //datset 6
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [groupNameFish, randDReportValues, methodNameAndSample, ...imageSourceResponses] = await Promise.all([getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getRandDReportvalues(pVisitId, orgId, templateId, accession()), getMethodNameAndSample(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession();
            //pGetNablDetails
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = randDReportValues.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat();
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            //dataset 7, pending Investigation, pGetTemplateForOrgs
            const [draftStatus, orgs, pendingList, ] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 46), getPendingListPendingItems(pVisitId, orgId),]);
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, groupNameFish, randDReportValues, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", methodNameAndSample, stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], groupNameFish: [], randDReportValues: [], accessionNumbers: '', imageSource: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: '', probeResultSNew: [], methodNameAndSample: [], stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], groupNameFish: [], randDReportValues: [], accessionNumbers: '', imageSource: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: '', probeResultSNew: [], methodNameAndSample: [], stationary: false },
        };
    }
}