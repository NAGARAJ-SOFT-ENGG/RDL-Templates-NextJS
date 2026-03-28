import {  GET_METHOD_NAME_AND_SAMPLE, GET_RANDD_REPORTVALUES_T2907 } from "./api-urls";
import { get } from "./Service";

export const getRandDReportValuesT2907 = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_RANDD_REPORTVALUES_T2907}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)       
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getCommonMethodNameAndSample = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_METHOD_NAME_AND_SAMPLE}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}