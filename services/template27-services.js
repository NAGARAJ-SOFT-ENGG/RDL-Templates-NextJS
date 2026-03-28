import { GET_TEXT_REPORT_PAP_SMEAR } from "./api-urls";
import { get } from "./Service";

export const getTextReportPapSmearValues = async (
  visitId,
  orgId,
  templateId,
  invId
) => {
  try {
    const response = await get(
      `${GET_TEXT_REPORT_PAP_SMEAR}?pVisitId=${visitId}&orgId=${orgId}&templateId=${templateId}&invId=${invId}`
    );
    return response;
  } catch (e) {
    console.log(e);
    return [];
  }
};
