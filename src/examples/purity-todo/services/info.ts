import {setState} from "../app.js"

export const closeInfo = (): void => setState(() => ({isInfoModalOpen: false}))

export const openInfo = (): void => setState(() => ({isInfoModalOpen: true}))
