import {GET_NON_PATHOLOGY_BRCA} from "./api-urls";
import { get } from "./Service";

export const getinvestigationvaluesBRCA = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${GET_NON_PATHOLOGY_BRCA}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}