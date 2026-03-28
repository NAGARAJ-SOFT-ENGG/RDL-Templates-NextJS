import { SUB_ANALYTICAL_CHEM_DATASET3, SUB_ANALYTICAL_CHEM_GRP_NAME_FISH, SUB_ANALYTICAL_CHEM_INVEST_REPORT_SPECIAL_FORMAT } from "./api-urls";
import { get } from "./Service";


export const getSubAnalyticalChemistryGroupNameForFish = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUB_ANALYTICAL_CHEM_GRP_NAME_FISH}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getSubAnalyticalChemistryInvestigationValuesReportSpecialFormatsForPanel = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUB_ANALYTICAL_CHEM_INVEST_REPORT_SPECIAL_FORMAT}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getSubAnalyticalChemistryDataset3 = async (invId, orgId) => {
    try {
        const response = await get(`${SUB_ANALYTICAL_CHEM_DATASET3}?invId=${invId}&orgId=${orgId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}