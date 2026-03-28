import { GET_INVESTIGATION_VALUES_REPORT_HLA } from "./api-urls";
import { get } from "./Service";




export const getinvestigationvaluesreportHLA = async (visitId, orgId, templateId, invId) => {
    try {
        console.log("URL",`${GET_INVESTIGATION_VALUES_REPORT_HLA}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        const response = await get(`${GET_INVESTIGATION_VALUES_REPORT_HLA}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}


