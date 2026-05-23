import type { CableAdvisory, RepairShip } from '@/types';
import { getRpcBaseUrl } from '@/services/rpc-client';
import { MaritimeServiceClient } from '@/generated/client/worldmonitor/maritime/v1/service_client';

const maritimeClient = new MaritimeServiceClient(getRpcBaseUrl(), { fetch: (...args) => globalThis.fetch(...args) });

interface CableActivity {
  advisories: CableAdvisory[];
  repairShips: RepairShip[];
}

interface NgaWarning {
  msgYear: number;
  msgNumber: number;
  navArea: string;
  subregion: string;
  text: string;
  status: string;
  issueDate: string;
  authority: string;
}

const CABLE_KEYWORDS = [
  'CABLE', 'CABLESHIP', 'CABLE SHIP', 'CABLE LAYING', 'CABLE OPERATIONS',
  'SUBMARINE CABLE', 'UNDERSEA CABLE', 'FIBER OPTIC', 'TELECOMMUNICATIONS CABLE',
];

const CABLESHIP_PATTERNS = [
  /CABLESHIP\s+([A-Z][A-Z0-9\s\-']+)/i,
  /CABLE\s+SHIP\s+([A-Z][A-Z0-9\s\-']+)/i,
  /CS\s+([A-Z][A-Z0-9\s\-']+)/i,
];

function isCableRelated(text: string): boolean {
  const upper = text.toUpperCase();
  return CABLE_KEYWORDS.some(kw => upper.includes(kw));
}

function parseCoordinates(text: string): { lat: number; lon: number }[] {
  const coords: { lat: number; lon: number }[] = [];
  const dmsPattern = /(\d{1,3})-(\d{1,2}(?:\.\d+)?)\s*([NS])\s+(\d{1,3})-(\d{1,2}(?:\.\d+)?)\s*([EW])/gi;
  let match;
  while ((match = dmsPattern.exec(text)) !== null) {
    const latDeg = parseInt(match[1]!, 10);
    const latMin = parseFloat(match[2]!);
    const latDir = match[3]!.toUpperCase();
    const lonDeg = parseInt(match[4]!, 10);
    const lonMin = parseFloat(match[5]!);
    const lonDir = match[6]!.toUpperCase();
    let lat = latDeg + latMin / 60;
    let lon = lonDeg + lonMin / 60;
    if (latDir === 'S') lat = -lat;
    if (lonDir === 'W') lon = -lon;
    coords.push({ lat, lon });
  }
  return coords;
}

function extractCableshipName(text: string): string | null {
  for (const pattern of CABLESHIP_PATTERNS) {
    const match = text.match(pattern);
    if (match?.[1]) return match[1].trim();
  }
  return null;
}


function parseIssueDate(dateStr: string): Date {
  const match = dateStr.match(/(\d{2})(\d{4})Z\s+([A-Z]{3})\s+(\d{4})/i);
  if (match) {
    const day = parseInt(match[1]!, 10);
    const monthStr = match[3]!.toUpperCase();
    const year = parseInt(match[4]!, 10);
    const months: Record<string, number> = { JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5, JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11 };
    return new Date(Date.UTC(year, months[monthStr] ?? 0, day));
  }
  return new Date();
}

function processWarnings(warnings: NgaWarning[]): CableActivity {
  const advisories: CableAdvisory[] = [];
  const repairShips: RepairShip[] = [];
  const cableWarnings = warnings.filter(w => isCableRelated(w.text));

  for (const warning of cableWarnings) {
    const coords = parseCoordinates(warning.text);
    if (coords.length === 0) continue;

    const lat = coords[0]!.lat;
    const lon = coords[0]!.lon;
    const shipName = extractCableshipName(warning.text);
    const issueDate = parseIssueDate(warning.issueDate);
    const warningId = `nga-${warning.navArea}-${warning.msgYear}-${warning.msgNumber}`;

    if (shipName) {
      repairShips.push({
        id: `ship-${warningId}`,
        name: shipName,
        cableId: 'unknown',
        status: 'on-station',
        lat, lon,
        eta: 'TBD',
      });
    }

    advisories.push({
      id: `advisory-${warningId}`,
      cableId: 'unknown',
      title: shipName ? `Cable Operations: ${shipName}` : 'Cable Activity Warning',
      severity: 'degraded',
      description: warning.text,
      reported: issueDate,
      lat, lon,
      impact: 'Potential impact to local subsea infrastructure.',
    });
  }
  return { advisories, repairShips };
}

export async function fetchCableActivity(): Promise<CableActivity> {
  try {
    const response = await maritimeClient.listNavigationalWarnings({ area: '', pageSize: 0, cursor: '' });
    return processWarnings(response.warnings.map(w => ({
      msgYear: 0, msgNumber: 0, navArea: w.area, subregion: '',
      text: w.text, status: 'A', issueDate: '', authority: w.authority
    })));
  } catch {
    return { advisories: [], repairShips: [] };
  }
}
