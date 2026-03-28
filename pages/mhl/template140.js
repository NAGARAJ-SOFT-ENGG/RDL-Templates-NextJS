import { Page } from "@/components/mhl/page";
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import { getCommonGroupNameForFish, getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getInvestigationValuesReportCommonNabl, getReportTemplate } from "@/services/common";
import { getBarcode, getPatientBiography, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import { getinvestigationvaluesreportHLA } from "@/services/template140-services";
import { getMethodNameandSample } from "@/services/template31-services";
import { convertInterpretationTo } from "@/utils/utils";

import React from "react";
/**
 * 
 * template No   : 140
 * template name : InvestigationValuesCommonHLA
 * 
 */

export default function Template140({ accessionData }) {

    function Lookup(returnField, keyValue, keyField, dataset) {
        const foundItem = dataset.find(item => item[keyField] == keyValue);
        return foundItem ? foundItem[returnField] : null;
    }

    return (
        <>
            {accessionData && accessionData.length > 0 && accessionData.map((accessionDataItem, accessionDataIndex) =>

                <Page key={accessionDataIndex} templateId={140} data={accessionDataItem.patientDetails.length > 0 ? accessionDataItem.patientDetails[0] : []} barcode={accessionDataItem.barcode} image={""} orgs={accessionDataItem.orgs} pVisitId={accessionDataItem.pVisitId} inv={accessionDataItem.imageSource} bgImage={accessionDataItem.image} imageData={accessionDataItem.orgs} draftStatus={accessionDataItem.draftStatus} nablData={accessionDataItem.nablData} noHeader stationary={accessionDataItem.stationary}>

                    <>
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            index == 0 &&
                            <tr key={index}>
                                <td colSpan={4}>
                                    <table>
                                        <thead>
                                            <th style={{ width: '0.26102in' }}></th>
                                            <th style={{ width: '2.73679in' }}></th>
                                            <th style={{ width: '0.0769in' }}></th>
                                            <th style={{ width: '4.10321in' }}></th>
                                            <th style={{ width: '0.03125in' }}></th>
                                        </thead>
                                        <tbody>
                                            {
                                                <>

                                                    <tr >

                                                        {(
                                                            <td colSpan={4} style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '6pt', paddingBottom: '2pt', border: 'none', textAlign: 'center', width: '7.20917' }}>
                                                                <span
                                                                    style={{
                                                                        fontFamily: 'Times New Roman',
                                                                        fontSize: '12pt',
                                                                        fontWeight: 'bold',
                                                                    }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html:
                                                                            item?.OutputGroupingCode === 'HLAF13'
                                                                                ? 'TRANSPLANTATION IMMUNOLOGY'
                                                                                : 'TRANSPLANT IMMUNOLOGY & IMMUNOGENETICS DEPARTMENT',
                                                                    }}
                                                                />
                                                            </td>
                                                        )}

                                                    </tr>


                                                    <tr >
                                                        <td style={{ border: 'none', width: '0.26102in' }}>
                                                            <img
                                                                src={item?.Paths}

                                                                style={{ objectFit: 'scale-down', zIndex: 4 }}
                                                                hidden={true}
                                                            />
                                                        </td>

                                                        <td colSpan={4} style={{ border: 'none', paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', textAlign: 'center' }}>
                                                            <span
                                                                style={{ fontFamily: 'Times New Roman', fontSize: '12pt', fontWeight: 'bold', }}
                                                                dangerouslySetInnerHTML={{
                                                                    __html: item?.MethodName == ''
                                                                        ? `<br/><br/>`
                                                                        : item?.NAME
                                                                }}
                                                            />
                                                        </td>
                                                        <td style={{ border: 'none', paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', width: '0.03125in' }}>
                                                            <span
                                                                style={{ fontFamily: 'Times New Roman', fontSize: '12pt', fontWeight: 'normal', textAlign: 'center' }}
                                                                dangerouslySetInnerHTML={{ __html: item?.Paths }}
                                                            />
                                                        </td>
                                                    </tr>


                                                    <tr>
                                                        <td colSpan={4} style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '3pt', textAlign: 'center', }}>
                                                            <span style={{ fontFamily: 'Times New Roman', color: '#000000', fontWeight: 'bold' }}>
                                                                {(item?.OutputGroupingCode == "HLAF13") && (item?.MethodName != "")
                                                                    ? `(${item?.MethodName})`
                                                                    : (item?.OutputGroupingCode == "HLAF9")
                                                                        ? ""
                                                                        : (item?.MethodName == null) || (item?.MethodName == "")
                                                                            ? ""
                                                                            : `METHOD    : ${item?.MethodName?.toUpperCase()}`}
                                                                <br />
                                                            </span>
                                                        </td>
                                                    </tr>
                                                </>}
                                        </tbody>
                                    </table>
                                </td>
                            </tr>)}
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            item?.OutputGroupingCode == "HLAF13" &&
                            <tr key={index}>
                                <td colSpan={4}>
                                    <table className="w-100">
                                        <thead>

                                            <tr>
                                                <th style={{ width: '0.34375in' }}></th>
                                                <th style={{ width: '1.13542in' }}></th>
                                                <th style={{ width: '2.32075in' }}></th>
                                                <th style={{ width: '0.84225in' }}></th>
                                                <th style={{ width: '0.52457in' }}></th>
                                                <th style={{ width: '2.29039in' }}></th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {
                                                <>
                                                    <tr>
                                                        <td style={{ padding: '2pt', border: '1px solid', textAlign: 'center', }} >

                                                        </td>
                                                        <td />
                                                        <td style={{ padding: '2pt', border: '2px solid', textAlign: 'center', }} >
                                                            NAME
                                                        </td>
                                                        <td style={{ padding: '2pt', border: '2px solid', textAlign: 'center', }} >
                                                            Age
                                                        </td>
                                                        <td style={{ padding: '2pt', border: '2px solid', textAlign: 'center', }} >
                                                            Sex
                                                        </td>
                                                        <td style={{ padding: '2pt', border: '1px solid', textAlign: 'center', }} >
                                                            Relationship
                                                        </td>
                                                    </tr>

                                                    <tr >
                                                        <td style={{ border: 'none' }}>
                                                            <img
                                                                src={item?.Paths}
                                                                alt=""
                                                                style={{ display: 'none', zIndex: 4 }}
                                                            />
                                                        </td>
                                                        <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: 'none' }} colSpan="3">
                                                            <span
                                                                style={{
                                                                    fontFamily: 'Times New Roman',
                                                                    fontSize: '12pt',
                                                                    fontWeight: 'bold',
                                                                    textAlign: 'center',
                                                                }}
                                                                dangerouslySetInnerHTML={{
                                                                    __html:
                                                                        First(item?.OutputGroupingCode, 'DataSet1') == 'HLAF9'
                                                                            ? `<BR></BR>${item?.Name}`
                                                                            : item?.Name,
                                                                }}
                                                            />
                                                        </td>
                                                        <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: 'none' }}>
                                                            <span
                                                                style={{
                                                                    fontFamily: 'Times New Roman',
                                                                    fontSize: '12pt',
                                                                    fontWeight: 'normal',
                                                                    textAlign: 'center',
                                                                }}
                                                                dangerouslySetInnerHTML={{ __html: item?.Paths }}
                                                            />
                                                        </td>
                                                    </tr>


                                                    <tr >
                                                        <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '3pt', border: 'none' }}>
                                                            <span
                                                                style={{
                                                                    fontStyle: 'normal',
                                                                    fontFamily: 'Times New Roman',
                                                                    fontWeight: 'bold',
                                                                    textDecoration: 'none',
                                                                    color: '#000000',
                                                                    textAlign: 'center',
                                                                }}
                                                            />
                                                        </td>
                                                        <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '3pt', border: 'none' }} colSpan="3">
                                                            <span
                                                                style={{
                                                                    fontStyle: 'normal',
                                                                    fontFamily: 'Times New Roman',
                                                                    fontWeight: 'bold',
                                                                    textDecoration: 'none',
                                                                    color: '#000000',
                                                                    textAlign: 'center',
                                                                }}
                                                                dangerouslySetInnerHTML={{
                                                                    __html:
                                                                        item?.OutputGroupingCode == 'HLAF13' && item?.MethodName !== ''
                                                                            ? '(' + item?.MethodName + ')'
                                                                            : item?.OutputGroupingCode == 'HLAF9'
                                                                                ? ''
                                                                                : item?.MethodName == null || item?.MethodName == ''
                                                                                    ? ''
                                                                                    : 'METHOD    : ' + item?.MethodName.toUpperCase() + '<br></br>',
                                                                }}
                                                            />
                                                        </td>
                                                        <td />
                                                        <td />
                                                        <td style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '3pt', border: 'none' }}>
                                                            <span
                                                                style={{
                                                                    fontStyle: 'normal',
                                                                    fontFamily: 'Times New Roman',
                                                                    fontWeight: 'bold',
                                                                    textDecoration: 'none',
                                                                    color: '#000000',
                                                                    textAlign: 'center',
                                                                }}
                                                            />
                                                        </td>
                                                    </tr>

                                                </>
                                            }

                                        </tbody>
                                    </table>
                                </td>
                            </tr>)}
                        {/* {(item?.IsAbnormal === "A" || item?.IsAbnormal === "L" || item?.IsAbnormal === "P") && ( */}

                        {/* <tr >
                        <td colSpan={4}>
                            <table style={{ lineHeight: '1.3' }}>
                                <thead>
                                    <th style={{ width: '75%' }}></th>
                                    <th style={{ width: '25%' }}></th>
                                </thead>
                                <tbody>
                                    <tr  >
                                        <td>
                                            {data && data.length > 0 && data.map((item, index) =>

                                                <table>
                                                    <thead>
                                                        <th style={{ width: '0.31612in' }}></th>
                                                        <th style={{ width: '2.51296in' }}></th>
                                                        <th style={{ width: '0.12021in' }}></th>
                                                        <th style={{ width: '1.84281in' }}></th>
                                                    </thead>

                                                    <tbody>
                                                        {
                                                            (item?.GroupName !== '') ? null :
                                                                !(
                                                                    item?.NAME?.includes("EXAMINATION OF BLOOD FOR HLA CROSS-MATCH*") ||
                                                                    item?.NAME?.includes("Receipent Image") ||
                                                                    item?.NAME?.includes("Donor Image") ||
                                                                    item?.NAME?.includes("DONOR SPECIFIC ANTIBODY (DSA)") ||
                                                                    item?.NAME?.includes("Comment")
                                                                ) && (
                                                                    <tr key={index}>
                                                                        <td>
                                                                            {item?.IsNabl === 1 &&
                                                                                <img
                                                                                    src={item?.Paths}
                                                                                    alt="Image28"
                                                                                    style={{ border: 'none', zIndex: 4 }}
                                                                                />
                                                                            }
                                                                        </td>
                                                                        <td>
                                                                            <span
                                                                                style={{
                                                                                    fontFamily: 'Times New Roman',
                                                                                    fontSize: '10pt',
                                                                                    verticalAlign: 'top',
                                                                                    paddingLeft: '2pt',
                                                                                    paddingRight: '2pt',
                                                                                    paddingTop: '2pt',
                                                                                    paddingBottom: '2pt'
                                                                                }}
                                                                                dangerouslySetInnerHTML={{
                                                                                    __html: item?.NAME,
                                                                                }}
                                                                            />
                                                                        </td>
                                                                        <td style={{verticalAlign:'top'}}>
                                                                            <span
                                                                                style={{
                                                                                    fontFamily: 'Courier New',
                                                                                    fontSize: '10pt',
                                                                                    textAlign: 'left',
                                                                                    verticalAlign: 'top',
                                                                                    paddingLeft: '2pt',
                                                                                    paddingRight: '2pt',
                                                                                    paddingBottom: '2pt'
                                                                                }}
                                                                                dangerouslySetInnerHTML={{
                                                                                    __html: item?.NAME ? ":" : "",
                                                                                }}
                                                                            />
                                                                        </td>
                                                                        <td style={{verticalAlign:'top'}}>
                                                                            <span
                                                                                style={{
                                                                                    fontFamily: 'Times New Roman',
                                                                                    fontSize: '10pt',
                                                                                    textAlign: 'left',
                                                                                    verticalAlign: 'top',
                                                                                    paddingLeft: '2pt',
                                                                                    paddingRight: '2pt',
                                                                                    paddingTop: '2pt',
                                                                                    paddingBottom: '2pt',
                                                                                    display:'inline-block'
                                                                                }}
                                                                                dangerouslySetInnerHTML={{ 
                                                                                    __html: item?.IsAbnormal === "A" || item?.IsAbnormal === "L" || item?.IsAbnormal === "P"
                                                                                        ? (item?.RetestRecheck == null || item?.RetestRecheck === "")
                                                                                            ? `<b><u>${(item?.PatternID === 2 || item?.PatternID === 1) && item?.Result?.trim().includes(",") ? item?.Result?.trim().replace(",", " (") + ")" : item?.Result}</u></b>`
                                                                                            : `<b><u>${(item?.PatternID === 2 || item?.PatternID === 1) && item?.Result?.trim().includes(",") ? item?.Result?.trim().replace(",", " (") + ")" : item?.Result} ${item?.RetestRecheck}</u></b>`
                                                                                        : (item?.RetestRecheck == null || item?.RetestRecheck === "")
                                                                                            ? (item?.PatternID === 2 || item?.PatternID === 1) && item?.Result?.trim().includes(",")
                                                                                                ? item?.Result?.trim().replace(",", " (") + ")"
                                                                                                : item?.Result
                                                                                            : (item?.PatternID === 2 || item?.PatternID === 1) && item?.Result?.trim().includes(",")
                                                                                                ? item?.Result?.trim().replace(",", " (") + ") " + item?.RetestRecheck
                                                                                                : item?.Result + " " + item?.RetestRecheck
                                                                                }}
                                                                            />
                                                                        </td>
                                                                    </tr>
                                                                )
                                                        }
                                                    </tbody>

                                                </table>


                                            )}
                                        </td>
                                        <td className="d-flex">
                                            {data && data.length > 0 && data.map((item, index) =>
                                                index == 1 &&
                                                <table>

                                                    <tbody className="">
                                                        {(item?.GroupName != '') ? null :
                                                            <tr>

                                                                {data && data.length > 0 && data.map((item, index) =>
                                                                    <>
                                                                        {(!(item.ImageSource == null) && (item.OutputInvestigationCode.toLowerCase() == 'hla_recipient' || item?.OutputInvestigationCode?.toLowerCase() == "hla_patient")) &&
                                                                            <td className="" style={{ border: 'none', padding: '2pt' }}>
                                                                                {(!(item?.ImageSource == null) &&
                                                                                    (item?.OutputInvestigationCode?.toLowerCase() == "hla_recipient" || item?.OutputInvestigationCode?.toLowerCase() == "hla_patient")) ? (
                                                                                    <>
                                                                                        <span style={{ fontFamily: 'Courier New', fontSize: '10pt', fontWeight: 'bold', textAlign: 'center', display: 'block' }}>
                                                                                            RECIPIENT
                                                                                        </span>
                                                                                        <div>
                                                                                            {item?.ImageSource &&
                                                                                                <img
                                                                                                    src={`data:image/jpeg;base64,${item.ImageSource}`}
                                                                                                    alt="Image10"
                                                                                                    style={{ width: '1.3169in', height: 'auto', objectFit: 'cover' }}
                                                                                                />}
                                                                                        </div>
                                                                                    </>
                                                                                ) : null}
                                                                            </td>}
                                                                        {(!(item.ImageSource == null) && item.OutputInvestigationCode.toLowerCase() == 'hla_donor') &&

                                                                            <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'center', verticalAlign: 'top' }}>
                                                                                {(!(item?.ImageSource == null) && item?.OutputInvestigationCode?.toLowerCase() == 'hla_donor') && (
                                                                                    <span
                                                                                        style={{ fontFamily: 'Courier New', fontSize: '12pt', fontWeight: 'bold', display: 'block' }}
                                                                                    >
                                                                                        DONOR
                                                                                    </span>
                                                                                )}
                                                                                {item.ImageSource ? (
                                                                                    <img
                                                                                        src={`data:image/jpeg;base64,${item.ImageSource}`} // Assuming ImageSource contains base64 encoded image data
                                                                                        alt="Image"
                                                                                        style={{ width: '1.3169in', height: 'auto', objectFit: 'contain' }} // Fit the image proportionally
                                                                                    />
                                                                                ) : null}
                                                                            </td>}
                                                                    </>)}
                                                            </tr>}

                                                    </tbody>
                                                </table>

                                            )}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr> */}
                        {/* <tr>
                            <td colSpan={4}>
                                <table style={{ lineHeight: '1.3' }}>
                                    <thead>
                                        <tr>
                                            <th style={{ width: '75%' }}></th>
                                            <th style={{ width: '25%' }}></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                {accessionDataItem.data &&
                                                    accessionDataItem.data.length > 0 &&
                                                    accessionDataItem.data.map((item, index) => (
                                                        <table key={`table-${index}`}>
                                                            <thead>
                                                                <tr>
                                                                    <th style={{ width: '0.31612in' }}></th>
                                                                    <th style={{ width: '2.51296in' }}></th>
                                                                    <th style={{ width: '0.12021in' }}></th>
                                                                    <th style={{ width: '1.84281in' }}></th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {item?.GroupName !== '' ? null : !(item?.NAME?.includes("EXAMINATION OF BLOOD FOR HLA CROSS-MATCH*") || item?.NAME?.includes("Receipent Image")|| item?.NAME?.includes("PANEL REACTIVE ANTIBODY (PRA) SCREENING BY LUMINEX") || item?.NAME?.includes("Donor Image") || item?.NAME?.includes("DONOR SPECIFIC ANTIBODY (DSA)") || item?.NAME?.includes("Comment")) && (
                                                                    <tr key={`row-${index}`}>
                                                                        <td>
                                                                            {item?.IsNabl === 1 && (
                                                                                <img
                                                                                    src={item?.Paths}
                                                                                    alt="Image28"
                                                                                    style={{ border: 'none', zIndex: 4 }}
                                                                                />
                                                                            )}
                                                                        </td>
                                                                        <td>
                                                                            <span
                                                                                style={{
                                                                                    fontFamily: 'Times New Roman',
                                                                                    fontSize: '10pt',
                                                                                    verticalAlign: 'top',
                                                                                    paddingLeft: '2pt',
                                                                                    paddingRight: '2pt',
                                                                                    paddingTop: '2pt',
                                                                                    paddingBottom: '2pt',
                                                                                }}
                                                                                dangerouslySetInnerHTML={{
                                                                                    __html: item?.NAME,
                                                                                }}
                                                                            />
                                                                        </td>
                                                                        <td style={{ verticalAlign: 'top' }}>
                                                                            <span
                                                                                style={{
                                                                                    fontFamily: 'Courier New',
                                                                                    fontSize: '10pt',
                                                                                    textAlign: 'left',
                                                                                    verticalAlign: 'top',
                                                                                    paddingLeft: '2pt',
                                                                                    paddingRight: '2pt',
                                                                                    paddingBottom: '2pt',
                                                                                }}
                                                                                dangerouslySetInnerHTML={{
                                                                                    __html: item?.NAME ? ':' : '',
                                                                                }}
                                                                            />
                                                                        </td>
                                                                        <td style={{ verticalAlign: 'top' }}>
                                                                            <span
                                                                                style={{
                                                                                    fontFamily: 'Times New Roman',
                                                                                    fontSize: '10pt',
                                                                                    textAlign: 'left',
                                                                                    verticalAlign: 'top',
                                                                                    paddingLeft: '2pt',
                                                                                    paddingRight: '2pt',
                                                                                    paddingTop: '2pt',
                                                                                    paddingBottom: '2pt',
                                                                                    display: 'inline-block',
                                                                                }}
                                                                                dangerouslySetInnerHTML={{
                                                                                    __html:
                                                                                        item?.IsAbnormal === 'A' ||
                                                                                            item?.IsAbnormal === 'L' ||
                                                                                            item?.IsAbnormal === 'P'
                                                                                            ? item?.RetestRecheck == null || item?.RetestRecheck === ''
                                                                                                ? `<b><u>${(item?.PatternID === 2 || item?.PatternID === 1) &&
                                                                                                    item?.Result?.trim().includes(',')
                                                                                                    ? item?.Result?.trim().replace(',', ' (') + ')'
                                                                                                    : item?.Result
                                                                                                }</u></b>`
                                                                                                : `<b><u>${(item?.PatternID === 2 || item?.PatternID === 1) &&
                                                                                                    item?.Result?.trim().includes(',')
                                                                                                    ? item?.Result?.trim().replace(',', ' (') + ')'
                                                                                                    : item?.Result
                                                                                                } ${item?.RetestRecheck}</u></b>`
                                                                                            : item?.RetestRecheck == null || item?.RetestRecheck === ''
                                                                                                ? (item?.PatternID === 2 || item?.PatternID === 1) &&
                                                                                                    item?.Result?.trim().includes(',')
                                                                                                    ? item?.Result?.trim().replace(',', ' (') + ')'
                                                                                                    : item?.Result
                                                                                                : (item?.PatternID === 2 || item?.PatternID === 1) &&
                                                                                                    item?.Result?.trim().includes(',')
                                                                                                    ? item?.Result?.trim().replace(',', ' (') + ') ' + item?.RetestRecheck
                                                                                                    : item?.Result + ' ' + item?.RetestRecheck,
                                                                                }}
                                                                            />
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    ))}
                                            </td>
                                            <td className="d-flex">
                                                {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                                                    index === 1 ? (
                                                        <table key={`image-table-${index}`}>
                                                            <tbody>
                                                                {item?.GroupName !== '' ? null : (
                                                                    <tr>
                                                                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((imgItem, imgIndex) =>
                                                                            !(imgItem.ImageSource == null) &&
                                                                                (imgItem.OutputInvestigationCode.toLowerCase() === 'hla_recipient' ||
                                                                                    imgItem?.OutputInvestigationCode?.toLowerCase() === 'hla_patient') ? (
                                                                                <td
                                                                                    key={`recipient-${imgIndex}`}
                                                                                    style={{ border: 'none', padding: '2pt' }}
                                                                                >
                                                                                    <span
                                                                                        style={{
                                                                                            fontFamily: 'Courier New',
                                                                                            fontSize: '10pt',
                                                                                            fontWeight: 'bold',
                                                                                            textAlign: 'center',
                                                                                            display: 'block',
                                                                                        }}
                                                                                    >
                                                                                        RECIPIENT
                                                                                    </span>
                                                                                    <div>
                                                                                        {imgItem?.ImageSource && (
                                                                                            <img
                                                                                                src={`data:image/jpeg;base64,${imgItem.ImageSource}`}
                                                                                                alt="Image10"
                                                                                                style={{
                                                                                                    width: '1.3169in',
                                                                                                    height: 'auto',
                                                                                                    objectFit: 'cover',
                                                                                                }}
                                                                                            />
                                                                                        )}
                                                                                    </div>
                                                                                </td>
                                                                            ) : !(imgItem.ImageSource == null) &&
                                                                                imgItem.OutputInvestigationCode.toLowerCase() === 'hla_donor' ? (
                                                                                <td
                                                                                    key={`donor-${imgIndex}`}
                                                                                    style={{
                                                                                        border: 'none',
                                                                                        paddingLeft: '2pt',
                                                                                        paddingRight: '2pt',
                                                                                        paddingTop: '2pt',
                                                                                        paddingBottom: '2pt',
                                                                                        textAlign: 'center',
                                                                                        verticalAlign: 'top',
                                                                                    }}
                                                                                >
                                                                                    <span
                                                                                        style={{
                                                                                            fontFamily: 'Courier New',
                                                                                            fontSize: '12pt',
                                                                                            fontWeight: 'bold',
                                                                                            display: 'block',
                                                                                        }}
                                                                                    >
                                                                                        DONOR
                                                                                    </span>
                                                                                    {imgItem.ImageSource ? (
                                                                                        <img
                                                                                            src={`data:image/jpeg;base64,${imgItem.ImageSource}`}
                                                                                            alt="Image"
                                                                                            style={{
                                                                                                width: '1.3169in',
                                                                                                height: 'auto',
                                                                                                objectFit: 'contain',
                                                                                            }}
                                                                                        />
                                                                                    ) : null}
                                                                                </td>
                                                                            ) : null
                                                                        )}
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    ) : null
                                                )}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr> */}


                        <tr>
                            <td colSpan={4}>
                                <table style={{ lineHeight: '1.3' }}>
                                    <thead>
                                        <tr>
                                            <th style={{ width: '75%' }}></th>
                                            <th style={{ width: '25%' }}></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                {accessionDataItem.data &&
                                                    accessionDataItem.data.length > 0 &&
                                                    accessionDataItem.data.map((item, index) => (
                                                        <table key={`table-${index}`}>
                                                            <thead>
                                                                <tr>
                                                                    <th style={{ width: '0.31612in' }}></th>
                                                                    <th style={{ width: '2.51296in' }}></th>
                                                                    <th style={{ width: '0.12021in' }}></th>
                                                                    <th style={{ width: '1.84281in' }}></th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {(( (item?.InvestigationID || item?.InvestigationID <= 0) && ((item?.OutputInvestigationCode != 'HLA_REMARK')) &&

                                                                    item?.Result.trim() != "" && 
                                                                    <tr key={`row-${index}`}>
                                                                        <td>
                                                                            {item?.IsNabl === 1 && (
                                                                                <img
                                                                                    src={item?.Paths}
                                                                                    alt="Image28"
                                                                                    style={{ border: 'none', zIndex: 4 }}
                                                                                />
                                                                            )}
                                                                        </td>
                                                                        <td>
                                                                            <span
                                                                                style={{
                                                                                    fontFamily: 'Times New Roman',
                                                                                    fontSize: '10pt',
                                                                                    verticalAlign: 'top',
                                                                                    paddingLeft: '2pt',
                                                                                    paddingRight: '2pt',
                                                                                    paddingTop: '2pt',
                                                                                    paddingBottom: '2pt',
                                                                                }}
                                                                                dangerouslySetInnerHTML={{
                                                                                    __html: item?.NAME,
                                                                                }}
                                                                            />
                                                                        </td>
                                                                        <td style={{ verticalAlign: 'top' }}>
                                                                            <span
                                                                                style={{
                                                                                    fontFamily: 'Courier New',
                                                                                    fontSize: '10pt',
                                                                                    textAlign: 'left',
                                                                                    verticalAlign: 'top',
                                                                                    paddingLeft: '2pt',
                                                                                    paddingRight: '2pt',
                                                                                    paddingBottom: '2pt',
                                                                                }}
                                                                                dangerouslySetInnerHTML={{
                                                                                    __html: item?.NAME ? ':' : '',
                                                                                }}
                                                                            />
                                                                        </td>
                                                                        <td style={{ verticalAlign: 'top' }}>
                                                                            <span
                                                                                style={{
                                                                                    fontFamily: 'Times New Roman',
                                                                                    fontSize: '10pt',
                                                                                    textAlign: 'left',
                                                                                    verticalAlign: 'top',
                                                                                    paddingLeft: '2pt',
                                                                                    paddingRight: '2pt',
                                                                                    paddingTop: '2pt',
                                                                                    paddingBottom: '2pt',
                                                                                    display: 'inline-block',
                                                                                }}
                                                                                dangerouslySetInnerHTML={{
                                                                                    __html:
                                                                                        item?.IsAbnormal === 'A' ||
                                                                                            item?.IsAbnormal === 'L' ||
                                                                                            item?.IsAbnormal === 'P'
                                                                                            ? item?.RetestRecheck == null || item?.RetestRecheck === ''
                                                                                                ? `<b><u>${(item?.PatternID === 2 || item?.PatternID === 1) &&
                                                                                                    item?.Result?.trim().includes(',')
                                                                                                    ? item?.Result?.trim().replace(',', ' (') + ')'
                                                                                                    : item?.Result
                                                                                                }</u></b>`
                                                                                                : `<b><u>${(item?.PatternID === 2 || item?.PatternID === 1) &&
                                                                                                    item?.Result?.trim().includes(',')
                                                                                                    ? item?.Result?.trim().replace(',', ' (') + ')'
                                                                                                    : item?.Result
                                                                                                } ${item?.RetestRecheck}</u></b>`
                                                                                            : item?.RetestRecheck == null || item?.RetestRecheck === ''
                                                                                                ? (item?.PatternID === 2 || item?.PatternID === 1) &&
                                                                                                    item?.Result?.trim().includes(',')
                                                                                                    ? item?.Result?.trim().replace(',', ' (') + ')'
                                                                                                    : item?.Result
                                                                                                : (item?.PatternID === 2 || item?.PatternID === 1) &&
                                                                                                    item?.Result?.trim().includes(',')
                                                                                                    ? item?.Result?.trim().replace(',', ' (') + ') ' + item?.RetestRecheck
                                                                                                    : item?.Result + ' ' + item?.RetestRecheck,
                                                                                }}
                                                                            />
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    ))}
                                            </td>
                                            <td className="d-flex">
                                                {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                                                    index === 1 ? (
                                                        <table key={`image-table-${index}`}>
                                                            <tbody>
                                                                {item?.GroupName !== '' ? null : (
                                                                    <tr>
                                                                        <td className="d-flex">
                                                                            {accessionDataItem.data &&
                                                                                accessionDataItem.data
                                                                                    .slice() // Create a shallow copy to avoid mutating the original array
                                                                                    .sort((a, b) => {
                                                                                        // Sort logic: 'hla_donor' comes before others
                                                                                        const aIsDonor = a?.OutputInvestigationCode?.toLowerCase() === 'hla_donor';
                                                                                        const bIsDonor = b?.OutputInvestigationCode?.toLowerCase() === 'hla_donor';
                                                                                        return bIsDonor - aIsDonor; // Sort 'hla_donor' first
                                                                                    })
                                                                                    .map((imgItem, imgIndex) => (
                                                                                        <React.Fragment key={`fragment-${imgIndex}`}>
                                                                                            {imgItem.ImageSource != null && imgItem.OutputInvestigationCode?.toLowerCase() === 'hla_donor' && (
                                                                                                <td
                                                                                                    key={`donor-${imgIndex}`}
                                                                                                    style={{ border: 'none', padding: '2pt', textAlign: 'center', verticalAlign: 'top' }}
                                                                                                >
                                                                                                    <span
                                                                                                        style={{
                                                                                                            fontFamily: 'Courier New',
                                                                                                            fontSize: '10pt',
                                                                                                            fontWeight: 'bold',
                                                                                                            display: 'block',
                                                                                                        }}
                                                                                                    >
                                                                                                        DONOR
                                                                                                    </span>
                                                                                                    <div>
                                                                                                        <img
                                                                                                            src={`data:image/jpeg;base64,${imgItem.ImageSource}`}
                                                                                                            alt="Donor Image"
                                                                                                            style={{
                                                                                                                width: '1.3169in',
                                                                                                                height: 'auto',
                                                                                                                objectFit: 'cover',
                                                                                                            }}
                                                                                                        />
                                                                                                    </div>
                                                                                                </td>
                                                                                            )}

                                                                                            {imgItem.ImageSource != null &&
                                                                                                (imgItem.OutputInvestigationCode?.toLowerCase() === 'hla_recipient' ||
                                                                                                    imgItem.OutputInvestigationCode?.toLowerCase() === 'hla_patient') && (
                                                                                                    <td
                                                                                                        key={`recipient-${imgIndex}`}
                                                                                                        style={{
                                                                                                            border: 'none',
                                                                                                            padding: '2pt',
                                                                                                            textAlign: 'center',
                                                                                                            verticalAlign: 'top',
                                                                                                        }}
                                                                                                    >
                                                                                                        <span
                                                                                                            style={{
                                                                                                                fontFamily: 'Courier New',
                                                                                                                fontSize: '12pt',
                                                                                                                fontWeight: 'bold',
                                                                                                                display: 'block',
                                                                                                            }}
                                                                                                        >
                                                                                                            RECIPIENT
                                                                                                        </span>
                                                                                                        <div>
                                                                                                            <img
                                                                                                                src={`data:image/jpeg;base64,${imgItem.ImageSource}`}
                                                                                                                alt="Recipient Image"
                                                                                                                style={{
                                                                                                                    width: '1.3169in',
                                                                                                                    height: 'auto',
                                                                                                                    objectFit: 'contain',
                                                                                                                }}
                                                                                                            />
                                                                                                        </div>
                                                                                                    </td>
                                                                                                )}
                                                                                        </React.Fragment>
                                                                                    ))}
                                                                        </td>


                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    ) : null
                                                )}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                        <>
                            {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) => {
                                item?.GroupName != '' &&
                                    <tr >
                                        <td style={{ border: 'none', width: '0.30639in' }}>
                                            <img
                                                src={item?.Paths}

                                                style={{ objectFit: 'scale-down', zIndex: 4 }}
                                                hidden={true}
                                            />
                                        </td>
                                        <td colSpan="3" style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt' }}>
                                            <span
                                                style={{ fontFamily: 'Times New Roman', fontWeight: 'bold' }}
                                                dangerouslySetInnerHTML={{ __html: item?.GroupName }}
                                            />
                                        </td>
                                    </tr>
                            })}

                            {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) => {
                                (!item?.InvestigationID || item?.InvestigationID <= 0 || item?.Result =="")
                                    ? null
                                    : (item?.OutputInvestigationCode?.trim() == "HLA_REMARK1" &&


                                        <tr >
                                            <td style={{ border: 'none' }}>
                                                <img
                                                    src={item?.Paths}

                                                    style={{ objectFit: 'scale-down', zIndex: 4 }}
                                                    hidden={true}
                                                />
                                            </td>
                                            <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt' }}>
                                                <span
                                                    style={{ fontFamily: 'Times New Roman', fontSize: '12pt' }}
                                                    dangerouslySetInnerHTML={{ __html: item?.NAME }}
                                                />
                                            </td>
                                            <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', textAlign: 'left' }}>
                                                <span
                                                    style={{ fontSize: '12pt', fontWeight: 'bold' }}
                                                    dangerouslySetInnerHTML={{
                                                        __html: item?.NAME == null || item?.NAME == '' ? '' : ':',
                                                    }}
                                                />
                                            </td>
                                            <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', textAlign: 'left' }}>
                                                <span
                                                    style={{ fontFamily: 'Times New Roman', fontSize: '12pt', fontWeight: 'normal' }}
                                                    dangerouslySetInnerHTML={{
                                                        __html: item?.IsAbnormal == 'A' || item?.IsAbnormal == 'L' || item?.IsAbnormal == 'P'
                                                            ? (item?.RetestRecheck == null || item?.RetestRecheck == '')
                                                                ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                    ? `<b><u>${item?.Result?.trim()?.replace(',', ' (')})</u></b>`
                                                                    : `<b><u>${item?.Result}</u></b>`
                                                                : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                    ? `<b><u>${item?.Result?.trim()?.replace(',', ' (')}) ${item?.RetestRecheck}</u></b>`
                                                                    : `<b><u>${item?.Result} ${item?.RetestRecheck}</u></b>`
                                                            : (item?.RetestRecheck == null || item?.RetestRecheck == '')
                                                                ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                    ? item?.Result?.trim()?.replace(',', ' (') + ')'
                                                                    : item?.Result
                                                                : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                    ? `${item?.Result?.trim()?.replace(',', ' (')}) ${item?.RetestRecheck}`
                                                                    : `${item?.Result} ${item?.RetestRecheck}`,
                                                    }}
                                                />
                                            </td>
                                        </tr>)
                            })}


                        </>



                        {/* {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            item?.GroupName != '' &&
                            <tr key={index}>
                                <td style={{ border: 'none' }}>
                                    <img
                                        src={item?.Paths}

                                        style={{ objectFit: 'scale-down', zIndex: 4, width: '0.30433in' }}
                                    />
                                </td>
                                <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', width: '0.82899in' }}>
                                    <span
                                        style={{ fontFamily: 'Courier New', fontSize: '12pt', fontWeight: 'bold' }}
                                        dangerouslySetInnerHTML={{ __html: `<br></br>` + item?.NAME }}
                                    />
                                </td>
                                <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'left', width: '0.38492in' }}>
                                    <span
                                        style={{ fontFamily: 'Courier New', fontSize: '12pt' }}
                                        dangerouslySetInnerHTML={{
                                            __html: `<br></br>` + (item?.NAME == null || item?.NAME == '' ? '' : ':'),
                                        }}
                                    />
                                </td>
                                <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'left', width: '5.94386in' }}>
                                    <span
                                        style={{ fontFamily: 'Courier New', fontSize: '12pt', fontWeight: 'bold' }}
                                        dangerouslySetInnerHTML={{
                                            __html: `<br></br>` + (
                                                item?.IsAbnormal == 'A' || item?.IsAbnormal == 'L' || item?.IsAbnormal == 'P'
                                                    ? (item?.RetestRecheck == null || item?.RetestRecheck == '')
                                                        ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                            ? `<b><u>${item?.Result?.trim()?.replace(',', ' (')})</u></b>`
                                                            : `<b><u>${item?.Result}</u></b>`
                                                        : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                            ? `<b><u>${item?.Result?.trim()?.replace(',', ' (')}) ${item?.RetestRecheck}</u></b>`
                                                            : `<b><u>${item?.Result} ${item?.RetestRecheck}</u></b>`
                                                    : (item?.RetestRecheck == null || item?.RetestRecheck == '')
                                                        ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                            ? item?.Result?.trim()?.replace(',', ' (') + ')'
                                                            : item?.Result
                                                        : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                            ? `${item?.Result?.trim()?.replace(',', ' (')}) ${item?.RetestRecheck}`
                                                            : `${item?.Result} ${item?.RetestRecheck}`
                                            ),
                                        }}
                                    />
                                </td>
                            </tr>
                        )} */}
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            !item?.OutputGroupingCode == "HLAF7" &&
                            <tr key={index}>
                                <td colSpan={4}>
                                    <table>
                                        <thead>
                                            <th style={{ width: '0.31189in' }}></th>
                                            <th style={{ width: '1.59072in' }}></th>
                                            <th style={{ width: '0.12021in' }}></th>
                                            <th style={{ width: '2.40921in' }}></th>
                                        </thead>
                                        <tbody>
                                            {
                                                <tr >
                                                    <td style={{ border: 'none' }}>
                                                        <img
                                                            src={item?.Paths}

                                                            style={{ objectFit: 'scale-down', zIndex: 4 }}
                                                        />
                                                    </td>
                                                    <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                                        <span
                                                            style={{ fontFamily: 'Courier New', fontSize: '12pt', fontWeight: 'bold' }}
                                                            dangerouslySetInnerHTML={{ __html: `<br></br>` + item?.NAME }}
                                                        />
                                                    </td>
                                                    <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'left' }}>
                                                        <span
                                                            style={{ fontFamily: 'Courier New', fontSize: '12pt' }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: `<br></br>` + (item?.NAME == null || item?.NAME == '' ? '' : ':'),
                                                            }}
                                                        />
                                                    </td>
                                                    <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'left' }}>
                                                        <span
                                                            style={{ fontFamily: 'Courier New', fontSize: '12pt', fontWeight: 'bold' }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: `<br></br>` + (
                                                                    item?.IsAbnormal == 'A' || item?.IsAbnormal == 'L' || item?.IsAbnormal == 'P'
                                                                        ? (item?.RetestRecheck == null || item?.RetestRecheck == '')
                                                                            ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                                ? `<b><u>${item?.Result?.trim()?.replace(',', ' (')})</u></b>`
                                                                                : `<b><u>${item?.Result}</u></b>`
                                                                            : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                                ? `<b><u>${item?.Result?.trim()?.replace(',', ' (')}) ${item?.RetestRecheck}</u></b>`
                                                                                : `<b><u>${item?.Result} ${item?.RetestRecheck}</u></b>`
                                                                        : (item?.RetestRecheck == null || item?.RetestRecheck == '')
                                                                            ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                                ? item?.Result?.trim()?.replace(',', ' (') + ')'
                                                                                : item?.Result
                                                                            : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim()?.includes(',')
                                                                                ? `${item?.Result?.trim()?.replace(',', ' (')}) ${item?.RetestRecheck}`
                                                                                : `${item?.Result} ${item?.RetestRecheck}`
                                                                ),
                                                            }}
                                                        />
                                                    </td>
                                                </tr>}
                                        </tbody>
                                    </table>
                                </td>
                            </tr>)}
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            <React.Fragment key={index}>
                                {(item?.OutputInvestigationCode.trim() == 'HLA_CENTER2') &&
                                    <tr>
                                        <td style={{ border: 'none', width: '0.3102in' }}>
                                            <img
                                                src={item?.Paths}

                                                style={{ objectFit: 'scale-down', zIndex: 4 }}
                                            />
                                        </td>
                                        <td colSpan={2} style={{ border: 'none', padding: '2pt', width: '3.06961in' }}>
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: item?.NAME || '',
                                                }}
                                                style={{
                                                    fontWeight: 'bold',
                                                }}
                                            />
                                        </td>
                                        <td style={{ border: 'none', padding: '2pt', width: '0.09952in' }}>
                                            <div
                                                style={{
                                                    fontFamily: 'Courier New',
                                                    fontSize: '12pt',
                                                    textAlign: 'left',
                                                }}
                                            />
                                        </td>
                                        <td style={{ border: 'none', padding: '2pt', width: '3.98864in' }}>
                                            <div
                                                style={{
                                                    fontFamily: 'Courier New',
                                                    fontSize: '12pt',
                                                    textAlign: 'left',
                                                }}
                                            />
                                        </td>
                                    </tr>}
                                {(item?.OutputInvestigationCode.trim() == 'HLA_CENTER1') &&
                                    <tr>
                                        <td style={{ border: 'none', width: '0.3102in' }}>
                                            <img
                                                src={item?.Paths}

                                                style={{ objectFit: 'scale-down', zIndex: 4 }}
                                            />
                                        </td>
                                        <td style={{ border: 'none', padding: '2pt', width: '0.3102in' }}>
                                            <div
                                                style={{
                                                    fontFamily: 'Courier New',
                                                    fontSize: '12pt',
                                                    fontWeight: 'normal',
                                                }}
                                                dangerouslySetInnerHTML={{
                                                    __html: item?.DeptPrintSeparately || '',
                                                }}
                                            />
                                        </td>
                                        <td style={{ border: 'none', padding: '2pt', width: '2.75941in' }}>
                                            <div
                                                style={{
                                                    fontFamily: 'Courier New',
                                                    fontSize: '12pt',
                                                    fontWeight: 'normal',
                                                }}
                                                dangerouslySetInnerHTML={{
                                                    __html: item?.NAME || '',
                                                }}
                                            />
                                        </td>
                                        <td style={{ border: 'none', padding: '2pt', textAlign: 'left', width: '0.09952in' }}>
                                            <div
                                                style={{
                                                    fontSize: '12pt',
                                                }}
                                                dangerouslySetInnerHTML={{
                                                    __html: item?.NAME ? ':' : '',
                                                }}
                                            />
                                        </td>
                                        <td style={{ border: 'none', padding: '2pt', textAlign: 'left', width: '3.98864in' }}>
                                            <div
                                                style={{
                                                    fontSize: '12pt',
                                                }}
                                                dangerouslySetInnerHTML={{
                                                    __html: item?.IsAbnormal == "A" || item?.IsAbnormal == "L" || item?.IsAbnormal == "P"
                                                        ? (item?.RetestRecheck == null || item?.RetestRecheck == ""
                                                            ? `<b><u>${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes("|")
                                                                ? `${item?.Result?.trim().replace("|", " (")} )`
                                                                : item?.Result}</u></b>`
                                                            : `<b><u>${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes("|")
                                                                ? `${item?.Result?.trim().replace("|", " (")} )`
                                                                : item?.Result} ${item?.RetestRecheck}</u></b>`
                                                        )
                                                        : (item?.RetestRecheck == null || item?.RetestRecheck == ""
                                                            ? `${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes("|")
                                                                ? `${item?.Result?.trim().replace("|", " (")} )`
                                                                : item?.Result}`
                                                            : `${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes("|")
                                                                ? `${item?.Result?.trim().replace("|", " (")} )`
                                                                : item?.Result} ${item?.RetestRecheck}`)
                                                }}
                                            />
                                        </td>
                                    </tr>}

                                {false &&
                                    <tr classNAME="tr">
                                        <td colSpan={4} classNAME="">
                                            <TabluarInterpretationMultiColumnNew object={convertInterpretationTo(accessionDataItem.interpretationList.filter(t => t?.invId == item.InvestigationID))} /></td>

                                    </tr>}
                            </React.Fragment>
                        )}

                        {/* table */}
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>


                            <React.Fragment key={index}>
                                {(item?.OutputGroupingCode.trim() == "HLA_TABLE") &&

                                    <tr >
                                        <td style={{ border: 'none', width: '0.40116in' }}>
                                            {/* Image hidden based on the condition */}
                                            <img src={item?.Paths} alt="Image35" style={{ display: 'none', zIndex: 4, }} />
                                        </td>
                                        <td
                                            colSpan={5}
                                            style={{
                                                border: 'none',
                                                paddingLeft: '3pt',
                                                paddingRight: '10pt',
                                                paddingTop: '10pt',
                                                paddingBottom: '10pt',
                                                textAlign: 'left',
                                                width: '6.70456in'

                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontFamily: 'Times New Roman',
                                                    fontSize: '12pt',
                                                    fontWeight: 'bold',
                                                    whiteSpace: 'pre-wrap',
                                                }}
                                                dangerouslySetInnerHTML={{ __html: item?.NAME }}
                                            />
                                        </td>
                                    </tr>}

                                {(!item?.InvestigationID || item?.InvestigationID <= 0) ? null : ((item?.OutputInvestigationCode.trim() == "HLA_TABLE") &&
                                    <tr >
                                        <td style={{ border: 'none', width: '0.40116in' }}>
                                            {/* Image hidden based on the condition */}
                                            <img src={item?.Paths} alt="Image35" style={{ display: 'none', zIndex: 4, }} />
                                        </td>
                                        <td
                                            style={{
                                                border: 'none',
                                                paddingLeft: '10pt',
                                                paddingRight: '10pt',
                                                paddingTop: '10pt',
                                                paddingBottom: '10pt',
                                                width: '2.15969in'
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontFamily: 'Times New Roman',
                                                    fontSize: '12pt',
                                                    fontWeight: 'bold',
                                                    whiteSpace: 'pre-wrap', // Allows text to grow
                                                }}
                                                dangerouslySetInnerHTML={{ __html: '' }} // No value provided
                                            />
                                        </td>
                                        <td
                                            style={{
                                                border: 'solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '5pt',
                                                paddingRight: '5pt',
                                                paddingTop: '8pt',
                                                paddingBottom: '8pt',
                                                width: '1.16575in'
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontFamily: 'Times New Roman',
                                                    fontSize: '12pt',
                                                    fontWeight: 'bold',
                                                    textAlign: 'left',
                                                }}
                                                dangerouslySetInnerHTML={{ __html: item?.NAME }}
                                            />
                                        </td>
                                        <td
                                            style={{
                                                border: 'solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '5pt',
                                                paddingRight: '5pt',
                                                paddingTop: '8pt',
                                                paddingBottom: '8pt',
                                                width: '1.18956in'
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontFamily: 'Times New Roman',
                                                    fontSize: '12pt',
                                                    fontWeight: 'bold',
                                                    textAlign: 'center',
                                                }}
                                                dangerouslySetInnerHTML={{
                                                    __html: item?.IsAbnormal == "A" || item?.IsAbnormal == "L" || item?.IsAbnormal == "P"
                                                        ? (item?.RetestRecheck == null || item?.RetestRecheck == ""
                                                            ? `<b><u>${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes("|")
                                                                ? `${item?.Result?.trim().replace("|", " (")} )`
                                                                : item?.Result}</u></b>`
                                                            : `<b><u>${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes("|")
                                                                ? `${item?.Result?.trim().replace("|", " (")} )`
                                                                : item?.Result} ${item?.RetestRecheck}</u></b>`
                                                        )
                                                        : (item?.RetestRecheck == null || item?.RetestRecheck == ""
                                                            ? `${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes("|")
                                                                ? `${item?.Result?.trim().replace("|", " (")} )`
                                                                : item?.Result}`
                                                            : `${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes("|")
                                                                ? `${item?.Result?.trim().replace("|", " (")} )`
                                                                : item?.Result} ${item?.RetestRecheck}`)
                                                }}
                                            />
                                        </td>
                                        <td
                                            style={{
                                                border: 'solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '5pt',
                                                paddingRight: '5pt',
                                                paddingTop: '8pt',
                                                paddingBottom: '8pt',
                                                width: '1in'
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontFamily: 'Times New Roman',
                                                    fontSize: '12pt',
                                                    fontWeight: 'bold',
                                                    textAlign: 'center',
                                                }}
                                                dangerouslySetInnerHTML={{ __html: item?.Description }}
                                            />
                                        </td>
                                        <td
                                            style={{
                                                border: 'solid',
                                                verticalAlign: 'middle',
                                                paddingLeft: '5pt',
                                                paddingRight: '5pt',
                                                paddingTop: '8pt',
                                                paddingBottom: '8pt',
                                                width: '1.18956in'
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontFamily: 'Times New Roman',
                                                    fontSize: '12pt',
                                                    fontWeight: 'bold',
                                                    textAlign: 'left',
                                                }}
                                                dangerouslySetInnerHTML={{ __html: item?.MedicalRemarks }}
                                            />
                                        </td>
                                    </tr>)}

                            </React.Fragment>
                        )}

                        {/* static text  */}
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) => {
                            item?.OutputGroupingCode == 'HLAF5' &&
                                <tr className="w-100">
                                    <td colSpan={5}>
                                        <div
                                            style={{

                                                border: 'none',
                                                paddingLeft: '2pt',
                                                paddingRight: '2pt',
                                                paddingTop: '2pt',
                                                paddingBottom: '2pt'
                                            }}
                                        >
                                            <p
                                                style={{
                                                    margin: 0,
                                                    fontFamily: 'Courier New',
                                                    fontSize: '12pt',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000'
                                                }}
                                            >
                                                (Test done using HLA typed panel of lymphocytes from 25/50
                                            </p>
                                            <p
                                                style={{
                                                    margin: 0,
                                                    fontFamily: 'Courier New',
                                                    fontSize: '12pt',
                                                    fontWeight: 'normal',
                                                    textDecoration: 'none',
                                                    color: '#000000'
                                                }}
                                            >
                                                donors)
                                            </p>
                                        </div></td>
                                </tr>
                        })}

                        {/* Tabular Interpretation Multi column Row -GRP */}
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) => {
                            (!item?.SubGroupInterpretation?.trim() || item?.SubGroupInterpretation?.trim() == "") ? null : (
                                <tr className="tr" >
                                    <td colSpan={4}><TabluarInterpretationMultiColumnNew object={convertInterpretationTo(accessionDataItem.interpretationList.filter(t => t?.grpId == item.grpid))}
                                        colSpan={5} /></td>
                                </tr>
                            )
                        })}

                        {/* table */}
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>

                            <tr key={index}>
                                <td colSpan={4}>
                                    <table>
                                        <thead>
                                            <th style={{ width: '0.33593in' }}></th>
                                            <th style={{ width: '0.88276in' }}></th>
                                            <th style={{ width: '0.12021in' }}></th>
                                            <th style={{ width: '4.62776in' }}></th>
                                        </thead>
                                        <tbody>
                                            <>

                                                {(!item?.InvestigationID || item?.InvestigationID <= 0) ? null : ((item?.OutputInvestigationCode.trim() == 'HLA_REMARK') &&
                                                    <tr >
                                                        <td>{item?.IsNabl == 1 &&
                                                            <img
                                                                src={item?.Paths}
                                                                alt="Image28"
                                                                style={{ border: 'none', zIndex: 4 }}
                                                            />}
                                                        </td>
                                                        <td>
                                                            <span
                                                                style={{ fontFamily: 'Times New Roman', fontSize: '10pt', verticalAlign: 'top', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}
                                                                dangerouslySetInnerHTML={{
                                                                    __html: item?.NAME,
                                                                }}
                                                            />
                                                        </td>
                                                        <td>
                                                            <span
                                                                style={{ fontFamily: 'Courier New', fontSize: '10pt', textAlign: 'left', verticalAlign: 'top', paddingLeft: '2pt', paddingRight: '2pt', paddingBottom: '2pt' }}
                                                                dangerouslySetInnerHTML={{
                                                                    __html: item?.NAME ? ":" : "",
                                                                }}
                                                            />
                                                        </td>
                                                        <td>
                                                            <span
                                                                style={{ fontFamily: 'Times New Roman', fontSize: '10pt', textAlign: 'left', verticalAlign: 'top', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}
                                                                dangerouslySetInnerHTML={{
                                                                    __html: item?.IsAbnormal == "A" || item?.IsAbnormal == "L" || item?.IsAbnormal == "P"
                                                                        ? (item?.RetestRecheck == null || item?.RetestRecheck == "")
                                                                            ? `<b><u>${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes(",") ? item?.Result?.trim().replace(",", " (") + ")" : item?.Result}</u></b>`
                                                                            : `<b><u>${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes(",") ? item?.Result?.trim().replace(",", " (") + ")" : item?.Result} ${item?.RetestRecheck}</u></b>`
                                                                        : (item?.RetestRecheck == null || item?.RetestRecheck == "")
                                                                            ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes(",")
                                                                                ? item?.Result?.trim().replace(",", " (") + ")"
                                                                                : item?.Result
                                                                            : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes(",")
                                                                                ? item?.Result?.trim().replace(",", " (") + ") " + item?.RetestRecheck
                                                                                : item?.Result + " " + item?.RetestRecheck,
                                                                }}
                                                            />
                                                        </td>
                                                    </tr>)}
                                                {(!item?.InvestigationID || item?.InvestigationID <= 0) ? null : ((item?.OutputInvestigationCode == 'HLA_REMARK') &&
                                                    <tr>
                                                        <td style={{ paddingLeft: '26px', width: '80%' }} colSpan={4}>
                                                            <TabluarInterpretationMultiColumnNew object={convertInterpretationTo(accessionDataItem.interpretationList.filter(t => t?.invId == item.InvestigationID))}
                                                                colSpan={5}
                                                                style={{ paddingLeft: '40px' }} />
                                                        </td>
                                                    </tr>
                                                )}
                                            </>
                                        </tbody>
                                    </table>
                                </td>
                            </tr>)}

                    </>

                </Page>

            )}

        </>
    );
};



