import { Page } from "@/components/mhl/page"
import { PageWithoutTable } from "@/components/mhl/pageWithoutTable"
import SubGttPlot from "@/components/mhl/sub-templates/sub-gtt-plot"
import SubInterpretationThyroid from "@/components/mhl/sub-templates/sub-interpretation-thyroid"
import SubInterpretationVitamin from "@/components/mhl/sub-templates/sub-interpretation-vitamin"
import SubElectroImages from "@/components/mhl/sub-templates/subElectroImages"
import TabluarInterpretationMultiColumn from "@/components/mhl/sub-templates/tabular-interpretation-multi-column"
import Tr from "@/components/mhl/table-row"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common"
import { getClientStatus, getGrpLevelReportGraphs, getImagesForImmulite, getInvestigationForMerged } from "@/services/inv-values-merged"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { getinvestigationvaluesreportHLA } from "@/services/template2252-services"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new";
import { handleAccession, handleTemplateId, convertInterpretationTo } from "@/utils/utils"

import React from "react"

export default function template140({ accessionData }) {


    function Lookup(dataset, keyField, keyValue, returnField) {
        
        const dataArray = Array.isArray(dataset) ? dataset : Object.values(dataset);
        const foundItem = dataArray.find(item => item[keyField] == keyValue);
        return foundItem ? foundItem[returnField] : null;
    }

    return (
        <>
            {accessionData && accessionData.length > 0 && accessionData.map((accessionDataItem, accessionDataIndex) =>

                <>

                    <Page key={accessionDataIndex} templateId={2252} data={accessionDataItem.patientDetails.length > 0 ? accessionDataItem.patientDetails[0] : []} barcode={accessionDataItem.barcode} image={""} orgs={accessionDataItem.orgs} pVisitId={accessionDataItem.pVisitId} inv={accessionDataItem.imageSource} bgImage={accessionDataItem.image} imageData={accessionDataItem.orgs} draftStatus={accessionDataItem.draftStatus} nablData={accessionDataItem.nablData} noHeader stationary={accessionDataItem.stationary}>


                        {accessionDataItem.data && accessionDataItem.data.length > 0 &&
                            Array.from(new Set(accessionDataItem.data.map(item => item.id))).map(id => {
                                const uniqueItem = accessionDataItem.data.find(item => item.id === id);
                                return uniqueItem.pagehide !== "A" ? (
                                    <tr style={{ fontSize: "10pt" }} className="top-header" key={id}>
                                        <td style={{ fontWeight: 'bold', fontSize: "10pt" }} colSpan={4}>
                                            <div className="d-flex justify-content-center">
                                                <p style={{ textAlign: 'center', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                                    SUMMARY REPORT
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : null;
                            })
                        }
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data
                            .map((item, index) =>
                                <>
                                    {index == 0 &&
                                        <tr>
                                            <td colSpan={4} style={{ paddingLeft: '2rem' }}>
                                                <table style={{ width: '95%' }}>
                                                    <thead>
                                                        <tr>
                                                            <th style={{ width: '0.34375in' }}></th>
                                                            <th style={{ width: '1.13542in' }}></th>
                                                            <th style={{ width: '2.32075in' }}></th>

                                                        </tr>
                                                    </thead>
                                                    {item?.pagehide?.trim() !== "A" &&
                                                        <tbody>
                                                            <>
                                                                <tr style={{ height: '0.26389in', border: '1px solid' }}>
                                                                    <td style={{ padding: '2pt', border: '1px solid', textAlign: 'center', }} colSpan={2}></td>
                                                                    <td style={{ padding: '2pt', border: '1px solid', textAlign: 'center', }} colSpan={1}>
                                                                        Recipient
                                                                    </td>
                                                                    <td style={{ padding: '2pt', border: '1px solid', textAlign: 'center', }} colSpan={1}>
                                                                        Donor
                                                                    </td>
                                                                </tr>
                                                                <tr style={{ height: '0.26389in', border: '1px solid' }}>
                                                                    <td style={{ border: '1px solid' }} colSpan={2}>
                                                                        <p>NAME</p>
                                                                    </td>

                                                                    <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center', whiteSpace: 'nowrap' }} colSpan={1} >
                                                                        <span style={{ fontFamily: 'Times New Roman', fontSize: '10pt', textAlign: 'center' }}
                                                                            dangerouslySetInnerHTML={{
                                                                                __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_NAME")[0].Result}`


                                                                            }}

                                                                        />
                                                                    </td>
                                                                    <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center', whiteSpace: 'nowrap' }} colSpan={1} >
                                                                        <span style={{ fontFamily: 'Times New Roman', fontSize: '10pt', textAlign: 'center' }}
                                                                            dangerouslySetInnerHTML={{
                                                                                __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_NAME")[0].Result}`

                                                                            }}

                                                                        />
                                                                    </td>


                                                                </tr>
                                                                <tr style={{ height: '0.26389in', border: '1px solid' }}>
                                                                    <td style={{ border: '1px solid' }} colSpan={2}>
                                                                        <p>AGE/SEX</p>
                                                                    </td>


                                                                    <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} colSpan={1} >
                                                                        <span style={{ fontFamily: 'Times New Roman', fontSize: '10pt', textAlign: 'center' }}
                                                                            dangerouslySetInnerHTML={{
                                                                                __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_AGESEX")[0].Result}`

                                                                            }}

                                                                        />
                                                                    </td>
                                                                    <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} colSpan={1} >
                                                                        <span style={{ fontFamily: 'Times New Roman', fontSize: '10pt', textAlign: 'center' }}
                                                                            dangerouslySetInnerHTML={{
                                                                                __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_AGESEX")[0].Result}`

                                                                            }}

                                                                        />
                                                                    </td>


                                                                </tr>
                                                                <tr style={{ height: '0.26389in', border: '1px solid' }}>
                                                                    <td style={{ border: '1px solid', fontSize: '10pt' }} colSpan={2}>
                                                                        <p>VID</p>
                                                                    </td>

                                                                    <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} colSpan={1} >
                                                                        <span style={{ fontFamily: 'Times New Roman', fontSize: '10pt', textAlign: 'center' }}
                                                                            dangerouslySetInnerHTML={{
                                                                                __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_VID")[0].Result}`

                                                                            }}

                                                                        />
                                                                    </td>
                                                                    <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} colSpan={1} >
                                                                        <span style={{ fontFamily: 'Times New Roman', fontSize: '10pt', textAlign: 'center' }}
                                                                            dangerouslySetInnerHTML={{
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_VID")[0].Result}`

                                                                            }}

                                                                        />
                                                                    </td>


                                                                </tr>

                                                                <tr style={{ height: '0.26389in', border: '1px solid' }}>
                                                                    <td style={{ border: '1px solid' }} colSpan={2}>
                                                                        <p>Relationship of Donor with Recipient</p>
                                                                    </td>
                                                                    <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} colSpan={4} >
                                                                        <span style={{ fontFamily: 'Times New Roman', fontSize: '10pt', textAlign: 'center' }}
                                                                            dangerouslySetInnerHTML={{
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RELATION")[0].Result}`

                                                                            }}

                                                                        />
                                                                    </td>

                                                                </tr>
                                                            </>

                                                        </tbody>
                                                    }
                                                </table>
                                            </td>
                                        </tr>}
                                </>
                            )}


                        {accessionDataItem.data &&
                            accessionDataItem.data.length > 0 &&
                            Array.from(new Set(accessionDataItem.data.map(item => item.id)))
                                .map(id => {
                                    const item = accessionDataItem.data.find(el => el.id === id);

                                    return item?.pagehide.trim() != "A" ? (
                                        <tr className="w-100" key={id}>
                                            <td colSpan={4} style={{ textAlign: 'center' }}>
                                                <div style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                                    <p style={{
                                                        margin: 0, fontFamily: 'Courier New', fontSize: '10pt', fontWeight: 'normal', textDecoration: 'none', color: '#000000'
                                                        , fontWeight: 'bold'
                                                    }}>
                                                        HLA TYPING (BY LUMINEX)
                                                    </p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : null;
                                })}

                        {accessionDataItem.data && accessionDataItem.data.length > 0 && (() => {
                            const recipientItem = accessionDataItem.data.find(
                                (item) =>
                                    ['hla_recipient_s', 'hla_patient_s'].includes(item?.OutputInvestigationCode?.toLowerCase())
                            );
                            const donorItem = accessionDataItem.data.find(
                                (item) =>
                                    item?.OutputInvestigationCode?.toLowerCase() === 'hla_donor_s'
                            );

                            if (!recipientItem?.ImageSource && !donorItem?.ImageSource) {
                                return null;
                            }

                            return (
                                <tr>
                                    <td style={{ padding: '0' }} colSpan={4}>
                                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                                            {recipientItem?.ImageSource && (
                                                <img
                                                    src={`data:image/jpeg;base64,${recipientItem.ImageSource}`}
                                                    alt="HLA Recipient"
                                                    style={{ width: '10rem', height: 'auto', objectFit: 'contain' }}
                                                />
                                            )}
                                            {donorItem?.ImageSource && (
                                                <img
                                                    src={`data:image/jpeg;base64,${donorItem.ImageSource}`}
                                                    alt="HLA Donor"
                                                    style={{ width: '10rem', height: 'auto', objectFit: 'contain' }}
                                                />
                                            )}
                                        </div>
                                        <div style={{ display: 'flex', gap: '5rem', justifyContent: 'center' }}>
                                            <p style={{ width: '50%', textAlign: 'right' }}>RECIPIENT</p>
                                            <p style={{ width: '50%', textAlign: 'left' }}>DONOR</p>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })()}

                      

                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            <>
                                <tr>
                                    <td colSpan={4} style={{ paddingLeft: '2rem' }}>
                                        <table className="w-60" style={{ width: '95%' }}>
                                            <thead>

                                                <tr>
                                                    {/* <th style={{ width: '5.34375in' }}></th>
                                                <th style={{ width: '5.34375in' }}></th>
                                                <th style={{ width: '5.34375in' }}></th> */}

                                                </tr>
                                            </thead>


                                            <tbody>

                                                <>
                                                    {item.OutputInvestigationCode.trim() === "HLA_RECIPIENT_HLAA" && (
                                                        <tr style={{ height: '0.26389in', border: '1px solid' }}>
                                                            <td colSpan={1} style={{ padding: '2pt', border: '1px solid', textAlign: 'center', width: '20%' }} >

                                                            </td>
                                                            <td style={{ padding: '2pt', border: '1px solid', textAlign: 'center', }} colSpan={2}>
                                                                Recipient
                                                            </td>
                                                            <td style={{ padding: '2pt', border: '1px solid', textAlign: 'center', width: '40%' }} colSpan={2}>
                                                                Donor
                                                            </td>

                                                        </tr>
                                                    )}


                                                    {item.OutputInvestigationCode.trim() === "HLA_RECIPIENT_HLAA" &&
                                                        <tr style={{ height: '0.26389in', border: '1px solid' }}>
                                                            <td style={{ border: '1px solid', width: '20%' }} colSpan={1}>
                                                                <p>HLA-A*</p>
                                                            </td>

                                                            <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center', width: '20%' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_HLAA")[0].Result}`

                                                                    }}

                                                                />
                                                            </td>

                                                            <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center', width: '20%' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_HLAA")[0].Description}`

                                                                    }}

                                                                />
                                                            </td>

                                                            <td colSpan={1} style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center', width: '20%' }}  >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_HLAA")[0].Result}`

                                                                    }}

                                                                />
                                                            </td>

                                                            <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} colSpan={1} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_HLAA")[0].Description}`

                                                                    }}

                                                                />
                                                            </td>

                                                        </tr>

                                                    }
                                                    {item.OutputInvestigationCode.trim() === "HLA_RECIPIENT_HLAB" &&

                                                        <tr style={{ height: '0.26389in', border: '1px solid' }}>
                                                            <td style={{ border: '1px solid', width: '20%' }} >
                                                                <p>HLA-B*</p>
                                                            </td>

                                                            <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center', width: '20%' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML= {{
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_HLAB")[0].Result}`}}
/>

                                                            </td>

                                                            <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_HLAB")[0].Description}`}}/>

                                                            </td>

                                                            <td colSpan={1} style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }}>
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_HLAB")[0].Result}`}}/>

                                                            </td>

                                                            <td colSpan={1} style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_HLAB")[0].Description}`}}/>

                                                            </td>
                                                        </tr>

                                                    }
                                                    {item.OutputInvestigationCode.trim() === "HLA_RECIPIENT_HLAD" &&
                                                        <tr style={{ height: '0.26389in', border: '1px solid' }}>
                                                            <td style={{ border: '1px solid', width: '20%' }} >
                                                                <p>HLA-DRB1*</p>
                                                            </td>

                                                            <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_HLAD")[0].Result}`}}/>

                                                            </td>

                                                            <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_HLAD")[0].Description}`}}/>

                                                            </td>

                                                            <td colSpan={1} style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }}>
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_HLAD")[0].Result}`}}/>

                                                            </td>

                                                            <td colSpan={1} style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_HLAD")[0].Description}`}}/>

                                                            </td>

                                                        </tr>
                                                    }
                                                    {item.OutputInvestigationCode.trim() === "HLA_RECIPIENT_HLACW" &&
                                                        <tr style={{ height: '0.26389in', border: '1px solid' }}>
                                                            <td style={{ border: '1px solid', width: '20%' }} colSpan={1}>
                                                                <p>HLA-Cw*</p>
                                                            </td>

                                                            <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_HLACW")[0].Result}`}}/>

                                                            </td>

                                                            <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_HLACW")[0].Description}`}}/>

                                                            </td>

                                                            <td colSpan={1} style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }}>
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_HLACW")[0].Result}`}}/>

                                                            </td>

                                                            <td colSpan={1} style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_HLACW")[0].Description}`}}/>

                                                            </td>
                                                        </tr>
                                                    }
                                                    {item.OutputInvestigationCode.trim() === "HLA_RECIPIENT_HLADQB" &&

                                                        <tr style={{ height: '0.26389in', border: '1px solid' }}>
                                                            <td style={{ border: '1px solid', width: '20%' }} colSpan={1}>
                                                                <p>HLA-DQB1*</p>
                                                            </td>

                                                            <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_HLADQB")[0].Result}`}}/>

                                                            </td>

                                                            <td style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_RECIPIENT_HLADQB")[0].Description}`}}/>

                                                            </td>

                                                            <td colSpan={1} style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }}>
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_HLADQB")[0].Result}`}}/>

                                                            </td>

                                                            <td colSpan={1} style={{ paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', border: '1px solid', textAlign: 'center' }} >
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '12pt', textAlign: 'center' }}
                                                                    dangerouslySetInnerHTML={{ 
                                                                        __html: `${accessionDataItem.data.filter(t=>t.OutputInvestigationCode == "HLA_DONOR_HLADQB")[0].Description}`}}/>

                                                            </td>

                                                        </tr>
                                                    }
                                                </>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>

                            </>
                        )}
                        <tr>
                            <td>

                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) => (
                            <React.Fragment key={index}>
                                {
                                    (item?.InvestigationID != null || item?.InvestigationID >= 0) ? (
                                        item?.OutputInvestigationCode?.trim() === "HLA_REMARK_SUMMARY" ? (
                                            <>
                                                <tr style={{ height: '0.25625in' }}>
                                                    <td colSpan={4}>
                                                        <div style={{ paddingBottom: '50px', paddingTop: '10px', paddingLeft: '24px' }}>
                                                            <span
                                                                style={{ fontFamily: 'Times New Roman', fontSize: '10pt', padding: '2pt', textAlign: 'center', paddingBottom: '4px' }}
                                                                dangerouslySetInnerHTML={{ __html: item?.NAME }}
                                                            />
                                                            <span
                                                                style={{ fontFamily: 'Courier New', fontSize: '10pt', padding: '2pt', paddingBottom: '4px' }}
                                                                dangerouslySetInnerHTML={{
                                                                    __html: (!item?.NAME || item.NAME === "") ? null : ":"
                                                                }}
                                                            />
                                                            <span
                                                                style={{ fontFamily: 'Times New Roman', fontSize: '10pt', padding: '2pt', paddingBottom: '4px' }}
                                                                dangerouslySetInnerHTML={{
                                                                    __html: item?.IsAbnormal === "A" || item?.IsAbnormal === "L" || item?.IsAbnormal === "P"
                                                                        ? (item?.RetestRecheck == null || item?.RetestRecheck === "")
                                                                            ? `<b><u>${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes(",")
                                                                                ? item?.Result?.trim().replace(",", " (") + ")"
                                                                                : item?.Result}</u></b>`
                                                                            : `<b><u>${(item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes(",")
                                                                                ? item?.Result?.trim().replace(",", " (") + ")"
                                                                                : item?.Result} ${item?.RetestRecheck}</u></b>`
                                                                        : (item?.RetestRecheck == null || item?.RetestRecheck === "")
                                                                            ? (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes(",")
                                                                                ? item?.Result?.trim().replace(",", " (") + ")"
                                                                                : item?.Result
                                                                            : (item?.PatternID == 2 || item?.PatternID == 1) && item?.Result?.trim().includes(",")
                                                                                ? item?.Result?.trim().replace(",", " (") + ") " + item?.RetestRecheck
                                                                                : item?.Result + " " + item?.RetestRecheck,
                                                                }}
                                                            />
                                                        </div>
                                                    </td>
                                                </tr>
                                                <tr className="tr">
                                                    <td colSpan={4} style={{ paddingBottom: '12px' }}>
                                                        <TabluarInterpretationMultiColumnNew
                                                            object={convertInterpretationTo(accessionDataItem.interpretationList.filter(t => t?.grpId === item.grpid))}
                                                            colSpan={4}
                                                        />
                                                    </td>
                                                </tr>
                                            </>
                                        ) : null
                                    ) : null
                                }
                            </React.Fragment>
                        ))}
                        </td>
                        </tr>
                        <tr style={{ height: '0.49984in' }}> </tr>

                        <tr>
                            <td colSpan={4}>
                                <table style={{ width: '100%' }}>
                                    <thead>
                                        <th style={{ width: '0.26102in' }}></th>
                                        <th style={{ width: '2.73679in' }}></th>
                                        <th style={{ width: '0.0769in' }}></th>
                                        <th style={{ width: '4.10321in' }}></th>
                                        <th style={{ width: '0.03125in' }}></th>
                                    </thead>
                                    <tbody>
                                        <>
                                            {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.slice(0, 1).map((item, index) =>
                                                <>
                                                    <tr style={{ height: '0.26389in' }}>

                                                        <td colSpan={12} style={{ paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '6pt', paddingBottom: '2pt', border: 'none', textAlign: 'center', }} >
                                                            <span
                                                                style={{
                                                                    fontFamily: 'Times New Roman',
                                                                    fontSize: '10pt',
                                                                    fontWeight: 'bold',

                                                                }}
                                                                dangerouslySetInnerHTML={{
                                                                    __html:
                                                                        item?.OutputGroupingCode == 'HLAF13'
                                                                            ? 'TRANSPLANTATION IMMUNOLOGY'
                                                                            : 'TRANSPLANT IMMUNOLOGY &amp; IMMUNOGENETICS DEPARTMENT',
                                                                }}
                                                            />
                                                        </td>
                                                    </tr>


                                                    <tr style={{ height: '0.03125in' }}>
                                                        <td style={{ border: 'none' }}>
                                                            <img
                                                                src={item?.Paths}
                                                                alt=""
                                                                style={{ objectFit: 'scale-down', zIndex: 4 }}
                                                                hidden={true}
                                                            />
                                                        </td>

                                                        <td colSpan={4} style={{ border: 'none', paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt', textAlign: 'center' }}>
                                                            <span
                                                                style={{ fontFamily: 'Times New Roman', fontSize: '10pt', fontWeight: 'bold', }}
                                                                dangerouslySetInnerHTML={{
                                                                    __html: item?.OutputGroupingCode == 'HLAF9'
                                                                        ? `<br/><br/>${item?.NAME}`
                                                                        : item?.NAME
                                                                }}
                                                            />
                                                        </td>
                                                        <td style={{ border: 'none', paddingLeft: '3pt', paddingRight: '3pt', paddingTop: '3pt' }}>
                                                            <span
                                                                style={{ fontFamily: 'Times New Roman', fontSize: '10pt', fontWeight: 'normal', textAlign: 'center' }}
                                                                dangerouslySetInnerHTML={{ __html: item?.Paths }}
                                                            />
                                                        </td>
                                                    </tr>


                                                    <tr style={{ height: '0.03125in' }}>
                                                        <td colSpan={4} style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '3pt', textAlign: 'center' }}>
                                                            <span style={{ fontFamily: 'Times New Roman', fontWeight: 'bold', color: '#000000' }}>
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
                                                </>
                                            )}
                                            {/* {data && data.length > 0 && data.map((item, index) =>
                                            <>
                                                <tr style={{ height: '0.03125in' }}>
                                                    <td style={{ fontFamily: 'Times New Roman', fontSize: '10pt', fontWeight: 'bold', textAlign: 'center' }} colSpan={12}>
                                                        {
                                                            Lookup("HLA_RECIPIENT_NAME", item.OutputInvestigationCode, item.SampleName, data) === "" &&
                                                                Lookup("HLA_RECIPIENT_NAME", item.OutputInvestigationCode, item.SampleName, data) == null &&
                                                                Lookup("HLA_DONOR_NAME", item.OutputInvestigationCode, item.SampleName, data) === "" &&
                                                                Lookup("HLA_DONOR_NAME", item.OutputInvestigationCode, item.SampleName, data) == null
                                                                ? (
                                                                    Lookup("HLA_RECIPIENT", item.OutputGroupingCode, item.SampleName, data) === "" &&
                                                                        Lookup("HLA_RECIPIENT", item.OutputGroupingCode, item.SampleName, data) == null &&
                                                                        Lookup("HLA_DONOR", item.OutputGroupingCode, item.SampleName, data) === "" &&
                                                                        Lookup("HLA_DONOR", item.OutputGroupingCode, item.SampleName, data) == null
                                                                        ? (
                                                                            Lookup("HLA_CENTER1", item.OutputInvestigationCode, item.SampleName, data) === "" ||
                                                                                Lookup("HLA_CENTER1", item.OutputInvestigationCode, item.SampleName, data) == null
                                                                                ? `Sample - ${Lookup("HLAF10", item.OutputGroupingCode, item.SampleName, data) || item.SampleName}`
                                                                                : `Sample - ${Lookup("HLA_CENTER1", item.OutputInvestigationCode, item.SampleName, data)}`
                                                                        )
                                                                        : `Sample - Recipient: ${Lookup("HLA_RECIPIENT", item.OutputGroupingCode, item.SampleName, data)} & Donor: ${Lookup("HLA_DONOR", item.OutputGroupingCode, item.SampleName, data)}`
                                                                )
                                                                : `Sample - Recipient: ${Lookup("HLA_RECIPIENT_NAME", item.OutputInvestigationCode, item.SampleName, data)} & Donor: ${Lookup("HLA_DONOR_NAME", item.OutputInvestigationCode, item.SampleName, data)}`
                                                        }
                                                    </td>

                                                </tr>

                                            </>
                                        )} */}
                                        </>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                        (item?.GroupName === "" && (!item?.InvestigationID || item?.InvestigationID <= 0 || item?.Result == "") ? null : (item?.OutputInvestigationCode.trim() == 'HLA_UP') &&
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
                                            <tr>
                                                <td style={{ border: 'none' }}></td>
                                                <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt' }}>
                                                    <span
                                                        style={{ fontFamily: 'Courier New', fontSize: '10pt' }}
                                                        dangerouslySetInnerHTML={{ __html: item?.NAME }}
                                                    />
                                                </td>
                                                <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'left' }}>
                                                    <span
                                                        style={{ fontFamily: 'Courier New', fontSize: '10pt' }}
                                                        dangerouslySetInnerHTML={{
                                                            __html: (item?.NAME == null || item?.NAME == '' ? '' : ':'),
                                                        }}
                                                    />
                                                </td>
                                                <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'left' }}>
                                                    <span
                                                        style={{ fontFamily: 'Courier New', fontSize: '10pt' }}
                                                        dangerouslySetInnerHTML={{
                                                            __html: (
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
                                        </tbody>
                                    </table>
                                </td>
                            </tr>
                        ))}

                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            <>
                                {(!item.ImageSource == null || !item.ImageSource == undefined) && (item.OutputInvestigationCode.toLowerCase() == 'hla_recipient' || item?.OutputInvestigationCode?.toLowerCase() == "hla_patient") &&

                                    <>
                                        <tr style={{ height: '0.04984in' }}>
                                            <td style={{ border: 'none', padding: '2pt' }}>
                                                {!item?.ImageSource == null &&
                                                    !(item?.OutputInvestigationCode?.toLowerCase() == "hla_recipient" || item?.OutputInvestigationCode?.toLowerCase() == "hla_patient") ? null : (
                                                    <span style={{ fontFamily: 'Courier New', fontSize: '10pt', fontWeight: 'bold', textAlign: 'center', display: 'block' }}>
                                                        RECIPIENT
                                                    </span>
                                                )}
                                            </td>
                                        </tr>

                                        {(!item.ImageSource == null || !item.ImageSource == undefined) && (item.OutputInvestigationCode.toLowerCase() == 'hla_recipient' || item?.OutputInvestigationCode?.toLowerCase() == "hla_patient") &&
                                            <tr >
                                                <td style={{ padding: '0', border: 'none' }}>
                                                    {item?.ImageSource &&
                                                        <img
                                                            src={`data:image/jpeg;base64,${item.ImageSource}`}
                                                            alt="Image10"
                                                            style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                                                        />}
                                                </td>
                                            </tr>}
                                    </>}
                                {(!item.ImageSource && !(item.OutputInvestigationCode?.toLowerCase() === "hla_recipient" || item.OutputInvestigationCode?.toLowerCase() === "hla_patient")) &&

                                    <>
                                        <tr style={{ height: '0.04706in' }}>
                                            <td style={{ border: 'none', paddingLeft: '2pt', paddingRight: '2pt', paddingTop: '2pt', paddingBottom: '2pt', textAlign: 'center' }}>
                                                {(!item?.ImageSource == null) && item?.OutputInvestigationCode?.toLowerCase() == 'hla_donor' && (
                                                    <span
                                                        style={{ fontFamily: 'Courier New', fontSize: '10pt', fontWeight: 'bold' }}
                                                    >
                                                        DONOR
                                                    </span>
                                                )}
                                            </td>
                                        </tr>

                                        {(!item.ImageSource && !(item.OutputInvestigationCode?.toLowerCase() === "hla_recipient" || item.OutputInvestigationCode?.toLowerCase() === "hla_patient")) &&
                                            <tr >
                                                <td style={{ padding: '0', border: 'none' }}>
                                                    {item.ImageSource ? (
                                                        <img
                                                            src={`data:image/jpeg;base64,${item.ImageSource}`}
                                                            alt="Image"
                                                            style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                                                        />
                                                    ) : null}
                                                </td>
                                            </tr>
                                        }
                                    </>}

                            </>
                        )}

                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            item?.OutputInvestigationCode.trim() != "" && item?.OutputInvestigationCode != null &&
                            <>
                                <tr key={index}>
                                    <td colSpan={4} style={{ paddingLeft: '26px' }}>
                                        <table style={{ width: "200%" }}>
                                            <thead>
                                                <th style={{ width: '0.33593in' }}></th>
                                                <th style={{ width: '0.88276in' }}></th>
                                                <th style={{ width: '0.12021in' }}></th>
                                                <th style={{ width: '4.62776in' }}></th>
                                            </thead>
                                            <tbody>
                                                <>
                                                    {item.OutputGroupingCode === "HLAF7" ?
                                                        <tr style={{ height: '0.25625in' }}>
                                                            <td style={{ marginLeft: '25px' }}>
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '10pt', padding: '2pt', textAlign: 'center' }} dangerouslySetInnerHTML={{ __html: item?.NAME }} />
                                                            </td>
                                                            <td style={{}}>
                                                                <span
                                                                    style={{ fontFamily: 'Courier New', fontSize: '10pt', padding: '2pt' }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: (!item?.NAME || item.NAME === "") ? null : ":"
                                                                    }}
                                                                />
                                                            </td>

                                                            <td style={{ whiteSpace: 'nowrap' }}>
                                                                <span
                                                                    style={{ fontFamily: 'Times New Roman', fontSize: '10pt', padding: '2pt', }}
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
                                                        </tr> : null}
                                                </>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </>
                        )}

                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            item?.OutputInvestigationCode.trim() != "" && item?.OutputInvestigationCode != null &&
                            <>
                                <tr key={index}>
                                    <td colSpan={4}>
                                        <table>
                                            <thead>
                                                <th style={{ width: '0.3102in' }}></th>
                                                <th style={{ width: '0.3102in' }}></th>
                                                <th style={{ width: '2.75941in' }}></th>
                                                <th style={{ width: '0.09952in' }}></th>
                                                <th style={{ width: '3.98864in' }}></th>
                                            </thead>
                                            <tbody>
                                                <>
                                                    {(item?.OutputInvestigationCode.trim() == 'HLA_CENTER2') &&

                                                        <tr style={{ height: '0.03125in' }}>
                                                            <td colSpan={2} style={{ border: 'none', padding: '2pt' }}>
                                                                <div
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: item?.NAME || '',
                                                                    }}
                                                                    style={{
                                                                        fontWeight: 'bold',
                                                                    }}
                                                                />
                                                            </td>
                                                            <td style={{ border: 'none', padding: '2pt' }}>
                                                                <div
                                                                    style={{
                                                                        fontFamily: 'Courier New',
                                                                        fontSize: '10pt',
                                                                        textAlign: 'left',
                                                                    }}
                                                                />
                                                            </td>
                                                            <td style={{ border: 'none', padding: '2pt' }}>
                                                                <div
                                                                    style={{
                                                                        fontFamily: 'Courier New',
                                                                        fontSize: '10pt',
                                                                        textAlign: 'left',
                                                                    }}
                                                                />
                                                            </td>
                                                        </tr>}

                                                    {(item?.OutputInvestigationCode.trim() == 'HLA_CENTER1') ?
                                                        (<tr style={{ height: '0.03125in' }}>
                                                            <td style={{ border: 'none', padding: '2pt' }}>
                                                                <div
                                                                    style={{
                                                                        fontFamily: 'Courier New',
                                                                        fontSize: '10pt',
                                                                        fontWeight: 'normal',
                                                                    }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: item?.DeptPrintSeparately || '',
                                                                    }}
                                                                />
                                                            </td>
                                                            <td style={{ border: 'none', padding: '2pt' }}>
                                                                <div
                                                                    style={{
                                                                        fontFamily: 'Courier New',
                                                                        fontSize: '10pt',
                                                                        fontWeight: 'normal',
                                                                    }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: item?.NAME || '',
                                                                    }}
                                                                />
                                                            </td>
                                                            <td style={{ border: 'none', padding: '2pt', textAlign: 'left' }}>
                                                                <div
                                                                    style={{
                                                                        fontSize: '10pt',
                                                                    }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: item?.NAME ? ':' : '',
                                                                    }}
                                                                />
                                                            </td>
                                                            <td style={{ border: 'none', padding: '2pt', textAlign: 'left' }}>
                                                                <div
                                                                    style={{
                                                                        fontSize: '10pt',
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
                                                        </tr>) : null}

                                                    {false &&
                                                        <tr classNAME="tr">
                                                            <td colSpan={4} classNAME="">
                                                                <TabluarInterpretationMultiColumnNew object={convertInterpretationTo(accessionDataItem.interpretationList.filter(t => t?.invId == item.InvestigationID))} colSpan={6} /></td>

                                                        </tr>
                                                    }
                                                </>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </>
                        )}
                        {/* <tr style={{ height: '0.76389in' }}></tr> */}



                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            item?.ImageSource ? ( // Check if ImageSource is not null, undefined, or empty
                                (item.OutputInvestigationCode?.toLowerCase() === 'hla_recipient_s' ||
                                    item.OutputInvestigationCode?.toLowerCase() === 'hla_patient_s') && (
                                    <tr key={index}>
                                        <td colSpan={4} style={{ textAlign: 'center' }}>
                                            <img
                                                src={`data:image/jpeg;base64,${item.ImageSource}`}
                                                alt="Image"
                                                style={{
                                                    width: '20%',
                                                    height: 'auto',
                                                    objectFit: 'contain',
                                                    alignItems: 'center'
                                                }}
                                            />
                                        </td>
                                    </tr>
                                )
                            ) : null
                        )}

                        {/* <tr style={{ height: '0.26389in' }}>
                    </tr> */}


                        <tr>
                            <td></td>
                            <td style={{ margin: '0 auto' }} >
                                <table style={{ width: '300px', marginLeft: '-85px !important' }}>
                                    {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                                        <>
                                            {!item?.OutputGroupingCode?.trim() === "HLA_TABLE" && (
                                                <tr style={{ height: '0.03125in' }}>

                                                    <td
                                                        colSpan={5}
                                                        style={{
                                                            border: 'none',
                                                            paddingLeft: '3pt',
                                                            paddingRight: '10pt',
                                                            paddingTop: '10pt',
                                                            paddingBottom: '10pt',
                                                            textAlign: 'left',
                                                        }}
                                                    >
                                                        {item?.NAME && (
                                                            <span
                                                                style={{
                                                                    fontFamily: 'Times New Roman',
                                                                    fontSize: '10pt',
                                                                    fontWeight: 'bold',
                                                                    // whiteSpace: 'pre-wrap',
                                                                }}
                                                                dangerouslySetInnerHTML={{ __html: item?.NAME }}
                                                            />
                                                        )}
                                                    </td>
                                                </tr>
                                            )}

                                            {item?.InvestigationID > 0 && item?.OutputInvestigationCode?.trim() == "HLA_TABLE" && (
                                                <tr style={{ height: '0.03125in', width: "100%", paddingLeft: '12rem' }}>
                                                    {item?.NAME && (
                                                        <td
                                                            style={{
                                                                border: '0.5px solid',
                                                                verticalAlign: 'middle',
                                                                paddingLeft: '5pt',
                                                                paddingRight: '5pt',
                                                                paddingTop: '8pt',
                                                                paddingBottom: '8pt',
                                                                width: '15%',
                                                                whiteSpace: 'nowrap',
                                                                fontWeight: 'bold',

                                                            }}
                                                            dangerouslySetInnerHTML={{ __html: item?.NAME }}
                                                        />
                                                    )}

                                                    {item?.Result && (
                                                        <td
                                                            style={{
                                                                border: '0.5px solid',
                                                                verticalAlign: 'middle',
                                                                paddingLeft: '5pt',
                                                                paddingRight: '5pt',
                                                                paddingTop: '8pt',
                                                                paddingBottom: '8pt',
                                                                width: '25%',
                                                                textAlign: 'center',
                                                                fontWeight: 'bold',

                                                            }}
                                                        >
                                                            <span
                                                                style={{ fontFamily: 'Times New Roman', fontSize: '10pt', padding: '2pt', }}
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
                                                    )}

                                                    {/* {item?.descriptionArray?.[0]?.trim() && ( */}
                                                    {item.Description ?
                                                        <td
                                                            style={{
                                                                border: '0.5px solid',
                                                                verticalAlign: 'middle',
                                                                paddingLeft: '5pt',
                                                                paddingRight: '5pt',
                                                                paddingTop: '8pt',
                                                                paddingBottom: '8pt',
                                                                width: '25%',
                                                                fontWeight: 'bold',

                                                            }}
                                                        >
                                                            <span
                                                                style={{
                                                                    fontFamily: 'Times New Roman',
                                                                    fontSize: '10pt',
                                                                    fontWeight: 'bold',
                                                                    textAlign: 'center',
                                                                    width: '25%',
                                                                }}
                                                                dangerouslySetInnerHTML={{ __html: item?.Description }}
                                                            />
                                                        </td>
                                                        : null}
                                                    {/* )} */}

                                                    {/* {item?.IsRemarkExist?.[0]?.trim() === "N" && ( */}
                                                    {item.MedicalRemarks ?
                                                        <td
                                                            style={{
                                                                border: '0.5px solid',
                                                                verticalAlign: 'middle',
                                                                paddingLeft: '5pt',
                                                                paddingRight: '5pt',
                                                                paddingTop: '8pt',
                                                                paddingBottom: '8pt',
                                                                width: '25%',
                                                                textAlign: 'center',
                                                                fontWeight: 'bold',

                                                            }}
                                                        >
                                                            <span
                                                                style={{
                                                                    fontFamily: 'Times New Roman',
                                                                    fontSize: '10pt',
                                                                    fontWeight: 'bold',
                                                                    textAlign: 'center',
                                                                    width: '25%',
                                                                }}
                                                                dangerouslySetInnerHTML={{ __html: item?.MedicalRemarks }}
                                                            />
                                                        </td>
                                                        : null}
                                                </tr>
                                            )}

                                        </>
                                    )}
                                </table>
                            </td>
                        </tr>

                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            <>
                                {/* table page -2 comments and value */}
                                <tr>
                                    <td colSpan={4} style={{ paddingLeft: '26px' }}>
                                        <table >
                                            <thead>
                                                <th style={{ width: '0.33593in' }}></th>
                                                <th style={{ width: '0.88276in' }}></th>
                                                <th style={{ width: '0.12021in' }}></th>
                                                <th style={{ width: '4.62776in' }}></th>
                                            </thead>
                                            <tbody>
                                                <>

                                                    {(!item?.InvestigationID || item?.InvestigationID <= 0) ? null : ((item?.OutputInvestigationCode.trim() === 'HLA_REMARK') &&

                                                        <tr style={{ height: '0.25625in' }}>
                                                            <td style={{ marginLeft: '25px' }}>
                                                                {/* <span style={{ border: 'none', zIndex: 4, width: '50px', height: '50px' }}>{item?.IsNabl == 1 && <img src={item?.Paths} alt="Image28" style={{ border: 'none', zIndex: 4, width: '30px' }} />}</span> */}
                                                                <span style={{ fontFamily: 'Times New Roman', fontSize: '10pt', padding: '2pt', textAlign: 'center' }} dangerouslySetInnerHTML={{ __html: item?.NAME }} />
                                                            </td>
                                                            <td style={{}}>
                                                                <span
                                                                    style={{ fontFamily: 'Courier New', fontSize: '10pt', padding: '2pt' }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: (!item?.NAME || item.NAME === "") ? null : ":"
                                                                    }}
                                                                />
                                                            </td>

                                                            <td style={{ whiteSpace: 'nowrap' }}>
                                                                <span
                                                                    style={{ fontFamily: 'Times New Roman', fontSize: '10pt', padding: '2pt', }}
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
                                                </>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </>
                        )}

                        {/* <tr style={{ height: '0.36389in' }}></tr> */}
                        {accessionDataItem.data && accessionDataItem.data.length > 0 && accessionDataItem.data.map((item, index) =>
                            <>
                                {(!item?.InvestigationID || item?.InvestigationID <= 0) ? null : ((item?.OutputInvestigationCode === 'HLA_REMARK') &&


                                    <tr >
                                        <td colSpan={4}>
                                            <TabluarInterpretationMultiColumnNew object={convertInterpretationTo(accessionDataItem.interpretationList.filter(t => t?.invId == item.InvestigationID))} colSpan={4} style={{ paddingLeft: '30px' }} />
                                        </td>
                                    </tr>)}
                            </>
                        )}
                    </Page >
                </>
            )
            }

        </>

    )
}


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