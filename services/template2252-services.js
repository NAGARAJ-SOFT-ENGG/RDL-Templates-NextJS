import { GET_FISH_RESULTS_REPORT, GET_INVESTIGATION_VALUES_REPORT_HLA, GET_PROBE_RESULTS_HER } from "./api-urls";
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

export const getinvestigationvaluesreportHLA = async (visitId, orgId, templateId, invId) => {
    try {
        console.log("2252URL",`${GET_INVESTIGATION_VALUES_REPORT_HLA}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        const response = await get(`${GET_INVESTIGATION_VALUES_REPORT_HLA}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
    
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}


