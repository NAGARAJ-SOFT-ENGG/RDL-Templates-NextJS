import { FISH_RESULTS_REPORT, SUB_REPORT_APP_PROBES} from "./api-urls";
import { get } from "./Service";


export const getFishReportResults = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${FISH_RESULTS_REPORT}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)

            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}
export const getprobeResultS4 = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUB_REPORT_APP_PROBES}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
    
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

