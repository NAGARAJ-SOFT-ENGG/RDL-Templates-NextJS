import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getRandDReportvalues } from "@/services/template49-services";
import { getMethodNameandSample } from "@/services/template83-services";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 * 
 * template No   : 49
 * template name : T3868
 * 
 */

const Template49 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image, stationary }) => {


    return (
        <>
            <Page templateId={49} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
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
                    <td colSpan={4} style={{ paddingLeft: "30px" }}>
                        <table style={{ width: '7.52193in', border: 'none', left: '0.37268in', height: '0.2566in' }}>
                            <thead>
                                <tr>
                                    <th style={{ width: '2.20779in' }}></th>
                                    <th style={{ width: '5.31414in' }}></th>
                                </tr>
                            </thead>
                            <tbody>
                                {data && data.length > 0 && data.map((item, index) =>
                                    <tr style={{ height: '0.2566in', fontSize: "10pt" }} key={index}>
                                        <td style={{ border: '1px solid', padding: '2pt' }}>
                                            <div style={{ textAlign: 'center', fontWeight: 'bold' }}>
                                                HCP5 rs2395029
                                            </div>
                                        </td>
                                        <td style={{ border: '1px solid', padding: '2pt' }}>
                                            <div style={{ textAlign: 'center', fontWeight: 'bold' }}>
                                                {/* Space and dynamic field */}
                                                {` `}
                                                {item.Value}
                                            </div>
                                        </td>
                                    </tr>)}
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




                <tr >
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
                            <p style={{ fontFamily: 'Tahoma', color: '#000000', fontStyle: 'normal', textDecoration: 'none' }}>
                                The assay detects the presence of HCP5 rs2395029 T&gt;G (valine to glycine) variant.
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
                    <td  style={{ paddingLeft: '26px', fontSize: "10pt" }}>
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
                                    A ‘Not Detected’ result indicates absence of HCP5 rs2395029 allele (T/T genotype) and predicts no increased risk for abacavir hypersensitivity.
                                </li>
                                <li>
                                    A ‘Detected’ result indicates presence of HCP5 rs2395029 allele (T/G or G/G) which is associated with HLAB*5701 genotype and predicts a significantly increased risk for Abacavir hypersensitivity. Therefore avoidance or discontinuation of abacavir is advised.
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
                                    Abacavir sulfate, or Ziagen(R), is a nucleoside reverse-transcriptase inhibitor with potent antiviral activity against HIV.
                                </li>
                                <li>
                                    Approximately 5% of individuals being treated with abacavir develop a potentially life-threatening hypersensitivity reaction. Several studies have identified a strong genetic association between human leukocyte antigen (HLA) B5701 allele and an increased risk of abacavir hypersensitivity, in the Caucasian population.
                                </li>
                                <li>
                                    Pharmacogenetic screening for the HLA B5701 allele is recommended prior to initiation of abacavir therapy.
                                </li>
                                <li>
                                    The HLA-B*5701 allele is in linkage disequilibrium (r2=1.0) with the single-nucleotide polymorphism (SNP) rs2395029 in the HCP5 gene; therefore, detection of HCP5 rs2395029 predicts the presence of HLA-B*5701.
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
                            <strong>Note:</strong>
                            <p className="py-2">This test has been developed and its performance is validated at Metropolis Healthcare Ltd.</p>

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
                            <strong >Limitation of the Assay:</strong>
                            <ul className="">
                                <li>Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due to the selection of inappropriate specimens and contamination during specimen collection.
                                </li>

                                <li>
                                    Non-genetic factors that may contribute to hypersensitivity reaction are not identified.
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
                            <p><strong>Reference:</strong></p>
                            <ul>
                                <li>Rodrıguez-Novoa et al. 2010. J Antimicrob Chemother; 65: 1567–1569</li>
                                <li>Galvan et al. 2011. Clin Chim Acta. 15;412(15-16):1382-4</li>
                                <li>Colombo et al. 2008. The Journal of Infectious Diseases; 198:864 –7</li>
                            </ul>
                        </div>

                    </td>
                </tr>


            </Page>


        </>
    );
};

export default Template49;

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
            const [data, groupNameForFish, methodNameAndSample, ...imageSourceResponses] = await Promise.all([getRandDReportvalues(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getMethodNameandSample(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList,] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 49), getPendingListPendingItems(pVisitId, orgId),])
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
