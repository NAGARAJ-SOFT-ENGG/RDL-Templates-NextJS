import { GET_INVESTIGATION_VALUES_REPORT_ELECTRO, GET_METHOD_NAME_AND_SAMPLE, GET_METHOD_NAME_AND_SAMPLES_FOR_ALL } from "./api-urls";
import { get } from "./Service";


export const getInvestigationValuesReportElectro = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_INVESTIGATION_VALUES_REPORT_ELECTRO}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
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

export const getMethodNameandSampleForAll = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_METHOD_NAME_AND_SAMPLES_FOR_ALL}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}
