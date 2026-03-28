import { BREAST_PANEL_CERB2_INTERPRETATION_GROUP, BREAST_PANEL_CERB2_INVESTIGATION_CYTOLOGY } from "./api-urls";
import { get } from "./Service";


export const getBreastPanelCerB2 = async (pVisitID, orgId, templateId, invId) => {
    try {
        const response = await get(`${BREAST_PANEL_CERB2_INVESTIGATION_CYTOLOGY}?pVisitID=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}

export const getBreastInperpretationGroup = async (pVisitID, orgId, templateId, invId) => {
    try {
        const response = await get(`${BREAST_PANEL_CERB2_INTERPRETATION_GROUP}?pVisitID=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}
