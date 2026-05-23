import type { RadiationServiceHandler } from '../../../../../frontend/src/generated/server/worldmonitor/radiation/v1/service_server';

import { listRadiationObservations } from './list-radiation-observations';

export const radiationHandler: RadiationServiceHandler = {
  listRadiationObservations,
};
