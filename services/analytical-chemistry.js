import { ANALYTICAL_CHEMISTRY_DATASET3, ANALYTICAL_CHEMISTRY_IMAGES_FOR_BIOPSY_AND_PCR, ANALYTICAL_CHEMISTRY_PATIENT_DETAILS } from "./api-urls";
import { get } from "./Service";

export const getAnalyticalChemistryPatientDetails = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${ANALYTICAL_CHEMISTRY_PATIENT_DETAILS}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}

export const getAnalyticalChemistryImagesForBiopsyAndPcr = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${ANALYTICAL_CHEMISTRY_IMAGES_FOR_BIOPSY_AND_PCR}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}

export const getAnalyticalChemistryDataset3 = async (orgId, invId) => {
    try {
        const response = await get(`${ANALYTICAL_CHEMISTRY_DATASET3}?orgId=${orgId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
    }
}