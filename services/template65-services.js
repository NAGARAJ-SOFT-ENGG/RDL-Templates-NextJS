
import { HER_FISH_RESULTS_REPORT, HER_PROBE_RESULTS_HER, SUB_ANALYTICAL_CHEM_GRP_NAME_FISH } from "./api-urls";
import { get } from "./Service";

export const getFishResultsReport= async (pVisitId, orgId, templateId, invId) => {
    try {
        
        const response = await get(`${HER_FISH_RESULTS_REPORT}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getProbeResultsHer= async (pVisitId, orgId, templateId, invId) => {
    try {
        
        const response = await get(`${HER_PROBE_RESULTS_HER}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getSubAnalyticalChemistryGroupNameForFish = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUB_ANALYTICAL_CHEM_GRP_NAME_FISH}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}