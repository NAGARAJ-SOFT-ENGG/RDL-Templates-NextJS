import { MICROBIOLOGY_DATASET1, SUB_MICROBIOLOGY_CULTIRE_PENDING_INV, SUB_MICROBIOLOGY_DATASET1, SUB_MICROBIOLOGY_DATASET3, SUB_MICROBIOLOGY_INV_VALUES_REPORT_MICROSCOPY, SUB_MICROBIOLOGY_SENSITIVITY_REPORT_V2, SUB_MICROBIOLOGY_STAIN_REPORT_V2 } from "./api-urls";
import { get } from "./Service";



export const getSubDataset1 = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUB_MICROBIOLOGY_DATASET1}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getCulturePendingInv = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUB_MICROBIOLOGY_CULTIRE_PENDING_INV}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getDataset3 = async (visitId, orgId) => {
    try {
        const response = await get(`${SUB_MICROBIOLOGY_DATASET3}?pVisitId=${visitId}&orgId=${orgId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getSensitivityReportV2 = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUB_MICROBIOLOGY_SENSITIVITY_REPORT_V2}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getStatinReportV2 = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUB_MICROBIOLOGY_STAIN_REPORT_V2}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getInvestigationValuesReportForMicroScopy = async (visitId, orgId, groupId) => {
    try {
        const response = await get(`${SUB_MICROBIOLOGY_INV_VALUES_REPORT_MICROSCOPY}?pVisitId=${visitId}&orgId=${orgId}&groupId=${groupId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}