import { CLIENT_STATUS, GRP_LEVEL_REPORT_GRAPHS, IMAGES_FOR_IMMULITE, INVESTIGATION_DETAILS_MERGED } from "./api-urls";
import { get } from "./Service";


export const getInvestigationForMerged = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${INVESTIGATION_DETAILS_MERGED}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getGrpLevelReportGraphs = async (visitId, orgId, templateId, invId, pkgId) => {
    try {
        const response = await get(`${GRP_LEVEL_REPORT_GRAPHS}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}&pkgId=${pkgId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getImagesForImmulite = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${IMAGES_FOR_IMMULITE}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getClientStatus = async (visitId, orgId) => {
    try {
        const response = await get(`${CLIENT_STATUS}?pVisitId=${visitId}&orgId=${orgId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}