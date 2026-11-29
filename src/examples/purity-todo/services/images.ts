import type {Image, Task} from "../app.js"

const API_PATH = "https://api.openverse.org/v1/images/"

type ImageSearch = {q: string} | {title: string}

type ImageSearchResponse = {
  page_count: number
  results: {
    url: string
    thumbnail: string
    attribution: string
    foreign_landing_url: string
  }[]
}

const getEveryWordSearch = (description: string): {q: string} => ({
  q: `${description} -и`,
})

const getAnyWordSearch = (description: string): {title: string} => ({
  title: description
    .split(/\s+/)
    .filter(word => /\p{L}{3}/u.test(word))
    .join(" "),
})

const fetchPage = async (
  search: ImageSearch,
  page: number
): Promise<ImageSearchResponse> => {
  const response = await fetch(
    `${API_PATH}?${new URLSearchParams({
      ...search,
      page_size: "1",
      page: `${page}`,
    })}`
  )
  const body = await response.json()
  if (!response.ok) {
    throw new Error(body.detail)
  }
  return body
}

export const fetchAndNormalizeImages = async (
  task: Task,
  page = 1
): Promise<Image> => {
  const everyWordSearch = getEveryWordSearch(task.description)
  const anyWordSearch = getAnyWordSearch(task.description)
  const everyWordPage = await fetchPage(everyWordSearch, page)
  const {
    page_count,
    results: [result],
  } =
    everyWordPage.results.length === 0 && anyWordSearch.title
      ? await fetchPage(anyWordSearch, page)
      : everyWordPage
  return {
    link: result?.url,
    attribution: result?.attribution,
    source: result?.foreign_landing_url,
    queries: {
      request: {startIndex: page},
      ...(page < page_count && {nextPage: {startIndex: page + 1}}),
      ...(page > 1 && {previousPage: {startIndex: page - 1}}),
    },
  }
}
