import axios from "axios"
import { get } from "./Service"
import { BARCODE, INVESTIGATION_DETAILS, INVESTIGATION_DETAILS_MERGED, NABL_DETAILS, PATIENT_BIOGRAPHY, PATIENT_BIOGRAPHY_NEW, TEMPLATES } from "./api-urls"



export const getPatientBiography = async (visitId, orgId) => {
    try {
        const response = await axios.get(`${PATIENT_BIOGRAPHY}?pVisitId=${visitId}&orgId=${orgId}`)
        return response
    } catch (e) {
        return []
    }

}

export const getPatientBiographyNew = async (visitId, orgId) => {
    try {
        const response = await axios.get(`${PATIENT_BIOGRAPHY_NEW}?pVisitId=${visitId}&orgId=${orgId}`)
        if (response != undefined || response != null) {
            return response.data
        } else {
            return []
        }

    } catch (e) {
        return []
    }

}

export const getTemplates = async (visitId, orgId) => {
    try {
        const response = await axios.get(`${TEMPLATES}?pVisitId=${visitId}&orgId=${orgId}`)
        const { data } = response
        return data
    } catch (e) {
        return []
    }

}


export const getBarcode = async (visitId, orgId) => {
    try {
        const response = await get(`${BARCODE}?pVisitId=${visitId}&orgId=${orgId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getNablDetails = async (visitId, orgId, templateId, investigationId) => {
    try {
        const response = await get(`${NABL_DETAILS}?pVisitID=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${investigationId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getInvestigation = async (visitId, orgId) => {
    try {
        const response = await get(`${INVESTIGATION_DETAILS}?pVisitId=${visitId}&orgId=${orgId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getInvestigationForMerged = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${INVESTIGATION_DETAILS_MERGED}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}