import { customAlphabet } from "nanoid";
export const money = (aed: number) => `AED ${aed.toLocaleString()}`;
export const orderNo = () => `PASA-${customAlphabet('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 8)()}`;
