import { COMMON_ACCESSION_NUMBER_FOR_PAGE, COMMON_GROUP_NAME_FOR_FISH, COMMON_IMAGE_SOURCE, COMMON_INTERPRETATION_OF_ORDER_GROUP, COMMON_iNV_VALUES_REPORT_COMMON_NABL, COMMON_iNV_VALUES_REPORT_CONVENSIONAL_NABL, COMMON_INVSTATUS_FOR_DRAFT, COMMON_NABL_DETAILS, COMMON_PENDING_INVESTIGATION_LIST, COMMON_TEMPLATE_FOR_ORGS, GET_METHOD_NAME_AND_SAMPLE, REPORT_TEMPLATE } from "./api-urls";
import { get } from "./Service";


export const getCommonInvStatusForDraft = async (pVisitId, orgId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${COMMON_INVSTATUS_FOR_DRAFT}?pVisitId=${pVisitId}&orgId=${orgId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getCommonTemplateForORGS = async (pVisitId, orgId, templateId) => {
    try {
        const response = await get(`${COMMON_TEMPLATE_FOR_ORGS}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getCommonNablDetails = async (pVisitId, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${COMMON_NABL_DETAILS}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getCommonAccessionNumberForPageBreak = async (pVisitId, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${COMMON_ACCESSION_NUMBER_FOR_PAGE}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getCommonPendingInvestigationList = async (pVisitId, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${COMMON_PENDING_INVESTIGATION_LIST}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getCommonImageSource = async (pVisitId, orgId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${COMMON_IMAGE_SOURCE}?pVisitId=${pVisitId}&orgId=${orgId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getCommonInterpretationOfOrderedGroup = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != null) {
            const response = await get(`${COMMON_INTERPRETATION_OF_ORDER_GROUP}?pVisitID=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getCommonGroupNameForFish = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${COMMON_GROUP_NAME_FOR_FISH}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getReportTemplate = async (pVisitID, orgId) => {
    try {
        const response = await get(`${REPORT_TEMPLATE}?pVisitId=${pVisitID}&orgId=${orgId}`)
       return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getInvestigationValuesReportCommonNabl = async (pVisitID, orgId, templateId, invId) => {
    try {
        const response = await get(`${COMMON_iNV_VALUES_REPORT_COMMON_NABL}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getInvestigationValuesReportConvensionalNabl = async (pVisitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${COMMON_iNV_VALUES_REPORT_CONVENSIONAL_NABL}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getMethodNameandSample = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_METHOD_NAME_AND_SAMPLE}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}


