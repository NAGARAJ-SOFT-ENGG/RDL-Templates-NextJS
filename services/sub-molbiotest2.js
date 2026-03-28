import { SUBMOLBIOTEST2_DATASET3, SUBMOLBIOTEST2_MOLECULAR_BIOLOGY_R_AND_D_REPORT_VALUES, SUBMOLBIOTEST2_MOLECULAR_BIOLOGY_VALUES_CODE_NAMES } from "./api-urls";
import { get } from "./Service";

export const getDataset3 = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUBMOLBIOTEST2_DATASET3}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}
export const getMolecularBiologyRandDReportValues = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUBMOLBIOTEST2_MOLECULAR_BIOLOGY_R_AND_D_REPORT_VALUES}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getMolecularBiologyValuesCodeName = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUBMOLBIOTEST2_MOLECULAR_BIOLOGY_VALUES_CODE_NAMES}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}



