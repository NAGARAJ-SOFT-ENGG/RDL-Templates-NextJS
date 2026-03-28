import { FLOW_CYTO_INVESTIGATION_REPORT, FLOW_CYTO_PANEL_DATASET1, FLOW_CYTO_PANEL_DATASET3, FLOW_CYTO_PANEL_IMAGES_BIOPSY_PCR, FLOW_CYTO_PANEL_INV_VALUES_REPORT_MARKER } from "./api-urls";
import { get } from "./Service";


export const getFlowCytoPanelDataset1= async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${FLOW_CYTO_PANEL_DATASET1}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}

export const getFlowCytoPanelDataset3= async ( orgId, invId) => {
    try {
        const response = await get(`${FLOW_CYTO_PANEL_DATASET3}?orgId=${orgId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}

export const getFlowCytoPanelimagesBiopsyPcr= async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${FLOW_CYTO_PANEL_IMAGES_BIOPSY_PCR}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}

export const getFlowCytoPanelInvValuesReportMarker= async (pVisitId, orgId, groupId) => {
    try {
        const response = await get(`${FLOW_CYTO_PANEL_INV_VALUES_REPORT_MARKER}?pVisitId=${pVisitId}&orgId=${orgId}&groupId=${groupId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}