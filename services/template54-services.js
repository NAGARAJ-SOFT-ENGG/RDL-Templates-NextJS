import { COMMON_GROUP_NAME_FOR_FISH, GET_METHOD_NAME_AND_SAMPLE, GET_RANDD_REPORTVALUES_T2907 } from "./api-urls";
import { get } from "./Service";

export const getCommonMethodNameAndSampleT2432 = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_METHOD_NAME_AND_SAMPLE}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getCommonGroupNameForFishT2432 = async (pVisitID, orgId, templateId, invId) => {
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

export const getRandDReportValuesT2432 = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_RANDD_REPORTVALUES_T2907}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}