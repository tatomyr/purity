import {IMAGES} from "../config/images.js"
import type {Image, Task} from "../app.js"

const API_PATH = "https://api.openverse.org/v1/images/"

type ImageSearchResponse = {
  page_count: number
  results: {
    url: string;
    thumbnail: string;
  }[]
}

const makeQueryString = (query: string, page: number): string =>
  `${API_PATH}?${new URLSearchParams({
    q: `${query} -и`,
    size: "small,medium",
    page_size: "1",
    page: `${page}`,
  })}`

const fetchPage = async (
  searchText: string,
  page: number
): Promise<ImageSearchResponse> => {
  const response = await fetch(makeQueryString(searchText, page))
  const body = await response.json()
  if (!response.ok) {
    throw new Error(body.detail)
  }
  return body
}

// Openverse finds a picture only when every word matches, so the words are also tried alone, from the last one.
const getSearchTexts = (description: string): string[] => [
  ...new Set([
    description,
    ...description
      .split(/\s+/)
      .filter(word => /\p{L}{3}/u.test(word))
      .reverse(),
  ]),
]

export const fetchAndNormalizeImages = async (
  task: Task,
  page = 1
): Promise<Image> => {
  const searchTexts =
    page === 1
      ? getSearchTexts(task.description)
      : [task.image.searchText ?? task.description]
  for (const searchText of searchTexts) {
    const {
      page_count,
      results: [result],
    } = await fetchPage(searchText, page)
    if (result) {
      return {
        link: result.url,
        searchText,
        queries: {
          request: {startIndex: page},
          ...(page < page_count && {nextPage: {startIndex: page + 1}}),
          ...(page > 1 && {previousPage: {startIndex: page - 1}}),
        },
      }
    }
  }
  return {link: IMAGES.UNDEFINED_TASK, queries: {}}
}
