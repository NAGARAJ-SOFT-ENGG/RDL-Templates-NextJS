import {SUB_ANALYTICAL_CHEM_GRP_NAME_FISH} from "./api-urls"
import { get } from "./Service"


export const getGroupNameForFish = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUB_ANALYTICAL_CHEM_GRP_NAME_FISH}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}