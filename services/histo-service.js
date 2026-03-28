import { IMAGES_FOR_HISTO_PATHOLOGY, INVESTIGATION_VALUES_FOR_HISTO } from "./api-urls";
import { get } from "./Service";



export const getInvValuesForHisto= async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${INVESTIGATION_VALUES_FOR_HISTO}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}


export const getImagesForHistoPathology= async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${IMAGES_FOR_HISTO_PATHOLOGY}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}