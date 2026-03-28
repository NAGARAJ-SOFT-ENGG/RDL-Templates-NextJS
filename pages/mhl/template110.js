import { Nabl } from "@/components/mhl/Nabl"
import { Page } from "@/components/mhl/page"
import TabluarInterpretationMultiColumnNew from "@/components/mhl/sub-templates/tabular-interpretation-multi-column-new"
import { getCommonImageSource, getCommonInvStatusForDraft, getCommonNablDetails, getCommonTemplateForORGS, getReportTemplate, getCommonGroupNameForFish, getMethodNameandSample } from "@/services/common"
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service"
import { getPendingListPendingItems } from "@/services/pending-list"
import { getTablularInterpretationMultiColumnDataset1 } from "@/services/tabluar-interpretation-multi-column"
import { getRandDReportvalues } from "@/services/template31-services"
import { convertInterpretationTo, handleAccession, handleImage, handleTemplateId } from "@/utils/utils"
import React from "react"



/**
 * 
 * template No   : 110
 * template name : RANDCommon
 * 
 */


const TEMPLATE_ID = 110;

export default function Template110({ pVisitId, orgId, requiredData, patientDetails, barcode, randDReportValues, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image, stationary, groupNameForFish, methodNameAndSample }) {


    return (
        <>

            <Page templateId={110} data={patientDetails.length > 0 ? patientDetails[0] : []} barcode={barcode} image={""} orgs={orgs} pVisitId={pVisitId} inv={imageSource} bgImage={image} imageData={orgs} draftStatus={draftStatus} nablData={nablData} noHeader stationary={stationary}>
                {groupNameForFish && groupNameForFish.length > 0 && groupNameForFish.map((item, index) =>
                    <tr style={{ fontSize: "9pt" }} key={index}>
                        <td style={{
                            paddingLeft: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "9pt"
                        }} colSpan={4} className="d-flex">
                            <div style={{ width: "0.24447in" }}><Nabl item={item} /></div>
                            <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', paddingLeft: '2pt', border: 'none' }}>
                                <p style={{ fontWeight: 'bold' }}>
                                    Test Name
                                </p>
                            </div>
                            <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', paddingLeft: '2pt', border: 'none' }}>
                                <p style={{ fontSize: '9pt', fontWeight: 'bold', textAlign: 'left' }}>
                                    :
                                </p>
                            </div>
                            <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', paddingLeft: '2pt', border: 'none' }}>
                                <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'bold', fontStyle: 'normal', textDecoration: 'none' }}>
                                    {item.NAME}
                                </p>
                            </div>
                        </td>
                    </tr>)}
                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                    <tr style={{ height: '0.25971in', fontSize: "9pt" }} key={index}>
                        <td style={{
                            paddingLeft: '2pt',
                            border: 'none',
                            fontWeight: 'bold',
                            fontSize: "9pt"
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
                    <td colSpan={4} style={{ paddingLeft: "26px", fontSize: "9pt" }}>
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
                <tr>
                    <td colSpan={4} style={{ paddingLeft: "30px" }}>
                        <table style={{ width: '95%', border: 'none', height: '0.26in' }}>
                            {randDReportValues && randDReportValues.length > 0 && (
                                <>
                                    <thead>
                                        <tr style={{ height: '0.26in', fontSize: "9pt" }}>
                                            {randDReportValues.map((item, index) => (
                                                <th key={index} style={{ border: '1px solid', paddingLeft: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                                    {item.NAME}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            {randDReportValues.map((item, index) => (
                                                <td key={index} style={{ fontSize: "9pt", border: '1px solid', paddingLeft: '2pt', textAlign: 'center', fontWeight: 'bold' }}>
                                                    {item.Value}
                                                </td>
                                            ))}
                                        </tr>
                                    </tbody>
                                </>
                            )}
                        </table>

                    </td>
                </tr>
                {/* {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                    item.MethodName.trim() == "" ? null :
                        <tr style={{ height: '0.25971in', fontSize: "9pt" }} key={index}>
                            <td style={{
                                padding: '2pt',
                                border: 'none',
                                fontWeight: 'bold',
                                fontSize: "9pt",
                                //paddingTop: "5px !important",
                            }} colSpan={4} className="d-flex">
                                <div style={{ width: "0.24447in" }}></div>
                                <div style={{ zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', paddingLeft: '2pt', border: 'none' }}>
                                    <p style={{ fontWeight: 'bold' }}>
                                        Method
                                    </p>
                                </div>
                
                                <div style={{ zIndex: 11, left: '2.47405in', height: '0.19073in', width: '0.10115in', paddingLeft: '2pt', border: 'none' }}>
                                    <p style={{ fontSize: '6pt', fontWeight: 'bold', textAlign: 'left' }}>
                                        :
                                    </p>
                                </div>

                                <div style={{ zIndex: 12, left: '2.57325in', width: '5.3068in', paddingLeft: '2pt', border: 'none' }}>
                                    <p style={{ textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none' }}>
                                        {item.MethodName}
                                    </p>
                                </div>
                            </td>
                        </tr>)} */}
                {methodNameAndSample && methodNameAndSample.length > 0 && methodNameAndSample.map((item, index) =>
                    item.MethodName.trim() === "" ? null :
                        <tr style={{ height: '0.25971in', fontSize: "9pt" }} key={index}>
                            <td style={{
                                padding: '2pt', border: 'none', fontWeight: 'bold', fontSize: "9pt",
                            }} colSpan={4} className="d-flex">
                                <div style={{ width: "0.24447in" }}></div>
                                <div style={{
                                    zIndex: 10, left: '0.33325in', height: '0.19073in', width: '2.11302in', paddingLeft: '2pt', border: 'none', paddingTop: '5px',
                                }}>
                                    <p style={{ fontWeight: 'bold' }}>
                                        Method
                                    </p>
                                </div>
                                <div style={{
                                    zIndex: 12, left: '2.57325in', width: '5.3068in', paddingLeft: '2pt', border: 'none', paddingTop: '5px',

                                }}>
                                    <p style={{
                                        textAlign: 'left', color: '#000000', fontWeight: 'normal', fontStyle: 'normal', textDecoration: 'none'
                                    }}>
                                        : {item.MethodName}
                                    </p>
                                </div>
                            </td>
                        </tr>
                )}
                {randDReportValues && randDReportValues.length > 0 &&
                    randDReportValues.reduce((acc, current) => {
                        if (!acc.some(item => item.Groupid === current.Groupid)) {
                            acc.push(current);
                        }
                        return acc;
                    }, [])
                        .filter(item => {
                            const interpretationContent = interpretationList.filter(t => t.grpId === item.Groupid);
                            return interpretationContent.length > 0;
                        })
                        .map((item, index) => (
                            <TabluarInterpretationMultiColumnNew
                                colSpan={4}
                                style={{ paddingLeft: '30px', fontSize: '1px !important' }}
                                key={index}
                                object={convertInterpretationTo(interpretationList.filter(t => t.grpId === item.Groupid))}
                            />
                        ))
                }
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
            const [randDReportValues, groupNameForFish, methodNameAndSample, ...imageSourceResponses] = await Promise.all([
                getRandDReportvalues(pVisitId, orgId, TEMPLATE_ID, accession()),
                getCommonGroupNameForFish(pVisitId, orgId, TEMPLATE_ID, accession()),
                getMethodNameandSample(pVisitId, orgId, TEMPLATE_ID, accession()), ...imageSourcePromises])
            let accessionNumbers = accession()
            const interpretation = randDReportValues.map(e => [{ id: e.INVID, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.INVID, "INV") },
            { id: e.Groupid, val: getTablularInterpretationMultiColumnDataset1(pVisitId, orgId, e.Groupid, "GRP") }]).flat()
                .filter((item, index, self) => index === self.findIndex(t => t.id === item.id)).map(item => item.val);

            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            let imageSource = imageSourceResponses.flat().map(src => src ?? null).filter(src => src !== null);
            const [draftStatus, orgs, pendingList, ...interpretationRes] = await Promise.all([
                getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                getCommonTemplateForORGS(pVisitId, orgId, TEMPLATE_ID),
                getPendingListPendingItems(pVisitId, orgId), ...interpretation])
            let interpretationList = interpretationRes.flat().map(src => ({ ...src, invId: src?.invId ?? null, grpId: src?.grpId ?? null })).filter(src => src !== null && src !== undefined);
            let departments = []
            let image = handleImage(stationary, orgs)

            return {
                props: { reportTemplate, randDReportValues, pVisitId, orgId, patientDetails, barcode, groupNameForFish, methodNameAndSample, accessionNumbers, imageSource, departments, interpretationList, draftStatus, orgs, pendingList, nablData, image: image != undefined && image != null ? image : "", stationary: stationary != undefined ? stationary : false },
            };
        } else {
            return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { reportTemplate: [], randDReportValues: [], pVisitId: [], orgId: [], patientDetails: [], barcode: [], accessionNumbers: [], imageSource: [], departments: [], interpretationList: [], draftStatus: [], orgs: [], pendingList: [], nablData: [], image: "", stationary: false } };
    }
}