import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getMethodNameandSample, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getRandDReportValuesT2907 } from "@/services/template48-services";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 * 
 * template No   : 47
 * template name : T3121
 * 
 */

const Template47 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image, stationary }) => {


    return (
        <>
            {data && data.length > 0 && <Page templateId={47} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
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
                            <strong>Results</strong>

                        </div>
                    </td>
                </tr>

                <tr>
                    <td style={{ paddingLeft: "26px", fontSize: '10pt' }} >
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr>
                                    <th style={{ width: '2.18296in' }}></th>
                                    <th style={{ width: '5.41363in' }}></th>
                                </tr>
                            </thead>
                            <tbody>
                                {data && data.length > 0 && data.map((item, index) =>
                                    <React.Fragment key={index}>
                                        <tr style={{ height: '0.05208in' }}>
                                            <td style={{ border: '1px solid', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                                <span style={{ fontWeight: 'bold', textAlign: 'center', display: 'block' }}>
                                                    Sickle Cell Mutation
                                                </span>
                                            </td>
                                            <td style={{ border: '1px solid', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                                <span
                                                    style={{ fontWeight: 'bold', textAlign: 'center', display: 'block' }}
                                                    dangerouslySetInnerHTML={{ __html: item?.Value }}
                                                />
                                            </td>
                                        </tr>
                                        {item?.MedicalRemarks.trim() != '' &&
                                            <tr style={{ height: '0.05208in' }}>
                                                <td
                                                    style={{
                                                        border: 'none',
                                                        paddingLeft: '2pt',
                                                        paddingRight: '2pt',
                                                        paddingTop: '2pt',
                                                        paddingBottom: '2pt',
                                                    }}
                                                    colSpan={2}
                                                >
                                                    <span
                                                        style={{ fontWeight: 'normal', textAlign: 'left', display: 'block' }}
                                                        dangerouslySetInnerHTML={{
                                                            __html: '<br/><b>Comments :</b>' + item?.MedicalRemarks,
                                                        }}
                                                    />
                                                </td>
                                            </tr>}
                                    </React.Fragment>)}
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
                    <td style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none',
                            }}
                        >

                            <p style={{ fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none', color: '#000000' }}>The assay detects the β6 Glu-Val (GAG – GTG) mutation in the codon 6 of human beta globin gene (HBB).</p>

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
                    <td style={{ paddingLeft: "26px", fontSize: '10pt' }} className="">
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr>
                                    <th style={{ width: '3.78886in' }}></th>
                                    <th style={{ width: '3.78886in' }}></th>
                                </tr>
                            </thead>
                            <tbody>
                                <>
                                    <tr style={{ height: '0.13212in' }}>
                                        <td
                                            style={{
                                                border: '1px solid', // Reduced the border thickness
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'bold',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                    textAlign: 'center',
                                                    display: 'block',
                                                }}
                                            >
                                                Result
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1px solid', // Reduced the border thickness
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'bold',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                    textAlign: 'center',
                                                    display: 'block',
                                                }}
                                            >
                                                Interpretation
                                            </span>
                                        </td>
                                    </tr>

                                    <tr style={{ height: '0.13212in' }}>
                                        <td
                                            style={{
                                                border: '1px solid', // Reduced the border thickness
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    textAlign: 'center',
                                                    display: 'block',
                                                }}
                                            >
                                                Not Detected
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1px solid', // Reduced the border thickness
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                    textAlign: 'center',
                                                    display: 'block',
                                                }}
                                            >
                                                Sickle cell mutation β6 Glu-Val absent
                                            </span>
                                        </td>
                                    </tr>

                                    <tr style={{ height: '0.13212in' }}>
                                        <td
                                            style={{
                                                border: '1px solid', // Reduced the border thickness
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    textAlign: 'center',
                                                    display: 'block',
                                                }}
                                            >
                                                Detected - Heterozygous
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1px solid', // Reduced the border thickness
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                    textAlign: 'center',
                                                    display: 'block',
                                                }}
                                            >
                                                Sickle Cell Trait
                                            </span>
                                        </td>
                                    </tr>

                                    <tr style={{ height: '0.13212in' }}>
                                        <td
                                            style={{
                                                border: '1px solid', // Reduced the border thickness
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    textAlign: 'center',
                                                    display: 'block',
                                                }}
                                            >
                                                Detected - Homozygous
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1px solid', // Reduced the border thickness
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                    textAlign: 'center',
                                                    display: 'block',
                                                }}
                                            >
                                                Sickle Cell Disease
                                            </span>
                                        </td>
                                    </tr>
                                </>
                            </tbody>
                        </table>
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
                            <p>This assay detects Sickle cell mutation β6 Glu-Val. Other mutations in the B-Globin gene associated with Beta-thalassemia or other hemoglobinopathies will not be detected.
                            </p>
                            <strong>Clinical Background:</strong>
                            <ul className="py-2" style={{}}>
                                <li>
                                    Sickle cell disease (SCD) is an inherited red cell disorder, characterized by the tendency of haemoglobin S or sickle  haemoglobin to polymerize and assume a characteristic sickle shape.
                                </li>
                                <li>
                                    SCA involves A &gt; T point mutation in codon 6 of the β globin gene. The resulting haemoglobin S (HbS) (β6 Glu-Val) has  reduced solubility and is prone to polymerize under low oxygen tension.
                                </li>
                                <li>
                                    HbS is most common in sub-Saharan Africa, India, and the Middle East; 10 percent of African-Americans carry an HbS allele.  Homozygosity for HbS is the most common form of sickle cell disease.
                                </li>
                                <li>
                                    The detection of HbS are usually made by using electrophoresis and liquid chromatography techniques, supported by either  the sickling test or the sickle solubility test. Molecular analysis provides confirmatory evidence for the presence of  HbS.
                                </li>
                                <li>
                                    Sickle cell anemia is an autosomal recessive genetic disorder. If each parent carries one sickle hemoglobin gene (S) and  one normal gene (A), each child has a 25% chance of sickle cell anemia; and a 50% chance of having sickle cell trait.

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
                            <strong>Note:</strong>
                            <p className="py-2">This test has been developed and its performance is validated at Metropolis Healthcare Ltd.</p>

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
                            <strong >Limitation of the Assay:</strong>

                            <p>
                                Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.</p>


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
                                <li>Dhumne et al., 2011, Anthropologist, 13(1): 61-63 </li>
                                <li>Dipty et al., 2012, Indian Pediatric, 49(11): 911-3</li>
                                <li>Saleh-gohari et al., 2012,  Iranian J Publ Health, 41(10): 81-86 </li>
                            </ul>
                        </div>

                    </td>
                </tr>


            </Page>}


        </>
    );
};

export default Template47;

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
            const [data, groupNameForFish, methodNameAndSample, ...imageSourceResponses] = await Promise.all([getRandDReportValuesT2907(pVisitId, orgId, templateId, accession()), getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getMethodNameandSample(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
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
