import { METHOD_NAME_AND_SAMPLE, R_AND_D_REPORT_VALUES } from "./api-urls";
import { get } from "./Service";

export const getRandDReportValues = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${R_AND_D_REPORT_VALUES}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getMethodNameAndSample = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${METHOD_NAME_AND_SAMPLE}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}
