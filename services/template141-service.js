import { GET_INV_VALUES_FOR_NON_PATHOLOGY } from "./api-urls";
import { get } from "./Service";


export const getValuesForNonPathology = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_INV_VALUES_FOR_NON_PATHOLOGY}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}