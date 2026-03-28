import { GET_IMGS_FOR_CHROMOSOMS, GET_IMGS_FOR_CHROMOSOMS_GENERAL_PATTER, GET_IMGS_FOR_INTERPRETATION, GET_IMGS_FOR_KARYOTYPE_CHROMOSOMS, GET_INV_VALUES_FOR_GENETICS, GET_INV_VALUES_FOR_KARYOTYPE, GET_TEST_DEVICE_NAME_FOR_REPORT } from "./api-urls";
import { get } from "./Service";


export const getInvestigationValuesReportForGeneticsDataset1 = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_INV_VALUES_FOR_GENETICS}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getTestDeviceNameForReport = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_TEST_DEVICE_NAME_FOR_REPORT}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getImgsForChromosoms = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_IMGS_FOR_CHROMOSOMS}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getInvValuesForKaryotype = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_INV_VALUES_FOR_KARYOTYPE}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getImgsForKaryotypeChromosoms = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_IMGS_FOR_KARYOTYPE_CHROMOSOMS}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getImagesforChromosomsGeneralPattern = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_IMGS_FOR_CHROMOSOMS_GENERAL_PATTER}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}



export const getImgsForInterpretation = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_IMGS_FOR_INTERPRETATION}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
     
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}