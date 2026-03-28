import {  GET_METHOD_NAME_AND_SAMPLE, GET_RANDD_REPORTVALUES_INTER, GET_RANDD_REPORTVALUES_P2696, SUB_ANALYTICAL_CHEM_GRP_NAME_FISH } from "./api-urls";
import { get } from "./Service";

export const getRanddReportValuesInter = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_RANDD_REPORTVALUES_INTER}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getRanddReportValuesP2696 = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_RANDD_REPORTVALUES_P2696}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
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

export const getSubAnalyticalChemistryGroupNameForFish = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUB_ANALYTICAL_CHEM_GRP_NAME_FISH}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}