import type { ThermalServiceHandler } from '../../../../../frontend/src/generated/server/worldmonitor/thermal/v1/service_server';

import { listThermalEscalations } from './list-thermal-escalations';

export const thermalHandler: ThermalServiceHandler = {
  listThermalEscalations,
};
