import {state} from "../app.js"
import {openverse} from "./image-search/openverse.js"
import {wikimedia} from "./image-search/wikimedia.js"
import type {Image, Task} from "../app.js"

export type ImageProvider = {
  id: string
  name: string
  privacyPolicyUrl: string
  searchImage: (
    description: string,
    page: number
  ) => Promise<Omit<Image, "queries"> & {pageCount: number}>
}

export const IMAGE_PROVIDERS = [wikimedia, openverse] as const

// The first provider is the default, also for a stored one that the app no longer has.
export const getImageProvider = (): ImageProvider =>
  IMAGE_PROVIDERS.find(({id}) => id === state.imageProviderId) ??
  IMAGE_PROVIDERS[0]

export const fetchAndNormalizeImages = async (
  task: Task,
  page = 1
): Promise<Image> => {
  // A provider can return random pictures for an empty search.
  if (task.description.trim() === "") {
    return {queries: {}}
  }
  const {pageCount, ...image} = await getImageProvider().searchImage(
    task.description,
    page
  )
  return {
    ...image,
    queries: {
      request: {startIndex: page},
      ...(page < pageCount && {nextPage: {startIndex: page + 1}}),
      ...(page > 1 && {previousPage: {startIndex: page - 1}}),
    },
  }
}
