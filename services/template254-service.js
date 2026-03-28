import { GET_MOLECULAR_BIOLOGY_VALUES_INODERABLE_NIPT,GET_INVESTIGATION_VALUES_RNA_FUSION,GET_INVESTIGATION_VALUES_MYELOID} from "./api-urls";
import { get } from "./Service";

export const getmolecularbiologyvaluesforinoderable_NIPT = async (pVisitID, orgId, templateId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${GET_MOLECULAR_BIOLOGY_VALUES_INODERABLE_NIPT}?pVisitId=${pVisitID}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getinvestigationvaluesRNAFusion = async (pVisitID, orgId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${GET_INVESTIGATION_VALUES_RNA_FUSION}?pVisitId=${pVisitID}&orgId=${orgId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}

export const getinvestigationvaluesMyeloid = async (pVisitID, orgId, invId) => {
    try {
        if (invId != undefined) {
            const response = await get(`${GET_INVESTIGATION_VALUES_MYELOID}?pVisitId=${pVisitID}&orgId=${orgId}&invId=${invId}`)
            return response
        } else {
            return []
        }
    } catch (e) {
        console.log(e);
        return []
    }
}
 
 
 
 