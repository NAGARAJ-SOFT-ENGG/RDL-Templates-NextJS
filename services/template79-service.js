import { GET_INV_VALUES_REPORT } from "./api-urls";
import { get } from "./Service";
 
export const getPatientBiographyForReportNew = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_INV_VALUES_REPORT}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}