import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getMethodNameandSample } from "@/services/template31-services";
import { getRandDReportvaluesT1900, getRandDReportValuesYChromeT1900 } from "@/services/template41-service";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 * 
 * template No   : 58
 * template name : T4148
 * 
 */

const Template58 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, dataY, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image, stationary }) => {

    return (
        <>
            {data && data.length > 0 && 
            <Page templateId={58} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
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
                {/* results */}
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

                {/* table */}
                {data && data.length > 0 && data.map((item, index) =>
                    <tr key={index}>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: '10pt' }}>
                            <table style={{ width: '7.34618in', borderCollapse: 'collapse', marginTop: '5px' }}>
                                <colgroup>
                                    <col style={{ width: '2.17622in' }} />
                                    <col style={{ width: '5.37566in' }} />
                                </colgroup>
                                <tbody>
                                    <tr style={{ height: '0.07275in' }}>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            <strong style={{ fontWeight: 'bold' }}>HbD Punjab Mutation</strong>
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt', textAlign: 'center' }}>
                                            <strong style={{ fontWeight: 'bold' }}>{item?.Value}</strong>
                                        </td>
                                    </tr>
                                    {(item.MedicalRemarks && item.MedicalRemarks !== "") &&
                                        <tr style={{ height: '0.07292in' }}>
                                            <td colSpan={2} style={{ borderTop: '1px solid', borderBottom: 'none', borderLeft: 'none', borderRight: 'none', padding: '2pt', textAlign: 'left' }}>
                                                <div dangerouslySetInnerHTML={{ __html: `<br/><b>Comments :</b>  ${item.MedicalRemarks}` }} />
                                            </td>
                                        </tr>}
                                </tbody>
                            </table>

                        </td>
                    </tr>
                )}

                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                    item.MethodName.trim() == "" ? null :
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
                        </tr>
                )}
                <tr>
                    <td style={{
                        padding: '2pt',
                        border: 'none',
                        // fontWeight: 'bold',
                        fontSize: "10pt"
                    }} colSpan={4} className="d-flex">
                        <div style={{ width: "0.24447in" }}></div>
                        <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '7.34618in', padding: '2pt', border: 'none', marginBottom: "8px" }}>
                            <p >
                            The assay detects the β121 (GH4) Glu-Gln (GAA – CAA) mutation in the codon 121 of human beta globin gene (HBB).
                            </p>
                        </div>

                    </td>
                </tr>

                <tr>
                    <td style={{
                        padding: '2pt',
                        border: 'none',
                        fontWeight: 'bold',
                        fontSize: "10pt",
                        marginBottom: '5px'
                    }} colSpan={4} className="d-flex">
                        <div style={{ width: "0.24447in" }}></div>
                        <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                            <p style={{ fontWeight: 'bold' }}>
                                Interpretation
                            </p>
                        </div>

                    </td>
                </tr>
                {/* text static */}
                <tr>
                    <td colSpan={4} style={{ paddingLeft: '28px' }}>
                        <table style={{ padding: '2pt', borderCollapse: 'collapse', width: '7.26638in' }}>
                            <colgroup>
                                <col style={{ width: '3.33082in' }} />
                                <col style={{ width: '4.21624in' }} />
                            </colgroup>
                            <thead>
                                <tr style={{ height: '0.03125in' }}>
                                    <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>
                                        <strong>Result</strong>
                                    </td>
                                    <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>
                                        <strong>Interpretation</strong>
                                    </td>
                                </tr>

                            </thead>
                            <tbody>
                                {/* First Row */}
                                <tr style={{ height: '0.03125in' }}>
                                    <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>
                                        Not Detected
                                    </td>
                                    <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>
                                        HbD Punjab β121 Glu-Gln mutation absent
                                    </td>
                                </tr>
                                <tr style={{ height: '0.03125in' }}>
                                    <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>
                                        Detected - Heterozygous
                                    </td>
                                    <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>
                                        HbD Punjab Trait
                                    </td>
                                </tr>
                                <tr style={{ height: '0.03125in' }}>
                                    <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>
                                        Detected - Homozygous
                                    </td>
                                    <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>
                                        HbD Punjab Disease
                                    </td>
                                </tr>

                            </tbody>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td style={{
                        padding: '2pt',
                        border: 'none',
                        // fontWeight: 'bold',
                        fontSize: "10pt"
                    }} colSpan={4} className="d-flex">
                        <div style={{ width: "0.24447in" }}></div>
                        <div style={{ zIndex: 10, left: '0.33325in', width: '7.34618in', padding: '2pt', border: 'none', marginBottom: "0px" }}>
                            <p style={{}}>
                                This assay detects HbD Punjab β121 Glu-Gln mutation. Other mutations in the B-Globin gene associated with Beta-thalassemia or other hemoglobinopathies will not be detected.                            </p>
                        </div>

                    </td>
                </tr>

                <tr>
                    <td colSpan={4}>
                        <div style={{ paddingLeft: '21px', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', width: '7.57303in', border: 'none' }}>
                            <div>
                                <p style={{ textAlign: 'left' }}>
                                    <strong style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none', color: '#000000' }}>Clinical Background:</strong>
                                </p>
                                <p style={{ textAlign: 'left' }}>
                                    {/* Empty paragraph */}
                                </p>
                                <p style={{ textAlign: 'left', listStyleType: 'disc', marginLeft: '20px' }}>
                                    Hemoglobin D (HbD) Punjab [β121(GH4)Glu→Gln, GAA&gt;CAA] is one of the sub variants of Hemoglobin D. It is so named because of its higher prevalence in the Punjab region of India and Pakistan.
                                </p>
                                <p style={{ textAlign: 'left' }}>
                                    {/* Empty paragraph */}
                                </p>
                                <p style={{ textAlign: 'left', listStyleType: 'disc', marginLeft: '20px' }}>
                                    HbD Punjab trait is associated with no abnormality. There is no anemia or reticulocytosis, MCV and MCH are usually normal unless associated with an underlying iron deficiency.
                                </p>
                                <p style={{ textAlign: 'left' }}>
                                    {/* Empty paragraph */}
                                </p>
                                <p style={{ textAlign: 'left', listStyleType: 'disc', marginLeft: '20px' }}>
                                    HbD Punjab Disease (homozygous cases of HbD Punjab) can cause mild hemolytic anemia and mild to moderate splenomegaly. The anemia usually occurs in the first few months of life when fetal hemoglobin decreases and hemoglobin D increases.
                                </p>
                                <p style={{ textAlign: 'left' }}>
                                    {/* Empty paragraph */}
                                </p>
                                <p style={{ textAlign: 'left', listStyleType: 'disc', marginLeft: '20px' }}>
                                    Coinheritance of HbD with HbS or beta thalassemia produces clinically significant conditions like sickle cell anemia and chronic hemolytic anemia of moderate severity.
                                </p>
                                <p style={{ textAlign: 'left' }}>
                                    {/* Empty paragraph */}
                                </p>
                                <p style={{ textAlign: 'left', listStyleType: 'disc', marginLeft: '20px' }}>
                                    HbD Punjab in combination with β-thalassemia produces a mild to moderate disease. A subset of patients may manifest moderately severe anemia with splenomegaly and chronic hemolysis, while others may show very mild disease with no apparent clinical signs.
                                </p>
                                <p style={{ textAlign: 'left' }}>
                                    {/* Empty paragraph */}
                                </p>
                                <p style={{ textAlign: 'left', listStyleType: 'disc', marginLeft: '20px' }}>
                                    Mutation analysis aids in confirmation of HPLC findings and to resolve cases of HbD Punjab homozygous and compound heterozygotes for HbD Punjab/beta thalassemia.
                                </p>
                            </div>
                        </div>

                    </td>
                </tr>

                <tr>
                    <td colSpan={4} style={{paddingLeft:'23px'}}>
                        <table>
                            <tr>
                                <td style={{
                                    padding: '2pt',
                                    border: 'none',
                                    fontWeight: 'bold',
                                    fontSize: "10pt"
                                }} colSpan={4} className="d-flex">
                                    <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '7.34618in', padding: '2pt', border: 'none', marginBottom: "8px" }}>
                                        <p style={{ fontWeight: 'bold' }}>
                                            Note
                                        </p>
                                    </div>

                                </td>
                            </tr>

                            <tr>
                                <td style={{
                                    padding: '2pt',
                                    border: 'none',
                                    fontSize: "10pt",
                                    marginBottom: '5px'
                                }} colSpan={4} className="d-flex">
                                    <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '7.34618in', padding: '2pt', border: 'none' }}>
                                        <p style={{}}>
                                            This test has been developed and its performance is validated at Metropolis Healthcare Ltd.
                                        </p>
                                    </div>

                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>

                <tr>
                    <td colSpan={4}>
                        <table>
                            <tr>
                                <td style={{
                                    // padding: '2pt',
                                    border: 'none',
                                    paddingLeft: "18px",
                                    fontSize: "10pt"
                                }} colSpan={4} >
                                    <div className="d-flex,">
                                        <div style={{fontWeight: 'bold', zIndex: 10, left: '0.33325in', width: '7.34618in', padding: '2pt', border: 'none'}}>
                                            <p style={{ fontWeight: 'bold' }}>
                                                Limitation of the Assay:
                                            </p>
                                        </div>
                                    </div>
                                    <div className="d-flex">
                                        <div style={{ zIndex: 10, left: '0.33325in', width: '7.34618in', paddingLeft: '2pt', border: 'none' }}>
                                            <p style={{}}>
                                                Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.                                        </p>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>

                <tr>
                    <td colSpan={4}>
                        <div style={{ width: "7.34618in", paddingLeft: "21px", paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>

                            <p>
                                <strong>References:</strong>
                            </p>
                            <ul>
                                <li>Zakerinia et al., 2011, Iran Red Crescent Med J; 13(7):493-498</li>
                                <li>Bhat et al., 2012, Indian journal of clinical biochemistry : IJCB 27:2, pg 202-6</li>
                                <li>Belhoul et al., 2013, Hemoglobin. 2013;37(2):119-23</li>
                            </ul>
                        </div>
                    </td>
                </tr>
            </Page >
            }


        </>
    );
};

export default Template58;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes,templateId } = context.query
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [groupNameForFish, methodNameAndSample, dataY, data, ...imageSourceResponses] = await Promise.all([getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getMethodNameandSample(pVisitId, orgId, templateId, accession()), getRandDReportValuesYChromeT1900(pVisitId, orgId, templateId, accession()), getRandDReportvaluesT1900(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);


            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList,] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 49), getPendingListPendingItems(pVisitId, orgId),])
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, methodNameAndSample, groupNameForFish, orgId, patientDetails, barcode, dataY, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };

        } else {
            return {
                props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], dataY: [], data: [], accessionNumbers: [], imageSource: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            }
        }
    } catch (e) {
        return {
            props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], dataY: [], data: [], accessionNumbers: [], imageSource: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
        };
    }
}
