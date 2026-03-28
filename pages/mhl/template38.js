
import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getGroupNameForFishT4146, getMethodNameandSampleT4146, getRandDReportValuesT4146 } from "@/services/template38-services";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 * 
 * template No   : 38
 * template name : T4146
 * 
 */

const Template38 = ({ pVisitId, methodNameAndSample, orgId, requiredData, patientDetails, groupNameForFish, barcode, data, accessionNumbers, imageSource, draftStatus, orgs, pendingList, nablData, image, stationary }) => {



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
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: '10pt' }} className="py-1">
                        <table style={{}}>
                            <thead>
                                <tr>
                                    <th style={{ width: '2.17997in' }}></th>
                                    <th style={{ width: '5.23572in' }}></th>

                                </tr>
                            </thead>
                            <tbody>
                                {data && data.length > 0 && data.map((item, index) =>
                                    <React.Fragment key={index}>
                                        <tr style={{ height: '0.03125in' }}>
                                            {/* Name Cell */}
                                            <td style={{
                                                border: '1px solid black',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',
                                            }}>
                                                <div style={{
                                                    fontWeight: 'bold',
                                                    lineHeight: '1.5', // Allow text to grow
                                                }}>
                                                    <span dangerouslySetInnerHTML={{ __html: item.Name }} />
                                                </div>
                                            </td>

                                            {/* Value Cell */}
                                            <td style={{
                                                border: '1px solid black',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt',
                                                textAlign: 'center',
                                            }}>
                                                <div style={{
                                                    fontWeight: 'bold',
                                                    lineHeight: '1.5', // Allow text to grow
                                                }}>
                                                    <span dangerouslySetInnerHTML={{ __html: item.Value }} />
                                                </div>
                                            </td>
                                        </tr>
                                        {item.MedicalRemarks && item.MedicalRemarks.trim() != "" &&
                                            <tr style={{ height: '0.06233in' }}>
                                                {/* Comments Cell */}
                                                <td colSpan={2} style={{
                                                    fontWeight: 'bold',
                                                    textAlign: 'left',
                                                    whiteSpace: 'pre-wrap', // Allows wrapping of text
                                                }} className="py-1">
                                                    <div style={{
                                                        width: '7.4in'

                                                    }}>
                                                        <span dangerouslySetInnerHTML={{
                                                            __html: `Comments: ${item.MedicalRemarks}`
                                                        }} />
                                                    </div>
                                                </td>
                                                {/* Empty Cell for alignment */}
                                                <td></td>
                                            </tr>}
                                    </React.Fragment>)}
                            </tbody>
                        </table>
                    </td>
                </tr>







                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                    item.MethodName.trim() == "" ? null :
                        <tr style={{ height: '0.25971in', fontSize: "10pt", width: '7.4in' }} key={index}>
                            <td style={{
                                padding: '2pt',
                                border: 'none',
                                fontWeight: 'bold',
                                fontSize: "10pt"
                            }} colSpan={4} className="d-flex">
                                <div style={{ width: "0.24447in" }}></div>
                                <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in',border: 'none' }}>
                                    <p style={{ fontWeight: 'bold' }}>
                                        Method
                                    </p>
                                </div>

                                <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', border: 'none' }}>
                                    <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                        :
                                    </p>
                                </div>

                                <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', border: 'none' }}>
                                    <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                        {item.MethodName}

                                    </p>
                                </div>

                            </td>
                        </tr>)}

                <tr>
                    <td colSpan={2} style={{
                        paddingLeft: '26px', fontSize: '10pt',
                    }}>

                        {/* Content structured in paragraphs */}
                        <div style={{ width: '7.4in', border: 'none' }
                        }>
                            {/* First Paragraph - Empty */}
                            {/* <p style={{ margin: 0 }}></p> */}

                            {/* Second Paragraph - Medical Description */}
                            <p style={{ margin: 0 }}>
                                Beta Globin (HBB) Gene Sequencing screens mutations in exons 1-3, 5’ UTR sequence up to and including the mutation at -101 from the transcription site, the complete intron 1 (IVSI), 20 bp into intron 2 (IVSII) and about 230 bp of the 3’ end of intron 2 (IVSII-645) by automated sequencing in sense and antisense directions. In addition, PCR covering a 619 bp fragment that includes much of the 3’ end of IVSII, all of exon 3, and the 3’ end of the gene is performed to analyze for the del619 East Indian deletion.
                            </p>

                            {/* Third Paragraph - Empty */}
                            <p style={{ margin: 0 }}></p>

                            {/* Fourth Paragraph - Mutation Detection Rate */}
                            <p style={{ margin: 0, textAlign: 'left' }}>
                                <strong>Mutation Detection Rate:</strong>
                            </p>

                            {/* Fifth Paragraph - Empty */}
                            <p style={{ margin: 0 }}></p>

                            {/* Sixth Paragraph - HBB Gene Description */}
                            <p style={{ margin: 0, textAlign: 'left' }}>
                                This test detects 97-99% of disease-causing mutations in the <i>HBB</i> gene. The assay detects the 30 mutation in human beta globin gene (HBB).
                            </p>
                        </div>
                    </td>
                </tr>

             
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - β+ Mutations */}
                                        <td colSpan="2" style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'italic',
                                                fontWeight: 'bold',
                                            }}>
                                                β0 Mutations
                                            </span>
                                        </td>

                                        {/* Second Cell - Empty */}
                                        <td style={{ display: 'none' }} />
                                    </tr>


                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - 619 bp deletion */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                619 bp deletion
                                            </span>
                                        </td>

                                        {/* Second Cell - Codon 5(-CT) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                Codon 5(-CT)
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - Codon 8 (-AA) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                Codon 8 (-AA)
                                            </span>
                                        </td>

                                        {/* Second Cell - Codon 8/9(+G) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                Codon 8/9(+G)
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - Codon 15(GG-AG) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                Codon 15(GG-AG)
                                            </span>
                                        </td>

                                        {/* Second Cell - Codon 16(-C) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                Codon 16(-C)
                                            </span>
                                        </td>
                                    </tr>


                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>

                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - Codon 30(G-C) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                Codon 30(G-C)
                                            </span>
                                        </td>

                                        {/* Second Cell - Codon 30(G-A) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                Codon 30(G-A)
                                            </span>
                                        </td>
                                    </tr>


                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - Codon 39(C-T) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                Codon 39(C-T)
                                            </span>
                                        </td>

                                        {/* Second Cell - Codon 41/42(-TTCT) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                Codon 41/42(-TTCT)
                                            </span>
                                        </td>
                                    </tr>


                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - Codon 47/48 (+ATCT) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                Codon 47/48 (+ATCT)
                                            </span>
                                        </td>

                                        {/* Second Cell - Codon 88(+T) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                Codon 88(+T)
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - IVS-I-1(G-A) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                IVS-I-1(G-A)
                                            </span>
                                        </td>

                                        {/* Second Cell - IVS-I-1(G-T) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                IVS-I-1(G-T)
                                            </span>
                                        </td>
                                    </tr>


                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - IVS-I-130(G-A) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                IVS-I-130(G-A)
                                            </span>
                                        </td>

                                        {/* Second Cell - IVS-I-130(G-C) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                IVS-I-130(G-C)
                                            </span>
                                        </td>
                                    </tr>


                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - IVS-I-25 (25 bp del) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                IVS-I-25 (25 bp del)
                                            </span>
                                        </td>

                                        {/* Second Cell - Empty Value */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'normal',
                                                fontWeight: 'normal',
                                            }}>
                                                {/* Empty cell */}
                                            </span>
                                        </td>
                                    </tr>


                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - β+ Mutations */}
                                        <td colSpan="2" style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'italic',
                                                fontWeight: 'bold',
                                            }}>
                                                β+ Mutations
                                            </span>
                                        </td>

                                        {/* Second Cell - Empty */}
                                        <td style={{ display: 'none' }} />
                                    </tr>


                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - -88(C-T) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            -88(C-T)
                                        </td>

                                        {/* Second Cell - Cap +1(A-C) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            Cap +1(A-C)
                                        </td>
                                    </tr>


                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.20866in' }}>
                                        {/* First Cell - IVSI-5(G-C) (β+Severe) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span>IVSI-5(G-C) (</span>
                                            <span style={{ fontStyle: 'italic' }}>β+Severe</span>
                                            <span>)</span>
                                        </td>

                                        {/* Second Cell - IVSI-110(G-A) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            IVSI-110(G-A)
                                        </td>
                                    </tr>


                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - IVSI-128(T-G) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            IVSI-128(T-G)
                                        </td>

                                        {/* Second Cell - IVS-II-654(C-T)(β+Severe) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span>IVS-II-654(C-T)(</span>
                                            <span style={{ fontStyle: 'italic' }}>β+Severe</span>
                                            <span>)</span>
                                        </td>
                                    </tr>


                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>
                                    <tr style={{ height: '0.20866in' }}>
                                        {/* First Cell - IVS-II-745 (C-G) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            IVS-II-745 (C-G)
                                        </td>

                                        {/* Second Cell - IVS II -837 (T-G)(β+/β0) */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span>IVS II -837 (T-G)(</span>
                                            <span style={{ fontStyle: 'italic' }}>β+/ β0</span>
                                            <span>)</span>
                                        </td>
                                    </tr>

                                    
                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{width:'7.3in', marginTop:'-3px'}}>
                            <table style={{width:'65%'}} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>
                                    
                                    <tr style={{ height: '0.25in' }}>
                                        {/* First Cell - Empty Textbox */}
                                        <td style={{
                                            border: 'none',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            {/* No content */}
                                        </td>

                                        {/* Second Cell - Empty Textbox */}
                                        <td style={{
                                            border: 'none',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            {/* No content */}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{ width: '7.3in', marginTop:'-3px' }}>
                            <table style={{ width: '65%' }} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>

                                    <tr style={{ height: '0.21908in' }}>
                                        {/* First Cell - β+ Mutations */}
                                        <td colSpan="2" style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center',
                                        }}>
                                            <span style={{
                                                fontStyle: 'italic',
                                                fontWeight: 'bold',
                                            }}>
                                                Hemoglobin Variants
                                            </span>
                                        </td>

                                        {/* Second Cell - Empty */}
                                        <td style={{ display: 'none' }} />
                                    </tr>


                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{width:'7.3in', marginTop:'-3px'}}>
                            <table style={{width:'65%'}} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>
                                    
                               
                                    <tr style={{ height: '0.21908in' }}>
                                        {/* Cell for "Hb S" */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center'
                                        }}>
                                            <div style={{ fontStyle: 'italic', fontFamily: 'Tahoma' }}>Hb S</div>
                                            <div style={{ fontFamily: 'Tahoma' }}>Codon 6(A-T)</div>
                                        </td>

                                        {/* Cell for "Hb C" */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center'
                                        }}>
                                            <div style={{ fontStyle: 'italic', fontFamily: 'Tahoma' }}>Hb C</div>
                                            <div style={{ fontFamily: 'Tahoma' }}>Codon 6(G-A)</div>
                                        </td>
                                    </tr>

                                    
                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{width:'7.3in', marginTop:'-3px'}}>
                            <table style={{width:'65%'}} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>
                                    
                                    <tr style={{ height: '0.2295in' }}>
                                        {/* Cell for "Hb E" */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center'
                                        }}>
                                            <div style={{ fontStyle: 'italic' }}>Hb E</div>
                                            <div>Codon 26(G-A)</div>
                                        </td>

                                        {/* Cell for "Hb D Punjab" */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center'
                                        }}>
                                            <div style={{ fontStyle: 'italic' }}>Hb D Punjab</div>
                                            <div>Codon 121(G-C)</div>
                                        </td>
                                    </tr>

                                    
                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colSpan={4} style={{ fontSize: '10pt' }}>
                        <div className="d-flex justify-content-center" style={{width:'7.3in', marginTop:'-3px'}}>
                            <table style={{width:'65%'}} >
                                <thead>
                                    <tr>
                                        <th style={{ width: '50%' }}></th>
                                        <th style={{ width: '50%' }}></th>

                                    </tr>
                                </thead>
                                <tbody>
                                    
                                    <tr style={{ height: '0.21908in' }}>
                                        {/* Cell for "Hb D Iran" */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center'
                                        }}>
                                            <div style={{ fontStyle: 'italic' }}>Hb D Iran</div>
                                            <div>Codon 22(G-C)</div>
                                        </td>

                                        {/* Cell for an empty value */}
                                        <td style={{
                                            border: '1px solid black',
                                            paddingLeft: '2pt',
                                            paddingRight: '2pt',
                                            paddingTop: '2pt',
                                            paddingBottom: '2pt',
                                            textAlign: 'center'
                                        }}>
                                            <div style={{ fontStyle: 'italic', fontWeight: 'bold' }}></div>
                                        </td>
                                    </tr>



                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
              
                {/* clinical Background */}
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt", }} colSpan={4}>
                        <div
                            style={{
                                border: 'none'
                            }}
                        >
                            <strong>Clinical Background:</strong>
                            <ul className="mb-0">
                                <li>
                                    β-thalassemia is a genetic disorder which is caused by mutations in the HBB gene on chromosome 11, inherited in an autosomal recessive fashion. β-thalassemia mutations decrease the production of the β-globin chain of hemoglobin, which in conjunction with α-globin, is essential to the formation of red blood cells and delivery of oxygen throughout the body.

                                </li>
                                
                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt", }} colSpan={4}>
                        <div
                            style={{
                                border: 'none'
                            }}
                        >
                            <ul className="mb-0">
                               
                                <li>
                                    β-thalassemia is characterized by decreased synthesis (β+-thalassemia) or complete absence (βº-thalassemia) of the hemoglobin beta chain, resulting in an accumulation of the α-subunit. This overabundance of α-globin results in ineffective erythropoiesis, severe microcytic hypochromic anemia with a hemolytic peripheral blood picture.
                                </li>
                                
                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt", }} colSpan={4}>
                        <div
                            style={{
                                border: 'none'
                            }}
                        >
                            <ul className="mb-0">
                                
                                <li>
                                    Small nucleotide changes account for the majority of pathogenic mutations in HBB, while larger deletions of fusions genes are much rarer.  These mutations change the structure of the β-globin itself but do not necessarily decrease its synthesis. β+-thalassemia arises largely from mutations in the promoter, 5’ or 3’ untranslated region splice sites, or polyadenylation signal, while βº-thalassemia is associated with nonsense, frameshift, or splicing mutations.

                                </li>
                                
                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt", }} colSpan={4}>
                        <div
                            style={{
                                border: 'none'
                            }}
                        >
                            <ul className="mb-0">
                                
                                <li>
                                    Patients with β-thalassemia major have a severe or complete loss of β-globin, and become severely anemic as fetal globin expression decreases during the first several months of life; repeated transfusions are necessary to sustain life. Patients with β-thalassemia major typically present in early childhood with severe anemia, hepatosplenomegaly, and failure to thrive and are at risk for a shortened life expectancy.

                                </li>
                               

                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt", }} colSpan={4}>
                        <div
                            style={{
                                border: 'none'
                            }}
                        >
                            <ul className="mb-0">
                               
                                <li>
                                    Individuals with thalassemia intermedia present later in life and have milder anemia that requires transfusions only intermittently. Associated genetic mutations are usually biallelic β+-thalassemia mutation that result in diminished β-globin production or compound heterozygotes carrying one β0 mutation and one β+ mutation. There is great variability in the clinical expression of these mutations.

                                </li>
                                

                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt", }} colSpan={4}>
                        <div
                            style={{
                                border: 'none'
                            }}
                        >
                            <ul className="mb-0">
                                <li>Carriers of β-thalassemia, on the other hand, have a single gene having β0/β+ mutation with the other gene being normal. Clinically, they have a mild microcytic hypochromic anemia with normal life expectancy.
                                </li>
                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt", }} colSpan={4}>
                        <div
                            style={{
                                border: 'none'
                            }}
                        >
                            <ul className="mb-0">
                                
                                <li>In contrast to β-thalassemia which causes quantitative reduction in β-globin chain synthesis, hemoglobinopathies are qualitative defects of β-globin chain resulting in formation of structurally abnormal variants of β-globin chain (HbS/ HbE/ HbD/ HbC).
                                </li>
                                
                            </ul>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt", }} colSpan={4}>
                        <div
                            style={{
                                border: 'none'
                            }}
                        >
                            <ul className="mb-0">
                                
                                <li>Compound heterozygotes who carry one mutation associated with β-thalassemia  and one mutation associated with a variant hemoglobinopathy (HbS/ HbE/ HbD/ HbC) are likely to experience symptoms ranging from those of sickle cell disease (sickle β–thalassemia) to those similar to β–thalassemia major (HbE/ β–thalassemia) or to those with mild to moderate anemia (HbD/ β–thalassemia).
                                </li>

                            </ul>
                        </div>
                    </td>
                </tr>








                <tr>
                    <td style={{ paddingLeft: '26px', fontSize: "10pt", }} colSpan={4}>
                        <div
                            style={{
                                border: 'none'
                            }}
                        >
                            <strong>Clinical Utility:</strong>
                            <ul className="mb-0">
                                <li>To identify disease-causing mutations in individuals affected with beta-thalassemia and hemoglobinopathies (HbS/ HbE/ HbD/ HbC).
                                </li>
                                <li>In cases of hemoglobinopathies, to differentiate between homozygous HbS/ HbE/ HbD/ HbC and compound heterozygotes who carry one mutation associated with β-thalassemia  and one mutation associated with a variant hemoglobinopathy (HbS/ HbE/ HbD/ HbC) .
                                </li>
                                <li>To identify carriers in high-risk ethnic group or people with positive family history, particularly spouses of typical β-thalassemia carriers with borderline HbA2 values.</li>
                            </ul>
                        </div>
                    </td>
                </tr>

                {/* Note */}
                <>
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                            <div
                                style={{
                                    border: 'none'
                                }}
                            >
                                <strong>Note:</strong>
                                <p className="">This test has been developed and its performance is validated at Metropolis Healthcare Ltd.

                                </p>

                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                            <div
                                style={{
                                    border: 'none'
                                }}
                            >
                                <strong >Limitation of the Assay:</strong>

                                <ul className="mb-0">
                                    <li>
                                        Presence of PCR inhibitors in the sample may prevent DNA amplification. Paradoxical results may arise due selection of inappropriate specimens and contamination during specimen collection.
                                    </li>
                                    <li>
                                        This test will not detect large deletions or rearrangements of the beta globin gene (such as delta-beta thalassemia or Hereditary Persistence of Fetal Hemoglobin).
                                    </li>
                                </ul>


                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan={4} style={{ paddingLeft: '26px', fontSize: "10pt" }}>
                            <div
                                style={{
                                    border: 'none'
                                }}
                            >
                                <p><strong>References:</strong></p>
                                <ul className="mb-0">
                                    <li>    Kho et al. 2013, Sensors, 13, 2506-2514 </li>
                                    <li>   Atanasovska et al., 2012, Plos One. Vol. 7, Issue 10</li>
                                    <li>    Galanello et al., 2010, Orphanet Journal of Rare Diseases, 5:11</li>
                                </ul>
                            </div>

                        </td>
                    </tr>
                    
                </>


            </Page>}


        </>
    );
};

export default Template38;

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes,templateId } = context.query
        const [ patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [groupNameForFish, methodNameAndSample, data, ...imageSourceResponses] = await Promise.all([getGroupNameForFishT4146(pVisitId, orgId, templateId, accession()), getMethodNameandSampleT4146(pVisitId, orgId, templateId, accession()), getRandDReportValuesT4146(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);

            let accessionNumbers = accession()
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const uniqueIds = new Set();
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList,] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, 38), getPendingListPendingItems(pVisitId, orgId),])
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
