import { SUB_FLOW_CYTO_INVESTIGATION_REPORT } from "./api-urls";


export const getFlowCytoInvestigationReport= async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUB_FLOW_CYTO_INVESTIGATION_REPORT}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}