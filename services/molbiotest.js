import { GET_FUNGAL_DETAILS, MOLECULAR_BIOLOGY_R_AND_D_REPORT_VALUES, MOLECULAR_BIOLOGY_VALUES_CODE_NAMES, MOLECULAR_BIOLOGY_VALUES_INODERABLE_DATASET3, RESULT_TRENDS_COVID_DATASET1 } from "./api-urls";
import { get } from "./Service";

export const getMolecularBiologyValuesInoderableDataset3 = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${MOLECULAR_BIOLOGY_VALUES_INODERABLE_DATASET3}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}
export const getMolecularBiologyRandDReportValues = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${MOLECULAR_BIOLOGY_R_AND_D_REPORT_VALUES}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}
//new
export const getMolecularBiologyValuesCodeName = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${MOLECULAR_BIOLOGY_VALUES_CODE_NAMES}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getresulttrends_covidtDataset1 = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${RESULT_TRENDS_COVID_DATASET1}?pVisitId=${pVisitId}&orgId=${orgId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getFungalDetails = async(pVisitId, orgId, templateId, invId) =>{
    try {
        const response = await get(`${GET_FUNGAL_DETAILS}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

