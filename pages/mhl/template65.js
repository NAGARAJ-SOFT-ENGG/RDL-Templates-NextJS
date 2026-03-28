import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
// import PendingList from "@/components/mhl/sub-templates/pending-list";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";

import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getCulturePendingInv, getInvestigationValuesReportForMicroScopy, getSensitivityReportV2, getStatinReportV2, getSubDataset1 } from "@/services/sub-microbiology1";
import { getDataset3 } from "@/services/sub-molbiotest2";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getFishResultsReport, getProbeResultsHer, getSubAnalyticalChemistryGroupNameForFish } from "@/services/template65-services";
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 * 
 * template No   : 65
 * template name : Her
 * 
 */
export default function template65({ pVisitId, orgId, requiredData, patientDetails, barcode, fishResultsReport, probeResultsHer, commonGroupNameForFish, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, dataset1, dataset3, stain, culture, sensitivity, microscopy, stationary }) {

    return (
        <Page noHeader stationary={stationary} templateId={65} data={patientDetails[0]} imageData={orgs} orgs={orgs} nablData={nablData} barcode={barcode} image={""} pVisitId={pVisitId} inv={imageSource} draftStatus={draftStatus} bgImage={image}>

            {/* table2 */}
            {commonGroupNameForFish && commonGroupNameForFish.length > 0 && <tr>
                <td colSpan={4} style={{ fontSize: '13px' }}>
                    <table>
                        <thead>
                            <tr>
                                <th style={{ width: '0.24447in' }}></th>
                                <th style={{ width: '4.77969in' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {commonGroupNameForFish && commonGroupNameForFish.length > 0 && commonGroupNameForFish.map((item, index) =>
                                <React.Fragment key={index}>

                                    <tr style={{ height: '0.23941in' }}>
                                        <td style={{ border: 'none', verticalAlign: 'top', }}>
                                        {(item.IsNabl == 1) ? <Nabl item={item} /> : <div style={{ width: '0.24447in', height: '0.23941in', objectFit: 'contain', border: 'none' }} />}

                                        </td>
                                        <td className="ps-2 top-header" style={{ border: 'none', verticalAlign: '', padding: '', textAlign: '', }}>
                                            <span style={{ fontWeight: 'bold' }} dangerouslySetInnerHTML={{ __html: item?.NAME }} />

                                        </td>
                                    </tr>

                                </React.Fragment>)}

                        </tbody>
                    </table>

                </td>
            </tr>}

            {/* table3 */}

            {fishResultsReport && fishResultsReport.length > 0 && <tr>
                <td colSpan={4} style={{ fontSize: '13px' }}>
                    <table>
                        <thead>
                            <tr>
                                <th style={{ width: '0.24447in' }}></th>
                                <th style={{ width: '2.62671in' }}></th>
                                <th style={{ width: '0.06585in' }}></th>
                                <th style={{ width: '4.11702in' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {fishResultsReport && fishResultsReport.length > 0 && fishResultsReport.map((item, index) =>
                                <React.Fragment key={index}>
                                    {(item?.Name == "RESULTS" || item?.Name == "INTERPRETATION" || item?.Name == "FISH RECOMMENDATION(S)" || item?.Name == "HER2 FISH GROUP" || item?.Name == "PROBE(S) USED") ? null : (
                                        <tr style={{ height: '0.23941in' }}>
                                            <td style={{ border: 'none', verticalAlign: 'top' }}>
                                                {item.IsNabl == 1 ?
                                                  <Nabl item={item}/>: <div style={{ width:'0.24447in'}}/>}
                                            </td>
                                            <td style={{ border: 'none', verticalAlign: 'top', padding: '2pt', borderColor: 'LightGrey',paddingLeft:'8px' }}>
                                                <span style={{ fontWeight: 'bold' }} dangerouslySetInnerHTML={{ __html: item?.Name || 'Name' }} />
                                            </td>
                                            <td style={{ border: 'none', verticalAlign: 'top', padding: '2pt', borderColor: 'LightGrey' }}>
                                                <span style={{ fontWeight: 'bold' }}>:</span>
                                            </td>
                                            <td style={{ border: 'none', verticalAlign: 'top', padding: '2pt', borderColor: 'LightGrey' }}>
                                                <span dangerouslySetInnerHTML={{ __html: item?.Value || 'Value' }} />
                                            </td>
                                        </tr>
                                    )}


                                </React.Fragment>)}
                        </tbody>
                    </table>

                </td>
            </tr>}


            {/* table4 */}
            {fishResultsReport && fishResultsReport.length > 0 && <tr>
                <td colSpan={4}>
                    <table>
                        <thead>
                            <tr>
                                <th style={{ width: '0.24447in' }}></th>
                                <th style={{ width: '2.62671in' }}></th>
                                <th style={{ width: '0.06585in' }}></th>
                                <th style={{ width: '4.11702in' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {fishResultsReport && fishResultsReport.length > 0 && fishResultsReport.map((item, index) =>
                                <React.Fragment key={index}>
                                    {item?.Name == 'PROBE(S) USED' &&
                                        <tr style={{ height: '0.23941in' }}>
                                            <td style={{ border: 'none', verticalAlign: 'top' }}>
                                                {item.IsNabl == 1 &&
                                                    <img
                                                        src={item?.Paths}
                                                        style={{
                                                            top: '0.00363in',
                                                            height: '0.23214in',
                                                            width: '0.24447in',
                                                            // border: '1px solid black'
                                                        }}
                                                        alt=""
                                                    />}
                                            </td>
                                            <td style={{ border: 'none', verticalAlign: 'top', padding: '2pt', borderColor: 'LightGrey',paddingLeft:'' }}>
                                                <span style={{ fontWeight: 'bold' }} dangerouslySetInnerHTML={{ __html: item?.Name || 'Name' }} />
                                            </td>
                                            <td style={{ border: 'none', verticalAlign: 'top', padding: '2pt', borderColor: 'LightGrey' }}>
                                                <span style={{ fontWeight: 'bold' }}>:</span>
                                            </td>
                                            <td style={{ border: 'none', verticalAlign: 'top', padding: '2pt', borderColor: 'LightGrey' }}>
                                                <span style={{}} dangerouslySetInnerHTML={{ __html: item?.Value || 'Value' }} />
                                            </td>
                                        </tr>}
                                </React.Fragment>)}

                        </tbody>
                    </table>

                </td>
            </tr>}
            {/* table1 */}

            {/* hersureport */}

            {probeResultsHer && probeResultsHer.length > 0 && <tr >
                <td colSpan={4} style={{ fontSize: '13px' }}>
                    <table style={{ marginBottom: '10px' }}>
                        <thead>
                            <tr>
                                <th style={{ width: '1.96883in' }}></th>
                                <th style={{ width: '1.86268in' }}></th>
                                <th style={{ width: '1.79778in' }}></th>
                                <th style={{ width: '1.90809in' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {probeResultsHer && probeResultsHer.length > 0 && probeResultsHer.map((item, index) =>
                                <React.Fragment key={index}>
                                    {item?.CodeName != 'H8480' &&
                                        <>
                                            <tr style={{}}>
                                                <td style={{ height: '0.17222in', width: '1.15625in', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none', }}>
                                                    <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>
                                                        FISH REPORT :
                                                    </div>
                                                </td>
                                            </tr>
                                            {/* table */}

                                            <tr style={{ height: '0.0625in', }}>
                                                <td colSpan="4" style={{ border: '1px solid LightGrey', padding: '' }}>
                                                    <span
                                                        style={{ fontFamily: 'Tahoma', textAlign: 'left' }}
                                                        dangerouslySetInnerHTML={{
                                                            __html: `<b>Probe Name: </b>${item?.ProbeName1}`,
                                                        }}
                                                    />
                                                </td>

                                            </tr>

                                            <tr style={{ height: '0.25in' }}>
                                                <td colSpan="4" style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid LightGrey', borderBottom: '1px solid black', }}>
                                                    <span style={{ fontFamily: 'Tahoma', textAlign: 'left', lineHeight: '' }} />
                                                    <div style={{ fontFamily: 'Tahoma', textAlign: 'left', margin: '15px 0 15px 0' }}>
                                                        (HER-2/neu DNA SpectrumOrange labeled fluorescent DNA probe specific for the HER-2/neu gene locus (17q11.2-q12) and the CEP 17 DNA probe is a centromeric SpectrumGreen labeled fluorescent DNA probe specific for chromosome 17)
                                                    </div>
                                                    <span style={{ fontFamily: 'Tahoma', textAlign: 'left' }} />
                                                </td>
                                            </tr>

                                            <tr style={{ height: '0.08929in' }}>
                                                <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center', }}>
                                                    <span style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none', color: '#000000' }}>
                                                        No. of invasive tumor cells Counted
                                                    </span>
                                                </td>
                                                <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                    <span style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none', color: '#000000' }}>
                                                        Average Her-2/neu Signals/nucleus (Orange)
                                                    </span>
                                                    <div style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none', color: '#000000' }}>
                                                        I
                                                    </div>
                                                </td>
                                                <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                    <span style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none', color: '#000000' }}>
                                                        Average CEP 17 signals/nucleus (Green)
                                                    </span>
                                                    <p style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none', color: '#000000' }}>
                                                        II
                                                    </p>
                                                </td>
                                                <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center', verticalAlign: 'middle' }}>
                                                    <span style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none', color: '#000000' }}>
                                                        Ratio
                                                    </span>
                                                    <p style={{ fontStyle: 'normal', fontWeight: 'bold', textDecoration: 'none', color: '#000000' }}>
                                                        (I/II)
                                                    </p>
                                                </td>
                                            </tr>

                                            {(item?.invasivetumorcellsCounted1 == null || item?.invasivetumorcellsCounted1 == undefined) ? null : (
                                                <tr style={{ height: '0.07887in' }}>
                                                    <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                        <span dangerouslySetInnerHTML={{ __html: item?.invasivetumorcellsCounted1 }} />
                                                    </td>
                                                    <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                        <span dangerouslySetInnerHTML={{ __html: item?.SignalsnucleusOrange1 }} />
                                                    </td>
                                                    <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                        <span dangerouslySetInnerHTML={{ __html: item?.signalsnucleusGreen1 }} />
                                                    </td>
                                                    <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                        <span dangerouslySetInnerHTML={{ __html: item?.Ratio1 }} />
                                                    </td>
                                                </tr>
                                            )}

                                            {(item?.invasivetumorcellsCounted2 == null || item?.invasivetumorcellsCounted2 == undefined) ? null : (
                                                <tr style={{ height: '0.05804in' }}>
                                                    <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                        <span dangerouslySetInnerHTML={{ __html: item?.invasivetumorcellsCounted2 }} />
                                                    </td>
                                                    <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                        <span dangerouslySetInnerHTML={{ __html: item?.SignalsnucleusOrange2 }} />
                                                    </td>
                                                    <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                        <span dangerouslySetInnerHTML={{ __html: item?.signalsnucleusGreen2 }} />
                                                    </td>
                                                    <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                        <span dangerouslySetInnerHTML={{ __html: item?.Ratio2 }} />
                                                    </td>
                                                </tr>
                                            )}


                                            <tr style={{ height: '1.53721in' }}>
                                                <td style={{ paddingLeft: '14pt', paddingRight: '14pt', paddingTop: '14pt', paddingBottom: '14pt', border: '1px solid', verticalAlign: 'middle' }}>
                                                    <img
                                                        src={`data:image/jpeg;base64,${item?.ImageSource1}`}

                                                        alt=""
                                                        style={{
                                                            width: '100%',
                                                            height: '100px',
                                                            objectFit: "fill"
                                                        }}
                                                    />
                                                </td>
                                                <td colSpan="3" style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'left', verticalAlign: 'middle' }}>
                                                    <span dangerouslySetInnerHTML={{ __html: item?.Results1 + "" + item?.Results2 }} />
                                                </td>
                                            </tr>

                                        </>}
                                </React.Fragment>)}


                        </tbody>
                    </table>
                </td>
            </tr>}

            {/* egrfish */}
            {probeResultsHer && probeResultsHer.length > 0 &&
                <tr>
                    <td colSpan={4} style={{ fontSize: '13px', width: '7.2276in' }}>
                        <table>
                            <thead>
                                <tr>
                                    <th style={{ width: '1.96883in' }}></th>
                                    <th style={{ width: '1.86268in' }}></th>
                                    <th style={{ width: '1.79778in' }}></th>
                                    <th style={{ width: '1.90809in' }}></th>
                                </tr>
                            </thead>
                            <tbody>
                                {probeResultsHer && probeResultsHer.length > 0 && probeResultsHer.map((item, index) =>
                                    <React.Fragment key={index}>
                                        {item?.CodeName == 'E0019' &&
                                            <>
                                                <tr>
                                                    <td style={{ height: '0.17222in', width: '1.15625in', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: 'none' }}>
                                                        <span style={{ fontWeight: 'bold' }}>
                                                            FISH REPORT :
                                                        </span>
                                                    </td>
                                                </tr>

                                                <>

                                                    <tr style={{ height: '0.0625in' }}>
                                                        <td colSpan="4" style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid LightGrey', textAlign: 'left', fontFamily: 'Tahoma' }}>
                                                            <span dangerouslySetInnerHTML={{ __html: `<b>Probe Name: </b>${item?.ProbeName1 || 'empty'}` }} />
                                                        </td>

                                                    </tr>

                                                    <tr style={{ height: '0.25in' }}>
                                                        <td colSpan="4" style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid LightGrey', textAlign: 'left', color: '#000000', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none' }}>
                                                            <span>
                                                                The probe hybridizes to chromosomes 7p12 (EGFR gene – Orange) and the centromeric region of chromosomes 7 (Green) which gives a normal pattern of two orange, two green signals and a pattern of two green and multiple orange signals in cases with EGFR amplification. The control CEP 7 probe helps in determining the EGFR copy number relative to the total chromosome 7 copy number.
                                                            </span>
                                                        </td>

                                                    </tr>

                                                    <tr style={{ height: '0.08929in' }}>
                                                        <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center', fontSize: '9pt', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000' }}>
                                                            <span>TOTAL NUMBER OF CELLS COUNTED (A)</span>
                                                        </td>
                                                        <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center', fontSize: '9pt', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000' }}>
                                                            <span>AVERAGE EGFR (ORANGE) SIGNALS COUNTED/NUCLEUS (B)</span>
                                                        </td>
                                                        <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center', fontSize: '9pt', fontStyle: 'normal', fontWeight: 'normal', textDecoration: 'none', color: '#000000' }}>
                                                            <span>AVERAGE CEP 7 (GREEN) SIGNALS COUNTED/NUCLEUS (C)</span>
                                                        </td>
                                                        <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', verticalAlign: 'middle', textAlign: 'center', fontSize: '9pt', fontStyle: 'normal', textDecoration: 'none', color: '#000000' }}>
                                                            <span>RATIO OF AVERAGE EGFR SIGNALS/ AVERAGE CEP 7 SIGNALS (B/C)</span>
                                                        </td>
                                                    </tr>
                                                    {(item?.invasivetumorcellsCounted1 == null || item?.invasivetumorcellsCounted1 == undefined) ? null : (
                                                        <tr style={{ height: '0.07887in' }}>
                                                            <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                                <span dangerouslySetInnerHTML={{ __html: item?.invasivetumorcellsCounted1 || 'empty' }} />
                                                            </td>
                                                            <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                                <span dangerouslySetInnerHTML={{ __html: item?.SignalsnucleusOrange1 || 'empty' }} />
                                                            </td>
                                                            <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                                <span dangerouslySetInnerHTML={{ __html: item?.signalsnucleusGreen1 || 'empty' }} />
                                                            </td>
                                                            <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                                <span dangerouslySetInnerHTML={{ __html: item?.Ratio1 || 'empty' }} />
                                                            </td>
                                                        </tr>
                                                    )}

                                                    {(item?.invasivetumorcellsCounted2 == null || item?.invasivetumorcellsCounted2 == undefined) ? null : (
                                                        <tr style={{ height: '0.05804in' }}>
                                                            <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                                <span dangerouslySetInnerHTML={{ __html: item?.invasivetumorcellsCounted2 || 'empty' }} />
                                                            </td>
                                                            <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                                <span dangerouslySetInnerHTML={{ __html: item?.SignalsnucleusOrange2 || 'empty' }} />
                                                            </td>
                                                            <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                                <span dangerouslySetInnerHTML={{ __html: item?.signalsnucleusGreen2 || 'empty' }} />
                                                            </td>
                                                            <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'center' }}>
                                                                <span dangerouslySetInnerHTML={{ __html: item?.Ratio2 || 'empty' }} />
                                                            </td>
                                                        </tr>
                                                    )}



                                                    <tr style={{ height: '1.53721in' }}>
                                                        <td style={{ paddingLeft: '14pt', paddingRight: '14pt', paddingTop: '14pt', paddingBottom: '14pt', border: '1px solid', verticalAlign: "middle" }}>
                                                            <img
                                                                src={`data:image/jpeg;base64,${item?.ImageSource1}`}

                                                                alt=""
                                                                style={{ width: '100%', height: 'auto' }}
                                                            />
                                                        </td>
                                                        <td colSpan="3" style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', border: '1px solid', textAlign: 'left', verticalAlign: 'middle' }}>
                                                            <span dangerouslySetInnerHTML={{ __html: (item?.Results1 + item?.Results2) || 'empty' }} />
                                                        </td>

                                                    </tr>


                                                </>
                                            </>}
                                    </React.Fragment>)}

                            </tbody>
                        </table>

                    </td>
                </tr>}

            {/* table */}
            {fishResultsReport && fishResultsReport.length > 0 && <tr>
                <td colSpan={4} style={{ fontSize: '13px' }}>
                    <table>
                        <thead>
                            <tr>
                                <th style={{ width: '0.24447in' }}></th>
                                <th style={{ width: '2.62671in' }}></th>
                                <th style={{ width: '0.06585in' }}></th>
                                <th style={{ width: '4.11702in' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            <>
                                {fishResultsReport && fishResultsReport.length > 0 && fishResultsReport.map((item, index) =>
                                    <React.Fragment key={index}>
                                        {(item?.Name == 'INTERPRETATION' || item?.Name == 'FISH RECOMMENDATION(S)') &&
                                            <tr style={{ height: '0.23577in' }}>
                                                <td style={{ border: 'none', verticalAlign: 'top' }}>
                                                    {(item.IsNabl != 1 || item.IsNabl == null) ? <span></span> :
                                                        <img
                                                            src={item?.Paths}
                                                            style={{
                                                                top: '0.00363in',
                                                                height: '0.23214in',
                                                                width: '0.24447in',
                                                                border: 'none'
                                                            }}
                                                            alt=""
                                                        />}
                                                </td>
                                                <td style={{ border: 'none', verticalAlign: 'top', padding: '2pt', borderColor: 'LightGrey',paddingLeft:'' }}>
                                                    <span style={{ fontWeight: "bold" }} dangerouslySetInnerHTML={{ __html: item?.Name || 'name' }} />

                                                </td>
                                                <td style={{ border: 'none', verticalAlign: 'top', padding: '2pt', borderColor: 'LightGrey' }}>
                                                    <span style={{ fontWeight: 'bold' }}>:</span>
                                                </td>
                                                <td style={{ border: 'none', verticalAlign: 'top', padding: '2pt', borderColor: 'LightGrey', textAlign: 'left' }}>
                                                    <span dangerouslySetInnerHTML={{ __html: item?.Value || 'value' }} />
                                                </td>
                                            </tr>}
                                        {item?.Name != 'HER2 FISH GROUP' &&
                                            <TabluarInterpretationMultiColumnNew colSpan={4} object={convertInterpretationTo(interpretationList.filter(t => t.invId === item.InvestigationID))} />
                                        }
                                    </React.Fragment>
                                )}


                            </>
                        </tbody>
                    </table>

                </td>
            </tr>}


        </Page>
    )
}

export async function getServerSideProps(context) {

    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ]);
        let reportTemplate =[]
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [fishResultsReport, probeResultsHer, commonGroupNameForFish, ...imageSourceResponses] = await Promise.all([getFishResultsReport(pVisitId, orgId, templateId, accession()), getProbeResultsHer(pVisitId, orgId, templateId, accession()), getSubAnalyticalChemistryGroupNameForFish(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);



            const groupIds = commonGroupNameForFish.map(i => i.GrpID).filter((value, index, self) => self.indexOf(value) === index)
            const grp = groupIds.map(element => getInvestigationValuesReportForMicroScopy(pVisitId, orgId, element))
            const [dataset1, dataset3, stain, culture, sensitivity, ...finalGrpRes] = await Promise.all([getSubDataset1(pVisitId, orgId, templateId, accession()), getDataset3(pVisitId, orgId), getStatinReportV2(pVisitId, orgId, templateId, accession()), getCulturePendingInv(pVisitId, orgId, templateId, accession()), getSensitivityReportV2(pVisitId, orgId, templateId, accession()), ...grp])
            const grpRes = finalGrpRes.flat();
            let accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const interpretation = commonGroupNameForFish.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let image = handleImage(stationary, orgs)
            return {
                props: { fishResultsReport, probeResultsHer, commonGroupNameForFish, reportTemplate, pVisitId, orgId, patientDetails, barcode, commonGroupNameForFish, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", dataset1, dataset3, stain, culture, sensitivity, microscopy: '', stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { fishResultsReport: [], probeResultsHer: [], commonGroupNameForFish: [], reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], commonGroupNameForFish: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', dataset1: [], dataset3: [], stain: [], culture: [], sensitivity: [], microscopy: [], stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { fishResultsReport: [], probeResultsHer: [], commonGroupNameForFish: [], reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], commonGroupNameForFish: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', dataset1: [], dataset3: [], stain: [], culture: [], sensitivity: [], microscopy: [], stationary: false },
        };
    }
}