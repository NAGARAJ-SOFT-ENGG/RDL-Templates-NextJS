import { FLOW_CYTO_INVESTIGATION_REPORT } from "./api-urls";
import { get } from "./Service";


export const getFlowCytoInvestigationReport= async (pVisitId, orgId, templateId, invId) => {
    try {
        
        const response = await get(`${FLOW_CYTO_INVESTIGATION_REPORT}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}