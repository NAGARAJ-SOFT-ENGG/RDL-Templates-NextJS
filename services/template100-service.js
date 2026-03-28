import { INVESTIGATION_VALUES_REPORT_ALERGY } from "./api-urls";
import { get } from "./Service";


export const getInvestigationValuesReportAllergy = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${INVESTIGATION_VALUES_REPORT_ALERGY}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}