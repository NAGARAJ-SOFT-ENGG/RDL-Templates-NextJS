




import Markers from "@/components/mhl/markers";
import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import Tr from "@/components/mhl/table-row";
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate } from "@/services/common";
import { getFlowCytoPanelDataset1, getFlowCytoPanelInvValuesReportMarker } from "@/services/flow-cyto-panel";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column";
import ConvertXmlToHtml from "@/utils/convert-xml-to-html";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";
/**
 *
 * template No   : 95
 * template name : FlowCytoPanel
 *
 */

export default function Template95({ pVisitId, orgId, requiredData, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, pendingList, nablData, image, markersData, stationary }) {



    const validation1 = (data) => {
        return (
            data.InvestigationID === null ||
            data.InvestigationID <= 0 ||
            data.OutputInvestigationCode === "Cyto" ||
            data.OutputInvestigationCode === "Marker" ||
            data.OutputInvestigationCode === "MarkerwithoutXml" ||
            data.OutputInvestigationCode === "PostMarker" ||
            data.OutputInvestigationCode === "Findings" ||
            data.OutputInvestigationCode === "Differ" ||
            !((data.ReferenceRange === null || data?.ReferenceRange === "") &&
                (data.Units === null || data.Units === ""))
        ) ? false : true;
    };



    return (
        <>
            {data && data.length > 0 &&
                <Page noHeader templateId={95} data={patientDetails[0]} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} stationary={stationary}>
                    <Tr colSpan={4} >
                        {data && data.length > 0 && data.map((item, index) =>
                            (item?.RowID === 0) &&
                            <>
                                <div key={index} className="d-flex">
                                    {item?.IsNabl == 1 ? <Nabl item={item} /> : <div className="" style={{ width: "0.24447in" }}></div>}
                                    <div key={index} className="d-flex ps-1 col" style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                        <div className='fw-bold ps-2 top-header' style={{ fontFamily: "Arial", fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: `${item?.PackageName}` }} />
                                    </div></div>
                            </>
                        )}
                    </Tr>

                    <Tr colSpan={4} >
                        {data && data.length > 0 && data.map((item, index) =>
                            (item?.PackageName == "Leukemia Characterisation Panel for ALL,Blood" ||
                                item?.PackageName == "Leukemia Characterisation Panel for AML,Blood" ||
                                item?.PackageName == "Leukemia Characterisation Panel for CLPD,Blood" ||
                                item?.PackageName == "Leukemia Comprehensive workup panel,Blood") &&
                            <>
                                <div key={index} className="d-flex">

                                    <div className="" style={{ width: "0.24447in" }}>
                                    </div>
                                    <div key={index} className="d-flex ps-1 justify-content-center col" style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                        <div className='fw-bold ps-2 top-header ' style={{ fontFamily: "Arial", fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: "<B>Peripheral Blood smear Examination</B>" }} />
                                    </div></div>
                            </>
                        )}
                    </Tr>

                    <Tr colSpan={4} >
                        {data && data.length > 0 && data.map((item, index) =>
                            (item?.PackageName === "Leukemia Characterisation Panel for ALL,Bone Marrow" ||
                                item?.PackageName === "Leukemia Characterisation Panel for AML,Bone Marrow" ||
                                item?.PackageName === "Leukemia Characterisation Panel for CLPD,Bone Marrow" ||
                                item?.PackageName === "Leukemia Comprehensive workup panel,Bone Marrow") &&
                            <>
                                <div key={index} className="d-flex">

                                    <div className="" style={{ width: "0.24447in" }}>
                                    </div>
                                    <div key={index} className="d-flex ps-1 justify-content-center col" style={{ fontFamily: "Arial", fontSize: "10pt" }}>
                                        <div className='fw-bold ps-2 top-header ' style={{ fontFamily: "Arial", fontSize: '10pt' }} dangerouslySetInnerHTML={{ __html: "<B>Bone Marrow Aspiration</B>" }} />
                                    </div></div>
                            </>
                        )}
                    </Tr>

                    {data && data.length > 0 && data.filter(item => validation1(item)).map((item, index) =>
                        <tr key={index}>

                            <td className={" text-nowrap fw-bold pt-2 pb-1 "} colSpan={1}  ><div className="d-flex">
                                {item?.IsNabl == 1 ? <Nabl item={item} /> : <div className="" style={{ width: "0.24447in" }}> </div>}<div>{item?.Name} </div></div>
                            </td>
                            <td className={" text-nowrap pt-2 pb-1 "} colSpan={3}>{(item.IsAbnormal === "A" || item.IsAbnormal === "L" || item.IsAbnormal === "P") ?
                                (item.RetestRecheck == null || item.RetestRecheck === "" ?
                                    <span dangerouslySetInnerHTML={{ __html: `<b><u>${item.Result}</u></b>` }} /> :
                                    <span dangerouslySetInnerHTML={{ __html: `<b><u>${item.Result} ${item.RetestRecheck}</u></b>` }} />
                                ) :
                                (item.RetestRecheck == null || item.RetestRecheck === "" ?
                                    item.Result :
                                    `${item.Result} ${item.RetestRecheck}`
                                )
                            }</td>
                        </tr>
                    )}



                    <Tr colSpan={4} >
                        {data && data.length > 0 && data.filter(item => item.OutputInvestigationCode == 'Findings').map((item, index) =>
                            <React.Fragment key={index}>
                                <>
                                    <div className="d-flex">
                                        {item?.IsNabl == 1 ? <Nabl item={item} /> : <div className="" style={{ width: "0.24447in" }}> </div>}
                                        <div className="d-flex flex-column  w-100" style={{ marginRight: '20px' }}>
                                            <div className={` d-flex py-2 border border-dark text-nowrap fw-bold `} >{item?.Name} :</div>
                                            <div className={` d-flex border py-3 pt-4 border-dark border-top-0 fw-bold lh-1 fs-10pt`} dangerouslySetInnerHTML={{ __html: `${item?.Result}` }} ></div>
                                        </div>
                                    </div>
                                </>

                            </React.Fragment>
                        )}
                    </Tr>

                    <Tr colSpan={4}>
                        {data && data.length > 0 && data.filter(item => item.OutputGroupingCode == "Panel1").map((item, index) =>
                            <React.Fragment key={index}>
                                <>
                                    <div className="d-flex ">
                                        {item.IsNabl == 1 ? <Nabl item={item} /> : <div style={{ width: "0.24447in" }}></div>}
                                        <div className={`d-flex justify-content-center `}>{item.Name}</div>
                                    </div>
                                </>

                            </React.Fragment>
                        )}
                    </Tr>

                    <Tr colSpan={4}>
                        {data && data.length > 0 && data.filter(item => item.OutputInvestigationCode === "Cyto").map((item, index) =>
                            <React.Fragment key={index}>
                                <>
                                    <div className="d-flex ">
                                        {item.IsNabl == 1 ? <Nabl item={item} /> : <div style={{ width: "0.24447in" }}></div>}
                                        <div className="d-flex ">
                                            <div className={`d-flex justify-content-center `}>{item.Name}</div>
                                            <div className={`d-flex justify-content-center `}>{item.Result}</div>
                                        </div>
                                    </div>
                                </>

                            </React.Fragment>
                        )}
                    </Tr>

                    <Tr colSpan={4}>
                        {data && data.length > 0 && data.filter(item => !item.Notes.trim() == "" && !item.Notes == null).map((item, index) =>
                            <React.Fragment key={index}>
                                <>
                                    <div className="d-flex ">
                                        <div style={{ width: "0.24447in" }}></div>
                                        <div className={`d-flex`}>{item.Notes}</div>
                                    </div>
                                </>

                            </React.Fragment>
                        )}
                    </Tr>

                    <Tr colSpan={4}>
                        {data && data.length > 0 && data.filter(item => item.MedicalRemarks.trim() != "" && item.MedicalRemarks.trim() != null && item.OutputInvestigationCode.trim() != "MarkerwithoutXml").map((item, index) =>
                            <React.Fragment key={index}>
                                <>
                                    <div className="d-flex ">
                                        <div style={{ width: "0.24447in" }}></div>
                                        <div className={``}>{item.MedicalRemarks}</div>
                                    </div>
                                </>

                            </React.Fragment>
                        )}
                    </Tr>

                    <Tr colSpan={4} >
                        {data && data.length > 0 && data.filter(item => item.OutputGroupingCode == "Differ" && !item.InvestigationID).map((item, index) =>
                            <React.Fragment key={index}>
                                <>
                                    <div className="d-flex pt-2">
                                        {item.IsNabl == 1 ? <Nabl item={item} /> : <div style={{ width: "0.24447in" }}></div>}
                                        <div className={`d-flex justify-content-center text-decoration-underline py-2`} dangerouslySetInnerHTML={{ __html: `${item?.Name}` }} ></div>
                                    </div>
                                </>

                            </React.Fragment>
                        )}
                    </Tr>

                    <Tr colSpan={4} >
                        {data && data.length > 0 && data.filter(item => item.OutputInvestigationCode == "Differ" && item.InvestigationID > 0).map((item, index) =>
                            <div key={index} className="d-flex py-2 lh-1">
                                {item.IsNabl == 1 ? <Nabl item={item} /> : <div style={{ width: "0.24447in" }}></div>}
                                <div className={"col  fw-bold"} >{item?.Name}</div>
                                <div className={"col-8 "} >{item?.Result}</div>
                            </div>
                        )}
                    </Tr>

                    <Tr colSpan={4} >
                        {data && data.length > 0 && data.filter(item => item.OutputGroupingCode == "MarkerHeader").map((item, index) =>
                            <React.Fragment key={index}>
                                <>
                                    <div className="d-flex pt-2 ">
                                        {item.IsNabl == 1 ? <Nabl item={item} /> : <div style={{ width: "0.24447in" }}></div>}
                                        <div className={`d-flex justify-content-center fw-bold  py-2`} dangerouslySetInnerHTML={{ __html: `${item?.Name}` }} ></div>
                                    </div>
                                </>

                            </React.Fragment>
                        )}
                    </Tr>


                    <Tr colSpan={4}>
                        {data && data.length > 0 && data.map((item, index) =>
                            (item.OutputGroupingCode == "MarkerHeader" || item?.Name == "<B>Result</B>") &&
                            <div className="d-flex">
                                <div style={{ width: "0.24447in" }}></div>
                                <div className="d-flex border border-dark w-100" >
                                    <div className="col fw-bold ps-1">Markers</div>
                                    <div className="col fw-bold border-start border-dark border-end text-center">Percentage Positivity</div>
                                    <div className="col fw-bold text-center">Remarks</div>
                                </div>
                            </div>
                        )}
                    </Tr>

                    {data && data.length > 0 && data.map((item, index) =>

                        <React.Fragment key={index}>


                            <Tr colSpan={4}>

                                {(item.OutputGroupingCode == "MarkerHeaders" && item.GroupName != "") &&
                                    <div className="d-flex">
                                        {item.IsNabl == 1 ? <Nabl item={item} /> : <div style={{ width: "0.24447in" }}></div>}
                                        <div className="d-flex border border-dark w-100" >
                                            <div className="col-9 ps-1" dangerouslySetInnerHTML={{ __html: `${item?.Name}` }}></div>
                                        </div>
                                    </div>}
                                {(item.OutputInvestigationCode == "Marker") &&
                                    (<>
                                        <div style={{ paddingLeft: '0.2391in' }}>
                                            <Markers data={markersData.filter(t => (t.TestCode == item.CodeName))} />
                                        </div>
                                    </>)}


                            </Tr>


                        </React.Fragment>
                    )}

                    {data && data.length > 0 && data.filter(item => (item.OutputInvestigationCode == "PostMarker")).map((item, index) =>
                        <React.Fragment key={index}>
                            <Tr colSpan={4} >
                                <>

                                    <div className="d-flex">
                                        {item.IsNabl == 1 ? <Nabl item={item} /> : <div style={{ width: "0.24447in" }}></div>}
                                        <div className="col">{item.Name}</div>
                                        <div className="col-9" dangerouslySetInnerHTML={{ __html: `${item?.Result}` }}></div>
                                    </div>

                                </>

                            </Tr>
                        </React.Fragment>)}
                    <tr>
                        <td colSpan={4} style={{ fontSize: "11px", paddingLeft: '' }} className="pt-3" >
                            <div className="d-flex">
                                <div style={{ width: "0.24447in" }}></div>
                                <div>
                                    Note: This is Laboratory developed test (LDT) & its performance characteristics has been validated at Metropolis Healthcare Ltd. lab.
                                </div>
                            </div>
                        </td>
                    </tr>

                </Page>}
        </>
    )
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } = context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId)
        ]);
        let reportTemplate = []
        let accession = () => accessionNumber
        const invIdArray = accession() && accession().length > 0 && accession().length > 1 ? accession().split(",").map(Number) : accession();
        const imageSourcePromises = invIdArray.length > 0 ? invIdArray.map(element => getCommonImageSource(pVisitId, orgId, element)) : [];
        if (accession().length > 0) {
            const [data, ...imageSourceResponses] = await Promise.all([getFlowCytoPanelDataset1(pVisitId, orgId, templateId, accession()), ...imageSourcePromises]);
            let accessionNumbers = accession();
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const markers = data.map(element => ({ id: element.GrpID, val: getFlowCytoPanelInvValuesReportMarker(pVisitId, orgId, element.GrpID) }))
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id))
                .map(item => item.val);
            const [...markersResponse] = await Promise.all(markers);
            const markersData = markersResponse.flat();
            const interpretation = data.map(e => [{ id: e.InvestigationID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.InvestigationID, "INV") },
            { id: e.GrpID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.GrpID, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, ...interpretationRes] = await Promise.all([getCommonInvStatusForDraft(pVisitId, orgId, accession()), getCommonTemplateForORGS(pVisitId, orgId, templateId), ...interpretation]);
            let interpretationList = interpretationRes.flat()
            let image = handleImage(stationary, orgs)
            return {
                props: { reportTemplate, pVisitId, orgId, patientDetails, barcode, data, accessionNumbers, imageSource, interpretationList, draftStatus, orgs, nablData, image: image != undefined && image != null ? image : "", markersData, stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return {
                props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', markersData: [], stationary: false },
            };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { reportTemplate: [], pVisitId: null, orgId: null, patientDetails: [], barcode: [], data: [], accessionNumbers: '', imageSource: [], interpretationList: [], draftStatus: [], orgs: [], nablData: [], image: '', markersData: [], stationary: false },
        };
    }
}
