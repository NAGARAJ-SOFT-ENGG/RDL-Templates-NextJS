/* eslint-disable react/jsx-key */
import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getCommonGroupNameForFish, getMethodNameandSample } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { getRandDReportvalues } from "@/services/template31-services"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import { getInvestigationValuesReportElectro, getmolecularbiologyvaluesforinoderable_spermDNA } from "@/services/template249-services"
import React from "react"


/**
 * 
 * template No   : 249
 * template name : InvestigationValuesSpermDNA
 * 
 */

export default function Template249({ dataSet3Values, DataSet1Values, pVisitId, orgId, requiredData, patientDetails, barcode, randDReportValues, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, groupNameForFish, methodNameAndSample }) {

    return (
        <>

            <Page templateId={249} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>


                {groupNameForFish && groupNameForFish?.length > 0 && groupNameForFish.map((item, index) => (
                    <tr id={`heading${index}`} style={{ height: '0.23489in', fontSize: "10pt", lineHeight: '1' }} key={index}>
                        <td colSpan={12} style={{ padding: '2pt', textAlign: 'center' }}>
                            <strong>


                                <div dangerouslySetInnerHTML={{ __html: `${item.NAME}` }} />
                            </strong>
                        </td>
                    </tr>
                ))}
                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) => (
                    <tr style={{ height: '0.23489in', fontSize: "10pt" }} key={index}>
                        <td colSpan={12} style={{ padding: '2pt', textAlign: 'center' }}>
                            <strong>
                                <div dangerouslySetInnerHTML={{ __html: `(${item.SampleDesc})` }} />
                            </strong>
                        </td>
                    </tr>
                ))}

                <tr>
                    <td colSpan={12} style={{ padding: '2pt', height: '0.23489in' }}>
                        <strong>RESULT :</strong>
                    </td>
                </tr>


                <tr>
                    <td style={{ width: '100%', paddingLeft: '75px' }}>
                        <table style={{ width: '100%', margin: 'auto', bordercollapse: 'collapse' }}>
                            <tr>
                                <td colSpan={12} style={{ padding: '2pt', height: '0.23489in' }}>
                                    <strong >Sperm DNA Fragmentation Index (DFI) :</strong>
                                </td>
                            </tr>


                            <tr>
                                <td colSpan={1} style={{ padding: '2pt', textAlign: 'center', height: '0.23489in', border: 'solid 2px' }}>
                                    <strong>Investigation</strong>
                                </td>
                                <td colSpan={2} style={{ padding: '2pt', textAlign: 'center', height: '0.23489in', border: 'solid 2px' }}>
                                    <strong>Observed Value</strong>
                                </td>
                                <td colSpan={3} style={{ padding: '2pt', textAlign: 'center', height: '0.23489in', border: 'solid 2px' }}>
                                    <strong>Biological Reference Interval (%)</strong>
                                </td>
                            </tr>

                            {investigationValuesReportElectro && investigationValuesReportElectro.length > 0 && investigationValuesReportElectro.map((item, index) => (
                                index == 1 &&
                                <tr key={index} style={{ height: '0.23489in', fontSize: '10pt' }}>
                                    <td colSpan={1} style={{ padding: '2pt', textAlign: 'center', height: '0.23489in', border: 'solid 2px' }}>
                                        <div dangerouslySetInnerHTML={{ __html: item.Name }} />

                                        {(!item.SampleName || item.SampleName === "") ? (
                                            (!item.MethodName || item.MethodName === "") ? "" : <br />
                                        ) : <br />}

                                        {(!item.MethodName || item.MethodName === "") ? "" : ""}

                                        {(!item.MethodName || item.MethodName === "") ? (
                                            (!item.SampleName || item.SampleName === "") ? "" : ""
                                        ) : `(${item.MethodName})`}
                                    </td>
                                    <td colSpan={2} style={{ padding: '2pt', textAlign: 'center', border: 'solid 2px' }}>
                                        {(item?.IsAbnormal === "A" || item?.IsAbnormal === "L" || item?.IsAbnormal === "P") ? (
                                            (!item?.RetestRecheck || item?.RetestRecheck === "") ? (
                                                <b><u>{`${item?.Result?.split(",")[0]}%`}</u></b>
                                            ) : (
                                                <b><u>{`${item?.Result?.split(",")[0]}% ${item?.RetestRecheck}`}</u></b>
                                            )
                                        ) : (
                                            (!item?.RetestRecheck || item?.RetestRecheck === "") ? (
                                                `${item?.Result?.split(",")[0]}%`
                                            ) : (
                                                `${item?.Result?.split(",")[0]}% ${item?.RetestRecheck}`
                                            )
                                        )}
                                    </td>


                                    <td
                                        colSpan={3}
                                        style={{ padding: '2pt', textAlign: 'center', border: 'solid 2px' }}
                                        dangerouslySetInnerHTML={{
                                            __html: (!item?.ReferenceRange?.trim() || item?.ReferenceRange?.trim() === "")
                                                ? (typeof item?.InvestigationID === "string" && item?.InvestigationID?.trim() !== "")
                                                    ? ""
                                                    : ""
                                                : item?.ReferenceRange
                                        }}
                                    ></td>
                                </tr>
                            ))}
                        </table>
                    </td>
                </tr>



                <tr >
                    <td style={{ width: '100%', paddingLeft: '75px' }}>
                        <table style={{ width: '100%', margin: 'auto', bordercollapse: 'collapse' }}>
                            <tr>
                                <td colSpan={12} style={{ padding: '2pt', height: '0.23489in' }}>
                                    <strong > Sperm Chromatin Dispersion classification (Broad categories) :</strong>
                                </td>
                            </tr>


                            <tr>
                                <td colSpan={1} style={{ padding: '2pt', textAlign: 'center', height: '0.23489in', border: 'solid 2px' }}>
                                    <strong>Broad Categories</strong>
                                </td>
                                <td colSpan={2} style={{ padding: '2pt', textAlign: 'center', height: '0.23489in', border: 'solid 2px' }}>
                                    <strong>Actual Count</strong>
                                </td>
                                <td colSpan={3} style={{ padding: '2pt', textAlign: 'center', height: '0.23489in', border: 'solid 2px' }}>
                                    <strong>Percentage (%)</strong>
                                </td>
                            </tr>

                            {molecularBiologyValuesForInoderable_SpermDNA && molecularBiologyValuesForInoderable_SpermDNA.length > 0 && molecularBiologyValuesForInoderable_SpermDNA.map((item, index) => (
                                <>
                                    {(
                                        (item.TestCode.includes("S8530_G1") || item.TestCode.includes("S8548_G2")) ||
                                        item.Name.includes("SPERM DNA FRAGMENTATION INDEX")
                                    ) ? null : (
                                        <tr key={index}>
                                            <td
                                                colSpan={1}
                                                style={{
                                                    padding: '2pt',
                                                    height: '0.33489in',
                                                    verticalAlign: 'middle',
                                                    textAlign: 'center',
                                                    border: 'solid 2px',
                                                    backgroundColor:
                                                        item.Name === "NON-FRAGMENTED" ? 'forestgreen' :
                                                            item.Name === "FRAGMENTED" ? 'indianred' :
                                                                'transparent'
                                                }}
                                            >
                                                {item.Name}
                                            </td>
                                            <td
                                                colSpan={2}
                                                style={{
                                                    padding: '2pt',
                                                    textAlign: 'center',
                                                    height: '0.33489in',
                                                    verticalAlign: 'middle',
                                                    border: 'solid 2px'
                                                }}
                                            >
                                                {item.Value}
                                            </td>
                                            <td
                                                colSpan={3}
                                                style={{
                                                    padding: '2pt',
                                                    textAlign: 'center',
                                                    height: '0.33489in',
                                                    verticalAlign: 'middle',
                                                    border: 'solid 2px'
                                                }}
                                            >
                                                {item.Percentage}
                                            </td>
                                        </tr>
                                    )}
                                </>
                            ))}
                            <br />
                        </table>

                    </td>
                </tr>
                <tr>
                    <td style={{ width: '100%', paddingLeft: '75px' }}>
                        <table style={{ width: '100%', margin: 'auto', bordercollapse: 'collapse' }}>

                            <tr>
                                <td colSpan={12} style={{ padding: '2pt', height: '0.23489in' }}>
                                    <strong >Individual Pattern Counts :</strong>
                                </td>
                            </tr>

                            <tr>
                                <td colSpan={1} style={{ padding: '2pt', textAlign: 'center', height: '0.23489in', border: 'solid 2px' }}>
                                    <strong>Individual Parameters</strong>
                                </td>
                                <td colSpan={2} style={{ padding: '2pt', textAlign: 'center', height: '0.23489in', border: 'solid 2px' }}>
                                    <strong>Actual Count</strong>
                                </td>
                                <td colSpan={3} style={{ padding: '2pt', textAlign: 'center', height: '0.23489in', border: 'solid 2px' }}>
                                    <strong>Percentage (%)</strong>
                                </td>
                            </tr>
                            {molecularBiologyValuesForInoderable_SpermDNA && molecularBiologyValuesForInoderable_SpermDNA?.length > 0 && molecularBiologyValuesForInoderable_SpermDNA.map((item, index) =>

                                <>
                                    {(item.TestCode.indexOf("S8530_G1") >= 0 || item.TestCode.indexOf("S8548_G1") >= 0) ||
                                        item.Name.includes("SPERM DNA FRAGMENTATION INDEX") ? null : (

                                        <tr>
                                            <td colSpan={1} style={{ padding: '2pt', height: '0.33489in', verticalAlign: 'middle', textAlign: 'center', border: 'solid 2px', backgroundColor: item.Name === "SPERM WITH LARGE HALOS (LH)" || item.Name === "SPERM WITH MEDIUM HALOS (MH)" ? 'forestgreen' : item.Name === "SPERM WITH SMALL HALOS (SH)" || item.Name === "SPERM WITHOUT HALOS (WH)" || item.Name === "DEGRADED" ? 'indianred' : 'transparent' }}>
                                                {item.Name}
                                            </td>
                                            <td colSpan={2} style={{ padding: '2pt', textAlign: 'center', height: '0.33489in', verticalAlign: 'middle', border: 'solid 2px' }}>
                                                {item.Value}
                                            </td>
                                            <td colSpan={3} style={{ padding: '2pt', textAlign: 'center', height: '0.33489in', verticalAlign: 'middle', border: 'solid 2px' }}>
                                                {item.Percentage}
                                            </td>
                                        </tr>)}
                                </>
                            )}
                            <br />

                        </table>


                    </td>
                </tr>
                <tr>
                    <td colSpan={12} style={{ padding: '2pt', textAlign: 'center', height: '0.23489in', marginLeft: '180px', marginTop: '10px' }}>
                        <div style={{ display: "flex", alignItems: "center", marginLeft: '180px', marginTop: '10px' }}>
                            <div
                                style={{
                                    paddingLeft: "2pt",
                                    paddingRight: "2pt",
                                    paddingTop: "4pt",
                                    paddingBottom: "2pt",
                                    backgroundColor: "forestgreen",
                                    width: "0.38089in",
                                    height: "0.39943in",
                                    marginRight: "10px"
                                }}
                            ></div>
                            <p style={{ margin: 0, marginRight: "20px" }}>Non - Fragmented</p>
                            <div
                                style={{
                                    paddingLeft: "2pt",
                                    paddingRight: "2pt",
                                    paddingTop: "4pt",
                                    paddingBottom: "2pt",
                                    backgroundColor: "indianred",
                                    width: "0.38089in",
                                    height: "0.39943in",
                                    marginRight: "10px"
                                }}
                            ></div>
                            <p style={{ margin: 0 }}>Fragmented</p>
                        </div>
                    </td>
                </tr>

                <br />

                <tr>
                    <td colSpan={12} style={{ padding: '40px', height: '0.23489in', width: '75%', marginLeft: '165px' }}>
                        <strong>METHOD :</strong>
                        <p>Sperm Chromatin Dispersion (SCD) test was introduced for evaluating sperm DNA fragmentation (Fernandez et al 2003). SCD test is a light microscopy method to evaluate the susceptibility of sperm DNA to denaturation. The test is based on the principle that sperm with fragmented DNA fail to produce the characteristic halo of dispersed DNA loops that is observed in sperm with non- fragmented DNA following acid denaturation and removal of nuclear proteins. DFI is expressed as the percent of spermatozoa with DNA fragmentation in relation to the total number of sperm counted.</p>
                    </td>
                </tr>
                <br />
                <tr>
                    <td colSpan={12} style={{ padding: '40px', paddingTop: '500px', verticalAlign: 'middle' }}>
                        <div style={{ display: 'inline-block', fontWeight: 'bold', width: '200px', marginRight: '20px' }}>
                            DNA Fragmentation Index (%) :
                        </div>

                        <div style={{ display: 'inline-block', textAlign: 'center', verticalAlign: 'middle' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', width: '220px' }}>
                                <div style={{ borderTop: "2px solid black", borderBottom: "2px solid black", width: "15px", height: "80px", borderLeft: "2px solid black" }}></div>

                                <div>
                                    <div style={{ borderBottom: '2px solid black', paddingBottom: '5px', fontSize: '14px', width: '200px' }}>
                                        No. of sperm with fragmented DNA
                                    </div>
                                    <div style={{ paddingTop: '5px', fontSize: '14px', width: '200px' }}>
                                        Total No. of Sperm evaluated
                                    </div>
                                </div>

                                <div style={{ borderTop: "2px solid black", borderBottom: "2px solid black", width: "15px", height: "80px", borderRight: "2px solid black" }}></div>
                            </div>
                        </div>

                        <div style={{ display: 'inline-block', marginLeft: '30px', fontSize: '14px', verticalAlign: 'middle' }}>
                            x 100
                        </div>
                    </td>
                </tr>
                <br />
                <tr>
                    <td colSpan={12} style={{ padding: '40px', height: '0.23489in' }}>
                        <strong>
                            Comments:
                        </strong>
                    </td>
                </tr>
                <tr>
                    <td colSpan={12} style={{ padding: '40px', height: '0.23489in' }}>
                        <ul>
                            <li>
                                Test results should be interpreted in the context of clinical findings, therapeutic history and other laboratory data.
                            </li>

                        </ul>
                    </td>
                </tr>
                <br />
                <tr>
                    <td colSpan={12} style={{ padding: '40px', height: '0.23489in' }}>
                        <strong>
                            Indication of SDF testing:
                        </strong>
                    </td>
                </tr>

                <tr>
                    <td >
                    </td>
                </tr>
                <br />

                <tr>
                    <td colSpan={12} style={{ padding: '40px', height: '0.23489in' }}>
                        <ol>
                            <li>
                                Clinical varicocele - SDF testing is recommended in patient with grade 2/3 varicocele with normal conventionalsemen parameters or in patients with grade - 1 varicocele with borderline / abnormal conventional semen parameters.
                            </li>
                            <li>
                                Unexplained infertility / IUI (Intrauterine insemination) failure / recurrent pregnancy loss.
                            </li>
                            <li>
                                Recurrent IVF and /or ICSl (lntracytoplasmic sperm injection) failure.
                            </li>
                            <li>
                                SDF testing should be offered to patient who have a modifiable lifestyle risk factor of male infertility.
                            </li>
                        </ol>
                    </td>
                </tr>

                <tr>
                    <td colSpan={12} style={{ padding: '40px', height: '0.23489in' }}>
                        <strong>
                            Clinical implication of Sperm DNA Fragmentation assay:
                        </strong>
                    </td>
                </tr>


                <tr>
                    <td colSpan={12} style={{ padding: '40px', paddingBottom: '200px', height: '0.23489in' }}>
                        <ul>
                            <li>
                                In men, the major contributing factor for sperm DNA fragmentation is oxidative stress, which can be associated with one or more of the following: Infection. Pyrexia, Elevated testicular temperature, Smoking, Alcohol, Stress, Diet, Advanced age, Varicocoele, Pollutants etc.
                            </li>
                            <li>
                                The assay offers a potentially useful information on sperm quality beyond the standard semen parameters of Concentration, motility and morphology.
                            </li>
                            <li>
                                SCD information helps in the clinical diagnosis, management and treatment of male infertility.
                            </li>
                            <li>
                                It provides prognostic value in assessing the outcome of assisted conception treatment.
                            </li>
                            <li>
                                It provides a reliable analysis of sperm DNA integrity that may help to identify men who are at risk of subfertility.
                            </li>
                            <li>
                                High rates of sperm DNA fragmentation has correlation with poor pregnancy outcome - embryos  derived  from sperm with high fragmented DNA have poor prognosis.
                            </li>
                            <li>
                                DNA fragmentation could result in initiation of apoptosis (natural cellular death) and mutation resulting in blastocyst arrest, miscarriage and abnormalities in the offspring.
                            </li>
                        </ul>
                    </td>
                </tr>
                <tr>
                    <td colSpan={12} style={{ padding: '40px', height: '0.23489in' }}>
                        <strong>
                            References:
                        </strong>
                    </td>
                </tr>
                <tr>
                    <td colSpan={12} style={{ padding: '40px', height: '0.23489in' }}>
                        <ol>
                            <li>
                                Fernandez JL, Muriel L, Goyanes V, Segrelles E. Gosalvez J, Enciso M, LaFromboise M, De Jonge C. Simple determination of  human  sperm  DNA  fragmentation  with  an  improved  sperm  chromatin  dispersion  test.Fertility    and    Sterility.    Vol    84,    Issue    4,    P833-842:    2005. DOI:https://dot.org/10.1016/j.fertnstert.2004.11.089.
                            </li>
                            <li>
                                Boushaba S, Belaaloui G. Sperm DNA fragrr entation and standard  semen  parameters  in  Algerian  infertile male partners. World J Mens Health. 2015 Apr;249(1):1-7. dot: 10.5534/wjmh.2015.249.1.1. Epub 20lS Apr 23. PMID: 2S927056; PMCID: PMC4412002.
                            </li>
                            <li>
                                Correlation analysis of sperm DNA fragmentation index with semen parameters and the effect of sperm DFI on  outcomes of  ART.  KangSheng  Liu, XiaoDong  Mao, Feng  Pan, YaJun   Chen &   Ruifang   An. Scientific Reports volume 13, Article number: 2717 (2023)
                            </li>
                            <li>
                                Comparative analysis of tests used assess sperm chromatin integrity and DNA fragmentation. Sulagna Dutta , Ralf Henkel, Ashok Agarwal PMiD: 3Z62g294 DOI: 10.1111/and.15718
                            </li>

                        </ol>
                    </td>
                </tr>

                <tr>
                    <td>

                    </td>
                </tr>
                <br />
            </Page>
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
            const [randDReportValues, groupNameForFish, investigationValuesReportElectro, molecularBiologyValuesForInoderable_SpermDNA, methodNameAndSample, ...imageSourceResponses] = await Promise.all([
                getRandDReportvalues(pVisitId, orgId, TEMPLATE_ID, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getInvestigationValuesReportElectro(pVisitId, orgId, TEMPLATE_ID, accession()),
                getmolecularbiologyvaluesforinoderable_spermDNA(pVisitId, orgId, TEMPLATE_ID, accession()),
                getMethodNameandSample(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = randDReportValues.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, 4),
                getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = []
            let image = handleImage(stationary, orgs)

            return {
                props: { molecularBiologyValuesForInoderable_SpermDNA, investigationValuesReportElectro, reportTemplate, randDReportValues, pVisitId, orgId, patientDetails, barcode, groupNameForFish, methodNameAndSample, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}