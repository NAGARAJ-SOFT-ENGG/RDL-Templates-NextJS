import {GET_INVESTIGATION_VALUES_ELECTRO, GET_METHOD_NAME_AND_SAMPLE, INODERABLE_SPERM_DNA,GET_INVESTIGATION_VALUES_REPORT_ELECTRO} from './api-urls'
import {get} from './Service'

export const getInvestigationValuesReportElectro = async (pVisitId, orgId, templateId, invId) => {
    try {
        if (invId !== undefined) {
            const url = `${GET_INVESTIGATION_VALUES_ELECTRO}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`

            const response = await get(url)

            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e)
        return []
    }
}
export const PGetMethodNameandSample = async (pVisitId, orgId, templateId, invId) => {
    try {
        if (invId !== undefined) {
            const url = `${GET_METHOD_NAME_AND_SAMPLE}?pVisitId=${pVisitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`
            console.log("Constructed URL:", url)

            const response = await get(url)
            console.log("Response:", response)

            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e)
        return []
    }
}

export const getmolecularbiologyvaluesforinoderable_spermDNA = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${INODERABLE_SPERM_DNA}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}
