import { IncidentStatusEnum } from "../../../../app/core/openapi";
import { theme } from "../../../../configs/theme";

export const resolveStatusColor = (status: IncidentStatusEnum): string => {
  switch (status) {
    case IncidentStatusEnum.New: return '#FF0000'
    case IncidentStatusEnum.InProgress: return '#FFBF00'
    case IncidentStatusEnum.Closed: return '#008000'
    default: return theme.colors.primary
  };
};