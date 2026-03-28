import { GET_INVESTIGATION_VALUES_MICRO } from "./api-urls";
import { get } from "./Service";

export const getInvestigationValuesMicro = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_INVESTIGATION_VALUES_MICRO}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}

