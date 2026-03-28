
import { FLOW_CYTO_INVESTIGATION_REPORT } from "./api-urls";
import { get } from "./Service";
export const getInvestigationValuesReportMicroSpecialFormats = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            // const url = `${W_CYTO_INVESTIGATION_REPORT}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`;
            const response = await get(`${FLOW_CYTO_INVESTIGATION_REPORT}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            console.log("bunk",response)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}