import {  GET_IMAGES_FOR_IMMULITE, GET_INVESTIGATION_VALUES_ELECTRO } from "./api-urls";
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

export const getImagesforIMMULITE = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_IMAGES_FOR_IMMULITE}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

