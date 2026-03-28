import { GET_FISH_RESULTS_REPORT, GET_PROBE_RESULTS, GET_PROBE_RESULTS_COUNT, GET_PROBE_RESULTS_VALUES, GET_PROBE_RESULTS_VALUES_S4 } from "./api-urls";

import { get } from "./Service";


export const getFishResultsReport = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_FISH_RESULTS_REPORT}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}


export const getProbeResults = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_PROBE_RESULTS}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getprobeResultSValues = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_PROBE_RESULTS_VALUES}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getprobeResultSValuesS4 = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_PROBE_RESULTS_VALUES_S4}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getprobeResultSCount = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_PROBE_RESULTS_COUNT}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}