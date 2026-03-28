import { BREAST_PANEL_DATASET1 } from "./api-urls";
import { get } from "./Service";

export const getBreastPanelDatset1 = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${BREAST_PANEL_DATASET1}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}
