import type {ImageProvider} from "../images.js"

const API_PATH = "https://api.openverse.org/v1/images/"

type ImageSearchResponse = {
  page_count: number
  results: {
    url: string
    creator: string | null
    license: string
    foreign_landing_url: string
  }[]
}

// The licenses of public domain works, which need no attribution.
const PUBLIC_DOMAIN_LICENSES = ["cc0", "pdm"]

const searchImage: ImageProvider["searchImage"] = async (description, page) => {
  const response = await fetch(
    `${API_PATH}?${new URLSearchParams({
      title: description,
      page_size: "1",
      page: `${page}`,
    })}`
  )
  const body = await response.json()
  if (!response.ok) {
    throw new Error(body.detail)
  }
  const {
    page_count,
    results: [result],
  }: ImageSearchResponse = body
  if (!result) {
    return {pageCount: page_count}
  }
  if (PUBLIC_DOMAIN_LICENSES.includes(result.license)) {
    return {link: result.url, pageCount: page_count}
  }
  return {
    link: result.url,
    attribution: result.creator ?? undefined,
    source: result.foreign_landing_url,
    pageCount: page_count,
  }
}

export const openverse: ImageProvider = {
  id: "openverse",
  name: "Openverse",
  privacyPolicyUrl: "https://openverse.org/privacy",
  searchImage,
}
