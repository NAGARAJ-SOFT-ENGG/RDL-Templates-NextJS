import { GET_R_AND_D_REPORT_VALUES_DBRCA, GET_RESULTS_BRCA  } from "./api-urls";
import { get } from "./Service";


export const getRandDReportvaluesBRCA = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_R_AND_D_REPORT_VALUES_DBRCA}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getResultsBRCA = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_RESULTS_BRCA}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}