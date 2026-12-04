import { setState } from "../app.js";
export const closeInfo = () => setState(() => ({ isInfoModalOpen: false }));
export const openInfo = () => setState(() => ({ isInfoModalOpen: true }));
