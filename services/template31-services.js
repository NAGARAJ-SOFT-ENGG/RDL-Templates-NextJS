import { GET_METHOD_NAME_AND_SAMPLE, GET_R_AND_D_REPORT_VALUES } from "./api-urls";
import { get } from "./Service";


export const getRandDReportvalues = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_R_AND_D_REPORT_VALUES}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getMethodNameandSample = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_METHOD_NAME_AND_SAMPLE}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

