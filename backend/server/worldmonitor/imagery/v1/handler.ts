import type { ImageryServiceHandler } from '../../../../../frontend/src/generated/server/worldmonitor/imagery/v1/service_server';
import { searchImagery } from './search-imagery';

export const imageryHandler: ImageryServiceHandler = {
  searchImagery,
};