export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        let stationaryValue = stationary !== undefined && stationary != null ? stationary : false
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ])
        let reportTemplate = []
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 ? accession().split(",").map(Number) : [];
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : []
        let accessionData = []
        if (accession().length > 0) {
            const accessionValues = accession().split(",");
            for (let i = 0; i < accessionValues.length; i++) {
                const [data, ...imageSourceResponses] = await Promise.all([
                    getinvestigationvaluesreportHLA(pVisitId, orgId, templateId, accessionValues[i]), ...imageSourcePromises])
                let accessionNumbers = accession()
                const interpretation = data.map(element => ([getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.InvestigationID, "INV"), getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, element.grpid, "GRP")])).flat()
                const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
                let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
                const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accessionValues[i]), getCommonTemplateForORGS(pVisitId, orgId, 4), getPendingListPendingItems(pVisitId, orgId), ...interpretation])
                let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
                let departments = data && data.length > 0 && data.map(item => item.DeptID).filter((value, index, self) => {
                    return self.indexOf(value) == index;
                })
                let image = stationaryValue == "true" && orgs && orgs.length > 0 ? orgs[0]?.WithStationary : orgs[0]?.WithOutStationary
                image = stationaryValue == "false" ? "" : image
                accessionData.push({ reportTemplate, pVisitId, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary:stationaryValue },
                )
            }
            return {
                props: { accessionData },
            };
        } else {
            return {
                props: { accessionData: [] },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { accessionData: [] },
        };
    }
}



