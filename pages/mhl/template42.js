import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonMethodNameAndSample, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
// import { getMethodNameAndSample, getRandDReportValues } from "@/services/p2694";
// import { getRanddReportValuesInter, getRanddReportValuesP2696 } from "@/services/p2696";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getSubAnalyticalChemistryGroupNameForFish } from "@/services/sub-analytical-chemistry";
import { getMethodNameandSample, getRandDReportvalues } from "@/services/template31-services";
import { getRandDReportValuesT2907 } from "@/services/template42-services";
// import { getRandDReportvalues } from "@/services/template49-services";
// import { getMethodNameandSample } from "@/services/template83-services";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 * 
 * template No   : 42
 * template name : T2907
 * 
 */

const Template42 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image, stationary }) => {


    return (
        <>
            {data && data.length > 0 && <Page templateId={42} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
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

                {/* table */}
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: '10pt' }}>
                        <table style={{}}>
                            <thead>
                                <tr>
                                    <th style={{ width: '3.63319in' }}></th>
                                    <th style={{ width: '3.63319in' }}></th>

                                </tr>
                            </thead>
                            <tbody>


                                <tr style={{}} >
                                    {data && data.length > 0 && data.map((item, index) =>
                                        <td key={index}
                                            style={{
                                                border: '1pt solid',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',

                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontWeight: 'bold',
                                                }}
                                                dangerouslySetInnerHTML={{
                                                    __html: item?.Name,
                                                }}
                                            />
                                        </td>)}

                                </tr>
                                <tr>
                                    {data && data.length > 0 && data.map((item, index) =>

                                        <td key={index}
                                            style={{
                                                border: '1pt solid',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',
                                                lineHeight:'1.1'
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontWeight: 'bold',
                                                }}
                                                dangerouslySetInnerHTML={{
                                                    __html: item?.Value,
                                                }}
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

                {/* text static */}
                <tr> 
                    <td  style={{ paddingLeft: "26px", fontSize: "10pt" }}>
                        <div style={{
                            paddingLeft: '2pt',
                            paddingRight: '2pt',
                            paddingTop: '2pt',
                            paddingBottom: '2pt',
                            border: 'none'
                        }}>
                            <p style={{lineHeight:'1.1'}}>
                                The assay detects the four most common abnormal alleles of the thiopurine methyltransferase (TPMT) gene, which are TPMT*2 (238G &gt;C), TPMT*3A (460G &gt;A + 719A &gt;G), TPMT*3B (460G &gt;A), and TPMT*3C (719A &gt;G). The status of the abnormal alleles tested is reported as not detected, heterozygous, or homozygous.
                            </p>
                        </div>
                    </td>

                </tr>

                {/* interpretation static heading */}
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

                {/* table */}
                <tr>
                    <td colSpan={4} style={{ paddingLeft: '26px', fontSize: '10pt' }}>
                        <table style={{}}>
                            <thead>
                                <tr>
                                    <th style={{ width: '3.63319in' }}></th>
                                    <th style={{ width: '3.63319in' }}></th>


                                </tr>
                            </thead>
                            <tbody>
                                <>
                                    <tr style={{ height: '0.11128in' }}>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'bold',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                }}
                                            >
                                                Genotype
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'bold',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                }}
                                            >
                                                Expected Phenotype
                                            </span>
                                        </td>
                                    </tr>

                                    <tr style={{ height: '0.11128in' }}>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',lineHeight:'1.1'
                                            }}
                                        >
                                            <div
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                }}
                                            >
                                                Homozygous wild-type (“normal”)
                                            </div>
                                           
                                            <div
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                }}
                                            >
                                                *1/*1
                                            </div>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',lineHeight:'1.1'
                                            }}
                                        >
                                            <div
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                }}
                                            >
                                                High enzyme activity.
                                                <br />
                                                Found in ~86–97% of individuals.
                                            </div>
                                        </td>
                                    </tr>

                                    <tr style={{ height: '0.11128in' }}>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',lineHeight:'1.1'
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                }}
                                            >
                                                Heterozygous
                                            </span>
                                            <br />
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                }}
                                            >
                                                *1/*2, *1/*3A, *1/*3B, *1/*3C
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',lineHeight:'1.1'
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                }}
                                            >
                                                Intermediate enzyme activity.
                                                <br />
                                                Found in ~3–14% of individuals.
                                            </span>
                                        </td>
                                    </tr>

                                    <tr style={{ height: '0.11128in' }}>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',lineHeight:'1.1'
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                }}
                                            >
                                                Homozygous Variant
                                            </span>
                                            <br />
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                }}
                                            >
                                                *2/*3A, *2/*3B, *2/*3C, *3A/*3A, *3A/*3B, *3A/*3C,
                                                <br></br>
                                                *3B/*3C
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                border: '1pt solid',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',lineHeight:'1.1'
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000',
                                                }}
                                            >
                                                Low or deficient enzyme activity.
                                                <br />
                                                Found in ~1 in 178 to 1~3736 individuals.
                                            </span>
                                        </td>
                                    </tr>

                                </>
                            </tbody>
                        </table>
                    </td>
                </tr>
                

                {/* clinical Background */}
                <>
            
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt", }} >
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                               <strong>Clinical Background:</strong>
                            <ul className="">
                                <li style={{lineHeight:'1.2',marginTop:'10px'}}>
                                    Thiopurine drugs (azathioprine, 6-mercaptopurine, and 6-thioguanine) are used to treat patients with leukemia, rheumatic disease, inflammatory bowel disease, or solid organ transplant.
                                </li>
                                <li style={{lineHeight:'1.2',marginTop:'10px'}}>
                                    TPMT (thiopurine methyltransferase) is a cytoplasmic enzyme that catalyzes the S-methylation of several thiopurine drugs.
                                </li>
                                <li style={{lineHeight:'1.2',marginTop:'10px'}}>
                                    TPMT activity exhibits genetic polymorphism in the human population, and as a result of these genetic polymorphisms, a significant fraction of the population cannot metabolize these therapeutic drugs effectively.
                                </li>
                              
                            </ul>
                        </div>
                    
                            
                    </td>
                </tr> 

                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt",marginTop:'100px' }}colSpan={4} >
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                             
                            <ul className="">
                            <li style={{lineHeight:'1.2',marginTop:'10px'}}>
                                    These people are at highest risk for side effects from the drugs, which can include damage to the bone marrow, resulting in a slow-down or cessation of white blood cell production. This can lead to infections, which can be life-threatening.
                                </li>
                                 <li style={{lineHeight:'1.2',marginTop:'10px'}}>
                                Therefore measurement of TPMT activity levels is important in understanding drug metabolism, toxicity, and therapeutic efficacy.
                                </li>
                                <li style={{lineHeight:'1.2',marginTop:'10px'}}>
                                Molecular studies have identified 4 variant alleles that together account for &gt;95% of reduced TPMT activity: TPMT*2 (238G&gt;C), TPMT*3A (460G&gt;A and 719A&gt; G), TPMT*3B (460G&gt;A), and TPMT*3C (719A&gt;G).
                                </li>
                                <li style={{lineHeight:'1.2',marginTop:'10px'}}>
                                Individuals with 2 variant alleles have low or no TPMT activity, while those with 1 variant allele have intermediate TPMT activity. Wild-type (TPMT*1) homozygotes, on the other hand, have normal enzyme activity. 
                                </li>
                            </ul>
                        </div>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <strong>Clinical Utility:</strong>
                            <ul className="py-2">
                                <li>To identify patients at risk for toxicity from thiopurine drugs.
                                </li>
                                <li>For adjustment of drug dosage or selection of alternative therapy.</li>
                            </ul>
                        </div>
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
                                <p className="py-2">This test has been developed and its performance is validated at Metropolis Healthcare Ltd.
                                </p>

                            </div>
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

                                <ul>
                                    <li>
                                        Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.
                                    </li>
                                    <li>
                                        This assay does not detect rare alleles. In addition, because the TPMT*3A allele contains the polymorphisms found in the TPMT*3B and TPMT*3C alleles, this assay cannot distinguish the TPMT*1/TPMT*3A (intermediate enzyme activity) from the TPMT*3B/TPMT*3C genotype (no or low enzyme activity). However, the TPMT*3B/TPMT*3C genotype is extremely rare.
                                    </li>
                                </ul>
                            </div>
                            <div
                                style={{

                                    paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none'
                                }}
                            >
                                <p><strong>References:</strong></p>
                                <ul>
                                    <li>    Relling et al., 2011, Clinical pharmacology and therapeutics, 89(3):387–91</li>
                                    <li>    Lorenz et al., 2012, Clin Lab.,58(9-10):959-71</li>
                                    <li>    Relling et al., 2013, Clinical Pharmacology & Therapeutics; 93(4), 324–325</li>
                                </ul>
                            </div>
                            
                    </td>
                </tr> 

                </>



            </Page>}


        </>
    );
};

export default Template42;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes , templateId} = context.query
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            let [groupNameForFish, methodNameAndSample, data, ...imageSourceResponses] = await Promise.all([getCommonGroupNameForFish(pVisitId, orgId, templateId, accession()), getMethodNameandSample(pVisitId, orgId, templateId, accession()), getRandDReportValuesT2907(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);


            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList,] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 42), getPendingListPendingItems(pVisitId, orgId),])
            let image = handleImage(stationary, orgs)
            let grouped = data.reduce((acc, item) => {
                const key = `${item.seqno}`;
                if (!acc[key]) { acc[key] = []; } acc[key].push(item);
                return acc;
            }, {});
            data = Object.values(grouped).flat().sort((a) => {
                if (a.seqno) {
                    return a.seqno ;
                }
            })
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
