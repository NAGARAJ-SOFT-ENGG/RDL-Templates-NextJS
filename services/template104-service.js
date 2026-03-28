import { GET_IMAGES_FOR_IMMULITE,SUB_ANALYTICAL_CHEM_GRP_NAME_FISH,GET_INVESTIGATION_VALUES_REPORT_ELECTRO,CBC_SAMPLES_FOR_ALL } from "./api-urls";
import { get } from "./Service";


export const getGroupNameForFish = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${SUB_ANALYTICAL_CHEM_GRP_NAME_FISH}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getInvestigationValuesReportElectro = async (visitId, orgId, templateId, invId) => {
    console.log(invId,"inv")
    try {
        const response = await get(`${GET_INVESTIGATION_VALUES_REPORT_ELECTRO}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getMethodNameandSample = async (visitId, orgId, templateId, invId) => {
    console.log(invId,"inv")
    try {
        const response = await get(`${CBC_SAMPLES_FOR_ALL}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getImagesForImmulite = async (visitId, orgId, templateId, invId) => {
    try {
        const response = await get(`${GET_IMAGES_FOR_IMMULITE}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
        return response
    } catch (e) {
        console.log(e);
        return []
    }
}

