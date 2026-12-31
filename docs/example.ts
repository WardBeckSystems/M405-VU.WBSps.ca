// The needle after 0.3 seconds of a steady signal, 99 % of its end value
import { computeVuCoefficients, vuStep } from '../web/ballistics/vu';

const sampleRate = 48000;
const engine: any = { vuStyle: 'pimson', vuMovements: { pimson: { naturalFrequency: 2.16, zeta: 0.815 } } };
computeVuCoefficients(engine, sampleRate);
const channel: any = { x1: 0, x2: 0, y1: 0, y2: 0, p: 0 };
for (let sampleIndex = 0; sampleIndex < 0.3 * sampleRate; sampleIndex++) vuStep(engine, channel, 1);
console.log(channel.p.toFixed(2)); // 0.99
