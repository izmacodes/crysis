import type { NaturalServiceHandler } from '../../../../../frontend/src/generated/server/worldmonitor/natural/v1/service_server';

import { listNaturalEvents } from './list-natural-events';

export const naturalHandler: NaturalServiceHandler = {
  listNaturalEvents,
};
