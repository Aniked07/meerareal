// SOLIDS for the checkers - "Meera": Azamgarh row + the park bench.
import {indiaSolids} from '../../engine/kits/india/indiaData';
type Box = [number, number, number, number, number, number, string];
const PX = 75;
const BENCHBOX: Box = [PX - 0.85, PX + 0.85, 0, 1.0, 1.75, 2.3, 'bench'];
export const SOLIDS: Box[] = [...indiaSolids(), BENCHBOX];
export const LOGIC_SOLIDS: Box[] = indiaSolids().filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
