/* eslint-disable react/jsx-key */
import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getCommonGroupNameForFish } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"
import { getValuesforNonPathology, getmolecularbiologyvaluesforinoderable_NIPT, getNIPSImage } from "@/services/template244-services";
/**
 * 
 * template No   : 256
 * template name : InvestigationValuesNonPathology_dynamic_NIPTAD_New
 * 
 */

const TEMPLATE_ID = 256;

export default function Template256({ pVisitId, orgId, nonPathology, requiredData, patientDetails, barcode, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, groupNameForFish, biologyValues, nipsImage }) {
    return (
        <>
            <Page templateId={TEMPLATE_ID} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary} >
                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) => (
                    <tr style={{ fontSize: "10pt" }} key={index}>
                        <td
                            style={{ padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "10pt", textAlign: 'center' }} colSpan={4} >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
                                <div style={{ width: "0.24447in" }}>
                                    <Nabl item={item} />
                                </div>
                                <div style={{ zIndex: 12, padding: '2pt', border: 'none', textAlign: 'center', width: '100%' }}>
                                    <p className="top-header" style={{ fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none', textAlign: 'center', margin: 0 }} colSpan={4}>
                                        {item.NAME}
                                    </p>
                                </div>
                            </div>
                        </td>
                    </tr>
                ))}
                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt", paddingLeft: '26px' }}>
                        <table style={{ width: '95%', border: 'none', borderCollapse: 'collapse' }}>
                            {biologyValues && biologyValues.length > 0 && (
                                <tbody>
                                    {biologyValues.map((item, index) => (
                                        <tr
                                            key={index}
                                            style={{
                                                height: item.Name === 'SPECIMEN TYPE' ? '0' : '0.4in',
                                                fontSize: '10pt',
                                                backgroundColor: item.Value.includes("High Risk")
                                                    ? '#FF0000' 
                                                    : item.Value.includes("Low Risk")
                                                        ? '#008000' 
                                                        : 'transparent', 
                                                marginTop: '2px'
                                            }}
                                        >
                                            <td style={{ fontWeight: 'bold', textAlign: 'left', padding: '4pt', width: '20%' }}>
                                                <p>{item.Name}</p>
                                            </td>
                                            <td style={{ textAlign: 'left', padding: '4pt', width: '50%' }}>
                                                <p>{item.Value ? `: ${item.Value}` : ''}</p>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            )}
                        </table>
                    </td>
                </tr>


                {nonPathology && nonPathology.length > 0 &&
                    <tr>
                        <td colSpan={4} style={{ fontSize: "10pt", paddingLeft: '26px' }}>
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
                                    <strong>
                                        <u>
                                            RESULT DETAILS
                                        </u>
                                    </strong>
                                </p>
                            </div>
                        </td>
                    </tr>
                }
                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt", paddingLeft: '26px' }}>
                        <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '10pt' }}>
                            {nonPathology && nonPathology.length > 0 &&

                                <tr style={{ fontSize: '10pt' }} >
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '10pt' }}>
                                        Chromosomes
                                    </td>
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '10pt' }}>
                                        Background Risk
                                    </td>
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '10pt' }}>
                                        Result/Risk<br />Assessment
                                    </td>
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '10pt' }}>
                                        Nextgen NIPS<br />test Z Score
                                    </td>
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt", textAlign: "center", fontSize: '10pt' }}>
                                        Reference interval
                                    </td>
                                </tr>
                            }
                            {nonPathology && nonPathology.length > 0 && nonPathology.map((item, index) => (
                                item.NAME && item.NAME.includes("RESULT DETAILS") && (
                                    <tr key={index} style={{ fontSize: '10pt' }}>
                                        <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontSize: '10pt' }}>
                                            <div dangerouslySetInnerHTML={{ __html: item.Attribute }} />
                                        </td>
                                        <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontSize: '10pt' }}>
                                            <div dangerouslySetInnerHTML={{ __html: item.Component }} />
                                        </td>
                                        <td
                                            style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontSize: '10pt', color: item.Component1.includes('High Risk') ? 'red' : 'inherit', }} >
                                            <div dangerouslySetInnerHTML={{ __html: item.Component1 }} />
                                        </td>

                                        <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontSize: '10pt' }}>
                                            {item.Component2}
                                        </td>
                                        <td style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontSize: '10pt' }}>
                                            {item.Component3}
                                        </td>
                                    </tr>
                                )
                            ))}
                        </table>
                    </td>
                </tr>
                {nonPathology && nonPathology.length > 0 &&

                    <tr>
                        <td colSpan={4} style={{ fontSize: "10pt", paddingLeft: '26px' }}>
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
                                    <strong>
                                        <u>
                                            SEX CHROMOSOME ANEUPLOIDIES
                                        </u>
                                    </strong>
                                </p>
                            </div>
                        </td>
                    </tr>
                }
                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt", paddingLeft: '26px' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '10pt', marginLeft: '280pt' }}>
                            {nonPathology && nonPathology.length > 0 &&

                                <tr style={{ height: "0.03125in", fontSize: '10pt' }}>
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                        Condition
                                    </td>
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                        Result/Risk<br />Assessment
                                    </td>
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                        Nextgen NIPS<br />test Z Score
                                    </td>
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                        Reference interval
                                    </td>
                                </tr>}
                            {nonPathology && nonPathology.length > 0 && nonPathology.map((item, index) => (
                                item.NAME && item.NAME.includes("SEX CHR") && (
                                    <tr key={index} style={{ height: "0.03125in", fontSize: '10pt' }}>
                                        <td style={{ border: "1px solid black", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                            <div dangerouslySetInnerHTML={{ __html: item.Attribute }} />
                                        </td>
                                        <td
                                            style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontSize: '10pt', color: item.Component.includes('High Risk') ? 'red' : 'inherit', }} >
                                            <div dangerouslySetInnerHTML={{ __html: item.Component }} />
                                        </td>
                                        <td style={{ border: "1px solid black", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                            <div style={{ fontWeight: "normal" }} dangerouslySetInnerHTML={{ __html: item.Component1 }} />
                                        </td>
                                        <td style={{ border: "1px solid black", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                            {item.Component2}
                                        </td>
                                    </tr>
                                )
                            ))}
                        </table>
                    </td>
                </tr>
                {nonPathology && nonPathology.length > 0 &&
                    <tr>
                        <td colSpan={4} style={{ fontSize: "9pt", paddingLeft: '26px' }}>
                            <div
                                style={{
                                    paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none'
                                }}
                            >
                                <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none', marginBottom: '0 !important' }}>
                                    <strong>
                                        <u>
                                            NOTE:For Autosomal Aneuploidies, kindly refer point no. 8 in comment section.

                                        </u>
                                    </strong>
                                </p>
                            </div>
                        </td>
                    </tr>
                }
                {nonPathology && nonPathology.length > 0 &&
                    <tr>
                        <td colSpan={4} style={{ fontSize: "9pt", paddingLeft: '26px' }}>
                            <div
                                style={{

                                    paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none'
                                }}
                            >
                                <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none', textAlign: 'center', marginBottom: '0 !important' }}>

                                    <strong>
                                        <u>
                                            THIS TEST DOES NOT REVEAL THE GENDER OF THE FETUS AS PER PC-PNDT ACT 2003.                                    </u>
                                    </strong>
                                </p>
                            </div>
                        </td>
                    </tr>
                }
                {nonPathology && nonPathology.length > 0 &&
                    <tr>
                        <td colSpan={4} style={{ fontSize: "9pt", paddingLeft: '26px' }}>
                            <div
                                style={{

                                    paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none'
                                }}
                            >
                                <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none', textAlign: 'center', marginBottom: '0 !important' }}>
                                    <strong>
                                        <u>
                                            Results are indicated for screening, NOT diagnosis.                                    </u>
                                    </strong>
                                </p>
                            </div>
                        </td>
                    </tr>
                }
                {nonPathology && nonPathology.length > 0 &&
                    <tr>
                        <td style={{ fontSize: "9pt", paddingLeft: '26px' }}>
                            <div
                                style={{
                                    paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis'
                                }}
                            >
                                <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none', marginBottom: '0 !important' }}>
                                    <strong>
                                        <u>
                                            Metropolis Healthcare Ltd. Is registered under Pre-Conception and Pre-Natal Diagnostic Techniques Act 2003.
                                        </u>
                                    </strong>
                                </p>
                            </div>
                        </td>
                    </tr>
                }
                {nonPathology && nonPathology.length > 0 &&

                    <tr>
                        <td colSpan={4} style={{ fontSize: "9pt", paddingLeft: '26px' }}>
                            <div
                                style={{

                                    paddingLeft: '2pt',
                                    paddingRight: '2pt',
                                    paddingTop: '2pt',
                                    paddingBottom: '2pt',
                                    border: 'none'
                                }}
                            >
                                <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none', textAlign: 'center', marginBottom: '0 !important' }}>
                                    <strong>
                                        <u>
                                            Pre and Post Genetic Counseling is recommended to interpret these results
                                        </u>
                                    </strong>
                                </p>
                            </div>
                        </td>
                    </tr>
                }
                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt", paddingLeft: '26px' }}>
                        <table style={{ width: '100%' }}>
                            {nonPathology && nonPathology.length > 0 &&
                                <tr>
                                    <td colSpan={4} style={{ fontSize: "10pt" }}>
                                        <div
                                            style={{
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                border: 'none',
                                            }}
                                        >
                                            <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none' }}>
                                                <strong>
                                                    <u>
                                                        AUTOSOMAL ANEUOPLOIDIES
                                                    </u>
                                                </strong>
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            }

                            {nonPathology && nonPathology.length > 0 &&

                                <tr style={{ fontSize: '10pt' }}>
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                        Condition
                                    </td>
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                        Result/Risk<br />Assessment
                                    </td>
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                        Nextgen NIPS<br />test Z Score
                                    </td>
                                    <td style={{ border: "1px solid black", backgroundColor: "LightSteelBlue", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                        Reference interval
                                    </td>
                                </tr>
                            }
                            {nonPathology && nonPathology.length > 0 && nonPathology.map((item, index) => (
                                item.NAME && item.NAME.includes("AUTOSOMAL") && (
                                    <tr key={index} style={{ height: "0.03125in", fontSize: '10pt' }}>
                                        <td style={{ border: "1px solid black", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                            <div dangerouslySetInnerHTML={{ __html: item.Attribute }} />
                                        </td>
                                        <td
                                            style={{ border: '1px solid black', padding: '2pt', textAlign: 'center', fontSize: '10pt', color: item.Component.includes('High Risk') ? 'red' : 'inherit', }} >
                                            <div dangerouslySetInnerHTML={{ __html: item.Component }} />
                                        </td>
                                        <td style={{ border: "1px solid black", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                            <div style={{ fontWeight: "normal" }} dangerouslySetInnerHTML={{ __html: item.Component1 }} />
                                        </td>
                                        <td style={{ border: "1px solid black", padding: "2pt 10pt", textAlign: "center", fontSize: '10pt' }}>
                                            {item.Component2}
                                        </td>
                                    </tr>
                                )
                            ))}
                        </table>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt", paddingLeft: '26px' }}>
                        <div
                            style={{
                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none',

                            }}
                        >
                            <p style={{ fontWeight: 'bold', fontStyle: 'normal', color: '#000000', textDecoration: 'none',marginTop: '10px' }}>
                                <strong>
                                    <u>
                                        Test Specification
                                    </u>
                                </strong>
                            </p>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt", paddingLeft: '26px' }}>
                        <table style={{ borderCollapse: 'collapse', fontSize: '10pt', marginLeft: '18px', width: '100%' }}>
                            <tr style={{ height: '0.23489in' }} className="py-2">
                                <td style={{ width: '1.12232in', border: '1px solid black', backgroundColor: 'LightSteelBlue', textAlign: 'center', verticalAlign: 'middle', padding: '2pt', whiteSpace: 'nowrap' }}></td>
                                <td style={{ width: '1.12232in', border: '1px solid black', backgroundColor: 'LightSteelBlue', textAlign: 'center', verticalAlign: 'middle', padding: '2pt', whiteSpace: 'nowrap' }}>PPV</td>
                                <td style={{ width: '1.12232in', border: '1px solid black', backgroundColor: 'LightSteelBlue', textAlign: 'center', verticalAlign: 'middle', padding: '2pt', whiteSpace: 'nowrap' }}>NPV</td>
                                <td style={{ width: '1.12232in', border: '1px solid black', backgroundColor: 'LightSteelBlue', textAlign: 'center', verticalAlign: 'middle', padding: '2pt', whiteSpace: 'nowrap' }}>SENSITIVITY (95% CI)</td>
                                <td style={{ width: '1.12232in', border: '1px solid black', backgroundColor: 'LightSteelBlue', textAlign: 'center', verticalAlign: 'middle', padding: '2pt', whiteSpace: 'nowrap' }}>SPECIFICITY (95% CI)</td>
                            </tr>

                            <tr style={{ height: '0.23489in' }} className="py-2">
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', backgroundColor: 'LightSteelBlue', whiteSpace: 'nowrap' }}>T21</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>&gt;99.99%</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>99.98%</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>98.73% (93.15%-99.97%)</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>&gt;99.99% (93.15%-100%)</td>
                            </tr>
                            <tr style={{ height: '0.23489in' }} className="py-2">
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', backgroundColor: 'LightSteelBlue', whiteSpace: 'nowrap' }}>T18</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>94.44%</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>&gt;99.99%</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>&gt;99.99% (89.72%-100%)</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>99.97% (99.88%-100%)</td>
                            </tr>
                            <tr style={{ height: '0.23489in' }} className="py-2">
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', backgroundColor: 'LightSteelBlue', whiteSpace: 'nowrap' }}>T13</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>95.83%</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>&gt;99.99%</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>&gt;99.99% (85.18%-100%)</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>99.98% (99.91%-100%)</td>
                            </tr>
                            <tr style={{ height: '0.23489in' }} className="py-2">
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', backgroundColor: 'LightSteelBlue', whiteSpace: 'nowrap' }}>SCAS</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>97.78%</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>99.98%</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>97.78% (88.23%-99.94%)</td>
                                <td style={{ padding: '5pt', width: '1.12232in', border: '1px solid black', textAlign: 'center', whiteSpace: 'nowrap' }}>99.98% (99.9%-100%)</td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4}>
                        <table>
                            {nipsImage && nipsImage.length > 0 && nipsImage.map((item, index) => (
                                <React.Fragment key={index}>
                                    <tr colSpan={4} style={{ fontSize: "10pt" }}>
                                        <td style={{ padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "10pt", paddingLeft: '26px' }}>

                                            <p style={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                                                <strong>
                                                    <u>
                                                        NextGen Non-Invasive Screening Test Pathway:
                                                    </u>
                                                </strong>
                                            </p>

                                        </td>
                                    </tr>

                                    <tr>
                                        <td style={{
                                            padding: '2pt', border: 'none', textAlign: 'center', paddingLeft: '26px'
                                        }}>
                                            <div style={{ zIndex: 12, width: '100%', padding: '2pt', border: 'none' }}>
                                                <img src={item.NIPS} alt="NIPS Image" style={{ height: 'auto', display: 'block', margin: '0 auto' }}
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                </React.Fragment>
                            ))}
                        </table>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt", paddingLeft: '26px' }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none',
                                marginTop: '10px', 
                            }}
                        >
                            <p>
                                <strong>
                                    <u>
                                        About NextGen NIPS test:
                                    </u>
                                </strong>
                            </p>
                            The NextGen NIPS Advanced test is a screening test which evaluates genetic information of the cell free DNA (cfDNA), the fetal-placental DNA, derived from maternal blood specimen to assess the probability of chromosomal abnormalities. The test screens for whole genome- all chromosomes including the three commonly screened conditions (Down syndrome, Edward syndrome, Patau syndrome) and sex chromosome abnormalities in the fetus. The test is intended for use in pregnant women between 10-17 weeks of pregnancy and who are at high risk for the chromosomal aneuploidies. The test involves isolation of cell free fetal DNA from maternal blood, generation of genomic DNA library, high throughput sequencing of extracted cell free fetal DNA and calculation of molecular mass of fetal DNA in chromosomes .Chromosomal aneuploidies can then be detected using bioinformatics analyses (Sage 12plex analytic program version v.1)
                        </div>
                    </td>
                </tr>


                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt", paddingLeft: '26px' }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p>
                                <strong>
                                    <u>
                                        Comments:
                                    </u>
                                </strong>
                            </p>
                            <ol>
                                <li>
                                    The NextGen NIPS Advanced test is a screening but not a diagnostic test. The results should be interpreted and correlated in conjunction with clinical criteria, ultrasound findings and evaluation of supportive data and test results. The test indicates the probability or provides the risk of the fetus being affected or unaffected, but it doesn’t
                                </li>
                                <li>
                                    Low risk results indicates reduced chance of the fetus having the chromosomal abnormality, but does not negate the possibility of other chromosomal defects, while High risk results suggests that there is an increased likelihood that the fetus has the chromosomal abnormality.
                                </li>
                                <li>
                                    Results of the test should always be reviewed and communicated by a qualified healthcare professional only along with appropriate genetic counselling. Pre and Post-test counselling should be provided by the referring clinician/Genetic counsellor. In case of a positive test result, confirmation of diagnosis by additional invasive testing should be recommended. Clinical decisions should not be solely based on the NIPS standalone test results.
                                </li>
                                <li>
                                    The test is suitable for singleton and twin pregnancies. However the accuracy would be slightly lower in twin pregnancies due to multiple sources of fetal DNA.
                                </li>
                                <li>
                                    In a small percentage of patients, a repeat sampling could be requested, owing to failed QC metrics and technical limitations.
                                </li>
                                <li>
                                    Sex of the fetus will not be revealed as per PC-PNDT Act 2003.
                                </li>
                                <li>
                                    Accuracy and sensitivity of autosomal aneuploidy detection is low and hence in case of strong clinical suspicion of an autosomal anomaly, confirmatory test is highly recommended.
                                </li>
                            </ol>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt", paddingLeft: '26px' }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none'
                            }}
                        >
                            <p>
                                <strong>
                                    <u>
                                        Test Limitations:
                                    </u>
                                </strong>
                            </p>
                            <ol>
                                <li>
                                    Although the test is highly accurate for common trisomies, there is a small possibility that the test may provide false positive or false negative results. Test results could differ due to technical and biological limitations like Confined placental mosaicism (CPM), maternal constitutional or somatic chromosomal abnormalities, residual cfDNA from a vanished twin or other rare molecular events.
                                </li>
                                <li>
                                    The NextGen NIPS Advanced test is not applicable in pregnant woman with certain medical conditions like maternal aneuploidy, cancer, blood transfusion in the past 12 months, transplant, history of stem cell therapy/immunotherapy.
                                </li>
                                <li>
                                    An affected result in case of twin pregnancy indicates high risk in at least one affected fetus and the results will not be able to discriminate between the affected or unaffected twin. Sex chromosomal aneuploidies cannot be ascertained for twin and vanished twin gestations. The NextGen NIPS results could be confounded by cfDNA of vanishing twin.
                                </li>
                                <li>
                                    The test does not identify mosaicism, balanced translocation, partial chromosome aneuploidy, polyploidy and neural tube defects.
                                </li>
                            </ol>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: "10pt", paddingLeft: '26px' }}>
                        <div
                            style={{

                                paddingLeft: '2pt',
                                paddingRight: '2pt',
                                paddingTop: '2pt',
                                paddingBottom: '2pt',
                                border: 'none',
                                fontSize: "10pt"
                            }}
                        >
                            <p>
                                <strong>
                                    <u>
                                        References:
                                    </u>
                                </strong>
                            </p>
                            <ol>
                                <li>
                                    Obstet Gynecol 2012;119:890-901
                                </li>
                                <li>
                                    BMJ 2011;342:c7401.
                                </li>
                                <li>
                                    Prenat Diagn 2012;32:c7401
                                </li>
                                <li>
                                    ACOG/SMFM Joint Committee Opinion No. 545, Dec 2012.
                                </li>
                            </ol>
                        </div>
                    </td>
                </tr>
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
        let reportTemplate = []
        let TEMPLATE_ID = templateId;
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        if (accession().length > 0) {
            const [nonPathology, biologyValues, groupNameForFish, nipsImage, ...imageSourceResponses] = await Promise.all([
                getValuesforNonPathology(pVisitId, orgId, TEMPLATE_ID, accession()),
                getmolecularbiologyvaluesforinoderable_NIPT(pVisitId, orgId, TEMPLATE_ID, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getNIPSImage(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = biologyValues.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.GrpID, "GRP")])).flat()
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
                props: { reportTemplate, nonPathology, biologyValues, nipsImage, pVisitId, orgId, patientDetails, barcode, groupNameForFish, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}