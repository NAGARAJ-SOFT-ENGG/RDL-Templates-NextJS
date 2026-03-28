import {   GET_INVESTIGATION_VALUES_ELECTRO,GET_INV_VALUES_BOMBAY_BLOOD_GROUP } from "./api-urls";
import { get } from "./Service";


export const getInvestigationValuesElectro = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_INVESTIGATION_VALUES_ELECTRO}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getInvestigationValuesReportBombayBloodGroup = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_INV_VALUES_BOMBAY_BLOOD_GROUP}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}