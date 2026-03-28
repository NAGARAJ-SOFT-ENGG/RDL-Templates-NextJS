/* eslint-disable react/jsx-key */
import { Nabl } from "@/components/mhl/Nabl";
import { Page } from "@/components/mhl/page";
import {
    getCommonImageSource,
    getCommonInvStatusForDraft,
    getCommonNablDetails,
    getCommonTemplateForORGS,
    getReportTemplate,
    getCommonGroupNameForFish,
    getMethodNameandSample,
} from "@/services/common";
import { getBarcode, getPatientBiographyNew } from "@/services/mhl-service";
import { getPendingListPendingItems } from "@/services/pending-list";
import { getTextReportPapSmearValues } from "@/services/template27-services";
import { handleAccession, handleImage, handleTemplateId } from "@/utils/utils";
import React from "react";

/**
 *
 * template No   : 27 
 * template name : TextReportPapSmear
 *
 */

const TEMPLATE_ID = 27;

export default function Template27({
    TextReportPapSmear,
    pVisitId,
    orgId,
    requiredData,
    patientDetails,
    barcode,
    randDReportValues,
    accessionNumbers,
    imageSource,
    departments,
    draftStatus,
    orgs,
    pendingList,
    nablData,
    image,
    stationary,
}) {

    return (
        <>
            <Page
                templateId={27}
                data={patientDetails.length > 0 ? patientDetails[0] : []}
                barcode={barcode}
                image={""}
                orgs={orgs}
                pVisitId={pVisitId}
                inv={imageSource}
                bgImage={image}
                imageData={orgs}
                draftStatus={draftStatus}
                nablData={nablData}
                noHeader
                stationary={stationary}
            >
                {TextReportPapSmear &&
                    TextReportPapSmear.length > 0 &&
                    TextReportPapSmear.map((item, index) => (
                        <>
                            <tr key={index}>
                                <td>
                                    <div
                                        style={{

                                            padding: "2pt",
                                        }}
                                    >
                                        <p
                                            style={{
                                                textAlign: "center",
                                                color: "#000000",
                                                fontWeight: "bold",
                                                fontStyle: "normal",
                                                textDecoration: "none",
                                            }}
                                        >
                                            {item.GroupName}
                                        </p>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={4}>
                                    <div
                                        style={{
                                            fontSize: "12pt",
                                            padding: "2pt",
                                        }}
                                    >
                                        <p
                                            style={{
                                                textAlign: "center",
                                                color: "#000000",
                                                fontWeight: "bold",
                                                textDecoration: "none",
                                            }}
                                        >
                                            {item.InvestigationName}
                                        </p>
                                    </div>
                                </td>
                                {item.IsRejected === "Y" && (
                                    <td>
                                        <p>
                                            * Result Invalidated <br />
                                            {item.Reason}
                                        </p>
                                    </td>
                                )}
                            </tr>
                            <tr>
                                <td colSpan={4}>
                                    <div
                                        style={{
                                            zIndex: 12,

                                            padding: "2pt",
                                            border: "none",
                                            fontStyle: "Tahoma",
                                            fontSize: "10pt"
                                        }}
                                    >
                                        <p
                                            style={{
                                                textAlign: "left",
                                                color: "#000000",
                                            }}
                                        >
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: item.Value,
                                                }}
                                            />
                                        </p>
                                    </div>
                                </td>
                            </tr>
                            {item.Comments && item.Comments.trim() !== "" && (
                                <tr>
                                    <td >
                                        <div
                                            style={{
                                                zIndex: 10,

                                                padding: "2pt",
                                                border: "none",
                                                fontStyle: "Tahoma",
                                                fontSize: "10pt"
                                            }}
                                        >
                                            <p
                                                style={{
                                                    textAlign: "left",
                                                    color: "#000000",
                                                    fontStyle: "normal",
                                                    textDecoration: "none",
                                                }}
                                            >
                                                Comments
                                            </p>
                                        </div>
                                    </td>
                                    <td>
                                        <div
                                            style={{
                                                zIndex: 11,
                                                left: "0.57325in",
                                                width: "0.3068in",
                                                padding: "2pt",
                                                border: "none",
                                                fontStyle: "Tahoma",
                                                fontSize: "10pt"
                                            }}
                                        >
                                            <p
                                                style={{
                                                    textAlign: "left",
                                                    color: "#000000",
                                                    fontStyle: "normal",
                                                    textDecoration: "none",
                                                }}
                                            >
                                                {item.Comments}
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </>
                    ))}
            </Page>
        </>
    );
}

export async function getServerSideProps(context) {
    try {
        const { pVisitId, orgId, accessionNumber, stationary, status, bytes, templateId } =
            context.query;
        const [patientDetails, barcode] = await Promise.all([
            getPatientBiographyNew(pVisitId, orgId),
            getBarcode(pVisitId, orgId),
        ]);
        let reportTemplate = []
        let TEMPLATE_ID = templateId;
        let accession = () => accessionNumber
        const invIdArray =
            accession() && accession().length > 0
                ? accession().split(",").map(Number)
                : [];
        const imageSourcePromises =
            invIdArray.length > 0
                ? invIdArray.map((element) =>
                    getCommonImageSource(pVisitId, orgId, element)
                )
                : [];
        if (accession().length > 0) {
            const [
                TextReportPapSmear,
                ...imageSourceResponses
            ] = await Promise.all([
                getTextReportPapSmearValues(pVisitId, orgId, TEMPLATE_ID, accession()),
                ...imageSourcePromises,
            ]);
            let accessionNumbers = accession();

            const nablList =
                invIdArray.length > 0
                    ? invIdArray.map((element) =>
                        getCommonNablDetails(pVisitId, orgId, TEMPLATE_ID, element)
                    )
                    : [];
            const nablData = await getCommonNablDetails(pVisitId, orgId, 0, "")
            const [draftStatus, orgs, pendingList,] =
                await Promise.all([
                    getCommonInvStatusForDraft(pVisitId, orgId, accession()),
                    getCommonTemplateForORGS(pVisitId, orgId, 4),
                    getPendingListPendingItems(pVisitId, orgId),

                ]);

            let departments = [];
            let image = handleImage(stationary, orgs);

            return {
                props: {
                    TextReportPapSmear,
                    reportTemplate,
                    pVisitId,
                    orgId,
                    patientDetails,
                    barcode,
                    accessionNumbers,
                    imageSource,
                    departments,
                    draftStatus,
                    orgs,
                    pendingList,
                    nablData,
                    image: image != undefined && image != null ? image : "",
                    stationary: stationary != undefined ? stationary : false,
                },
            };
        } else {
            return {
                props: {
                    reportTemplate: [],
                    pVisitId: [],
                    orgId: [],
                    patientDetails: [],
                    barcode: [],
                    accessionNumbers: [],
                    imageSource: [],
                    departments: [],
                    draftStatus: [],
                    orgs: [],
                    pendingList: [],
                    nablData: [],
                    image: "",
                    stationary: false,
                },
            };
        }
    } catch (error) {
        console.error("Error in getServerSideProps:", error);
        return {
            props: {
                reportTemplate: [],
                pVisitId: [],
                orgId: [],
                patientDetails: [],
                barcode: [],
                accessionNumbers: [],
                imageSource: [],
                departments: [],
                draftStatus: [],
                orgs: [],
                pendingList: [],
                nablData: [],
                image: "",
                stationary: false,
            },
        };
    }
}
