import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getMethodNameandSample, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getRandDReportValuesT2907 } from "@/services/template48-services";
// import { getRandDReportvalues } from "@/services/template49-services";
// import { getMethodNameandSample } from "@/services/template83-services";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 * 
 * template No   : 48
 * template name : T3819
 * 
 */

const Template48 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image, stationary }) => {


    return (
        <>
            <Page templateId={48} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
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
                <td style={{
                            padding: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "10pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', padding: '2pt', border: 'none' }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    Result
                                </p>
                            </div>

                    </td>
                </tr>


                <tr>
                    <td  style={{ paddingLeft: "26px",fontSize:'10pt' }} className="py-2">
                        <table style={{ width:'100%' }}>
                            <thead>
                                <tr>
                                    <th style={{ width: '2.17844in' }}></th>
                                    <th style={{ width: '4.68065' }}></th>
                                </tr>
                            </thead>
                            <tbody>
                              
                                    <tr style={{ height: '0.07275in' }}>
                                        <td  style={{
                                                    fontWeight: 'bold',
                                                    textAlign: 'center',
                                                    border: '1px solid',
                                                    paddingLeft: '2pt',
                                                    paddingRight: '2pt',
                                                    paddingTop: '2pt',
                                                    paddingBottom: '2pt',
                                                }}>
                                            <span
                                               
                                            >
                                                Factor II (G20210A) Mutation
                                            </span>
                                        </td>
                                        {data && data.length > 0 && data.map((item, index) =>
                                        <td key={index} style={{
                                                    fontWeight: 'bold',
                                                    textAlign: 'center',
                                                    border: '1px solid',
                                                    paddingLeft: '2pt',
                                                    paddingRight: '2pt',
                                                    paddingTop: '2pt',
                                                    paddingBottom: '2pt',
                                                }}>
                                            <span
                                               
                                                dangerouslySetInnerHTML={{ __html: item?.Value }}
                                            />
                                        </td>)}
                                    </tr>
                                
                            </tbody>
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
                                Interpretation
                            </p>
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
                            className="w-100"
                        >
                            <ul >
                                <li>
                                    A “Not Detected” report indicates absence of Prothrombin G20210A mutation.
                                </li>
                                <li>
                                    A “Detected – Heterozygous/ Homozygous” report indicates presence mutation in one allele or both the alleles.
                                </li>
                            </ul>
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
                            <strong>Clinical Significance and Utility:</strong>
                            <ul className="py-2">
                                <li>
                                    The Prothrombin (Factor II) gene 20210G&gt;A mutation is associated with elevated prothrombin. Higher concentrations of prothrombin lead to increased rates of thrombin generation, resulting in excessive growth of fibrin clots. Heterozygosity for 20210G&gt;A is associated with a 3-fold increased risk of venous thrombosis. Affected individuals may be candidates for antithrombotic prophylaxis.
                                </li>
                                <li>
                                    Homozygotes are rare but two copies of the mutation would increase that risk. When heterozygosity for 20210G&gt;A is combined with heterozygosity for the Factor V Leiden mutation, the relative risk for thrombosis increases further. Combination with non-genetic risk factors such as use of oral contraceptives also leads to substantial elevations in relative risk.
                                </li>

                            </ul>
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
                            <strong>Indications for Testing:</strong>
                            <ul className="py-2">
                                <li>Individuals with a personal history of venous thrombosis</li>
                                <li>Individuals with a family history of venous thrombosis</li>
                                <li>Pregnant women or women taking oral contraceptives who have had a venous thrombotic event</li>
                                <li>Individuals with family members known to have the Prothrombin G20210A mutation</li>

                            </ul>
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
                            <strong>Note:</strong>
                            <p className="py-2">This test has been developed and its performance is validated at Metropolis Healthcare Ltd.</p>

                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt" }} className="w-100">
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <strong >Limitation of the Assay:</strong>

                            <p>Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due to selection of inappropriate specimens and contamination during specimen collection.</p>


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
                                <li>Madjunkova et al., 2012 Genetic Testing and Molecular Biomarkers. Vol.16 Issue 4, pp 259-264</li>
                                <li>Hussein et al., 2012. . Journal of Thrombosis and Thrombolysis, DOI: 10.1007/s11239-012-0731-9</li>
                                <li>Bagheri et al., Archives of Gynecology and Obstetrics, Vol. 284, No. 5, 1311-1315</li>
                            </ul>
                        </div>

                    </td>
                </tr>


            </Page>


        </>
    );
};

export default Template48;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes , templateId} = context.query
        const [ patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [data, groupNameForFish, methodNameAndSample, ...imageSourceResponses] = await Promise.all([getRandDReportValuesT2907(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getMethodNameandSample(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList,] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 48), getPendingListPendingItems(pVisitId, orgId),])
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, methodNameAndSample, groupNameForFish, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };

        } else {
            return {
                props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            }
        }
    } catch (e) {
        return {
            props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], data: [], accessionNumbers: [], imageSource: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
        };
    }
}
