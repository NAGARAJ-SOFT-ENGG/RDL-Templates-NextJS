import { INVESTIGATION_DETAILS_REPORT2 } from "./api-urls";
import { get } from "./Service";

export const getInvestigationDetailsReport2 = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${INVESTIGATION_DETAILS_REPORT2}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        console.log(response,'res');
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}