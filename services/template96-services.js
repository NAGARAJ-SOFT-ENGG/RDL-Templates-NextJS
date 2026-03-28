import { GET_INV_FLOW_CYTO_NABL } from "./api-urls";
import { get } from "./Service";


export const getInvestigationValuesReportFlowCyto = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_INV_FLOW_CYTO_NABL}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

