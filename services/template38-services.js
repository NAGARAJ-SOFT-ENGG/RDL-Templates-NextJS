import { COMMON_GROUP_NAME_FOR_FISH, GET_METHOD_NAME_AND_SAMPLE, RAND_D_REPORT_VALUES } from "./api-urls";
import { get } from "./Service";


export const getRandDReportValuesT4146 = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${RAND_D_REPORT_VALUES}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getGroupNameForFishT4146 = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${COMMON_GROUP_NAME_FOR_FISH}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}


export const getMethodNameandSampleT4146 = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_METHOD_NAME_AND_SAMPLE}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}
