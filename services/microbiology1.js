import { MICROBIOLOGY_DATASET1 } from "./api-urls";
import { get } from "./Service";



export const getDataset1 = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${MICROBIOLOGY_DATASET1}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}