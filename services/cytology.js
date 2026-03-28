import { CYTOLOGY_IMAGES_HISTOPATHOLOGY, CYTOLOGY_INVESTIGATION_REPORT } from "./api-urls";
import { get } from "./Service";


export const getCytologyImagesForHistoPathology = async (pVisitID, orgId, templateId, invId) => {
    try {
        const response = await get(`${CYTOLOGY_IMAGES_HISTOPATHOLOGY}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}

export const getCytologyInvestigationValuesReport = async (pVisitID, orgId, templateId, invId) => {
    try {
        const response = await get(`${CYTOLOGY_INVESTIGATION_REPORT}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}