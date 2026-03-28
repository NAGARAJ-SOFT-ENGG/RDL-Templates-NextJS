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
 * template No   : 41
 * template name : T1900
 * 
 */

const Template41 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, dataY, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image, stationary }) => {

    return (
        <>
            {data && data.length > 0 && 
            <Page templateId={41} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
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
                {dataY && dataY.length > 0 &&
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


                                    <tr style={{}} >
                                        {dataY && dataY.length > 0 && dataY.map((item, index) =>
                                            <td key={index}
                                                style={{
                                                    border: 'solid',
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
                                            </td>
                                        )}

                                        {/* </tr>
                                <tr> */}
                                        {dataY && dataY.length > 0 && dataY.map((item, index) =>

                                            <td key={index}
                                                style={{
                                                    border: 'solid',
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
                                                        __html: item?.Value,
                                                    }}
                                                />
                                            </td>
                                        )}
                                    </tr>

                                </tbody>
                            </table>


                        </td>
                    </tr>
                }
                {data && data.length > 0 &&
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: '10pt' }}>
                            {/* <div style={{ width: '7.60188in' }}> */}
                            <table style={{ borderCollapse: 'collapse', width: '7.26638in' }}>
                                <colgroup>
                                    <col style={{ width: '2.85652in' }} />
                                    <col style={{ width: '4.74536in' }} />
                                </colgroup>
                                <tbody>
                                    {/* First Row */}
                                    <tr style={{ height: '0.03125in' }}>
                                        <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>
                                            <strong>AZF Region</strong>
                                        </td>
                                        <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>
                                            <strong>STS Markers</strong>
                                        </td>
                                    </tr>
                                    {data && data.length > 0 && data.map((item, index) =>
                                        <React.Fragment key={index}>
                                            <tr style={{ height: '0.03125in' }}>
                                                <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>
                                                    {item.Name}
                                                </td>
                                                <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center' }}>
                                                    {item.Value}
                                                </td>
                                            </tr>

                                            {(item.MedicalRemarks && item.MedicalRemarks !== "") &&
                                                < tr style={{ height: '0.03125in' }}>
                                                    <td colSpan="2" style={{ border: '1px solid black', padding: '2pt', textAlign: 'left' }}>
                                                        <strong dangerouslySetInnerHTML={{ __html: `<b>Comments :</b> ${item.MedicalRemarks}` }} />
                                                    </td>
                                                </tr>}
                                        </React.Fragment>
                                    )}
                                </tbody>
                            </table>
                            {/* </div> */}
                        </td>
                    </tr>}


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
                        fontWeight: 'bold',
                        fontSize: "10pt"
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
                    <td colSpan={4}>
                        <div style={{ width: "7.34618in", paddingLeft: "23px", paddingRight: "2pt", paddingTop: "2pt", paddingBottom: "2pt", borderStyle: "none" }}>
                            <p style={{ margin: 0 }}>
                                Y-Chromosome Microdeletion PCR detects the following STS markers in the AZFa, b, c region of Y-chromosome.
                            </p>
                            <p style={{ margin: 0 }}></p>
                            <ul style={{ paddingLeft: "1em", listStyleType: "disc" }}>
                                <li>AZFa: sY81, sY84s, Y86, sY182</li>
                                <li>AZFb: sY121, sY124, sY127, sY128, sY130, sY134</li>
                                <li>AZFc: sY153, sY157, sY254, sY255, sY145, sY152</li>
                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4}>
                        <div style={{ width: "7.34618in", paddingLeft: "23px", paddingRight: "2pt", paddingTop: "2pt", paddingBottom: "2pt", borderStyle: "none" }}>
                            <p style={{ margin: 0 }}></p>
                            <p style={{ margin: 0, fontWeight: "bold" }}>Interpretation:</p>
                            <p style={{ margin: 0 }}></p>
                            <ul style={{ paddingLeft: "1em", listStyleType: "disc" }}>
                                <li>Lack of detection of an AZF microdeletion greatly reduces the possibility of a Y chromosome deletion being causative for azoospermia or oligospermia.</li>
                                <li>Microdeletions in AZFa/ AZFb/ AZFc regions on Y-chromosome may result in variable phenotype of Sertoli-cell-only syndrome or azoospermia, oligospermia, and male infertility.</li>
                            </ul>
                            <p style={{ margin: 0 }}></p>
                        </div>

                    </td>
                </tr>
                <tr>
                    <td colSpan={4}>
                        <div style={{ width: "7.34618in", paddingLeft: "23px", paddingRight: "2pt", paddingTop: "2pt", paddingBottom: "2pt", borderStyle: "none" }}>
                            <p style={{ margin: 0 }}></p>
                            <p style={{ textAlign: 'left' }}>
                                <strong>Clinical implications of Y-chromosome microdeletions:</strong>
                            </p>
                            <p style={{ margin: 0 }}></p>
                            <ul style={{ paddingLeft: "1em", listStyleType: "disc" }}>

                                <li style={{ textAlign: 'left' }}>
                                    Microdeletions of the azoospermia factor (AZF) regions on the q arm of the Y chromosome are present in 5–10 percent of males with non-obstructive azoospermia or severe oligospermia. They are not found in normospermic men, proving there is clearly a cause-and-effect relationship between Y deletions and spermatogenic failure.
                                </li>
                                <li style={{ textAlign: 'left' }}>
                                    The highest frequency of Y deletions is found in azoospermic men (8-12%), followed by oligozoospermic (3-7%) men. Deletions are extremely rare with a sperm concentration &gt;5 million spermatozoa/mL (approximately 0.7%).
                                </li>
                                <li style={{ textAlign: 'left' }}>
                                    AZFc deletions are most common (approximately 65-70%), followed by deletions of the AZFb and AZFb+c or AZFa+b+c regions (25-30%). AZFa region deletions are extremely rare (5%).
                                </li>
                                <li style={{ textAlign: 'left' }}>
                                    Deletions of AZFa are rare but can be associated with a very severe phenotype and complete absence of spermatogenesis or azoospermia.
                                </li>
                                <li style={{ textAlign: 'left' }}>
                                    AZFb deletions are associated with zero probability of finding mature spermatozoa due to developmental arrest of germ cells.
                                </li>
                                <li style={{ textAlign: 'left' }}>
                                    Complete, bilateral Sertoli-cell-only (SCO) is the histological feature of AZFa deletions and 50% of AZFb deletions.
                                </li>
                                <li style={{ textAlign: 'left' }}>
                                    Patients with AZFc deletions have a slightly milder phenotype with mixed atrophy and residual spermatogenesis in about 50% of patients, although SCO is present in the majority of these patients.
                                </li>
                                <li style={{ textAlign: 'left' }}>
                                    TESE is possible in patients with AZFc deletions with a probability of recovering sperm of about 50%, but no sperm retrieval has been so far reported in patients with complete AZFa or AZFb deletions.
                                </li>
                                <li style={{ textAlign: 'left' }}>
                                    Testing for microdeletions is not necessary in men with obstructive azoospermia when ICSI is used because spermatogenesis should be normal. If a man with microdeletion wishes to proceed with ICSI, they should be advised that microdeletions will be passed to sons, but not to daughters.
                                </li>
                            </ul>


                            <p style={{ margin: 0 }}></p>
                        </div>

                    </td>
                </tr>
                <tr>
                    <td colSpan={4}>
                        <div style={{ width: "7.34618in", paddingLeft: "23px",  paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                            <p>
                                <strong>Indications for Testing:</strong>
                            </p>
                            <p>
                                The test is useful in males diagnosed with non-obstructive azoospermia or moderate to severe oligospermia, idiopathic infertility, and those undergoing testicular sperm extraction (TESE) or prior to ICSI.
                            </p>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4}>
                        <div style={{ width: "7.34618in", paddingLeft: "23px",  paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                           
                            <p>
                                <strong>Note:</strong>
                            </p>
                            <p>
                                This has been developed and its performance is validated at Metropolis Care Ltd.
                            </p>
                           
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4}>
                        <div style={{ width: "7.34618in", paddingLeft: "23px",  paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                            
                            <p>
                                <strong>Limitation of the Assay:</strong>
                            </p>
                            <p>
                                Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due to the selection of inappropriate specimens and contamination during specimen collection.
                            </p>
                            
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4}>
                        <div style={{ width: "7.34618in", paddingLeft: "23px",  paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                    
                            <p>
                                <strong>References:</strong>
                            </p>
                            <ul>
                                <li>Abilash et al., 2010, International Journal of Genetics and Molecular Biology, Vol. 2(7), pp. 147-157</li>
                                <li>Simoni et al., 2004, International Journal of Andrology, 27:240–249</li>
                                <li>Sun et al., 2012, The Journal of International Medical Research, Vol. 40, No. 1, pp. 237-248</li>
                            </ul>
                        </div>
                    </td>
                </tr>

            </Page >
            }


        </>
    );
};

export default Template41;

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
                props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], dataY: [], data: [], accessionNumbers: [], imageSource: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
            }
        }
    } catch (e) {
        return {
            props: { reportTemplate: [], pVisitId: [], methodNameAndSample: [], groupNameForFish: [], orgId: [], patientDetails: [], barcode: [], dataY: [], data: [], accessionNumbers: [], imageSource: [],  draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false },
        };
    }
}
