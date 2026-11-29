import type {ImageProvider} from "../images.js"

const API_PATH = "https://commons.wikimedia.org/w/api.php"

type Metadata = {value: string} | undefined

type ImageSearchResponse = {
  error?: {info: string}
  query: {
    searchinfo: {totalhits: number}
    pages?: {
      imageinfo: {
        thumburl: string
        descriptionurl: string
        extmetadata: {
          Artist: Metadata
          AttributionRequired: Metadata
        }
      }[]
    }[]
  }
}

// Some metadata values are HTML, such as a link to the author.
const getText = (html = ""): string =>
  new DOMParser().parseFromString(html, "text/html").body.textContent?.trim() ??
  ""

const searchImage: ImageProvider["searchImage"] = async (description, page) => {
  // Commons finds a file only when every word matches, so the words are joined with OR.
  const words = description.trim().split(/\s+/)
  const search = `${words.join(" OR ")} filetype:bitmap`
  const response = await fetch(
    `${API_PATH}?${new URLSearchParams({
      action: "query",
      format: "json",
      formatversion: "2",
      origin: "*",
      // The search list gives the number of hits, and the generator gives the image.
      list: "search",
      srsearch: search,
      srnamespace: "6",
      srlimit: "1",
      srprop: "",
      srinfo: "totalhits",
      generator: "search",
      gsrsearch: search,
      gsrnamespace: "6",
      gsrlimit: "1",
      gsroffset: `${page - 1}`,
      prop: "imageinfo",
      iiprop: "url|extmetadata",
      iiurlwidth: "640",
      iiextmetadatafilter: "Artist|AttributionRequired",
    })}`
  )
  const body: ImageSearchResponse = await response.json()
  if (body.error) {
    throw new Error(body.error.info)
  }
  const pageCount = body.query.searchinfo.totalhits
  const image = body.query.pages?.[0]?.imageinfo[0]
  if (!image) {
    return {pageCount}
  }
  const {Artist, AttributionRequired} = image.extmetadata
  if (AttributionRequired?.value === "false") {
    return {link: image.thumburl, pageCount}
  }
  return {
    link: image.thumburl,
    attribution: Artist && getText(Artist.value),
    source: image.descriptionurl,
    pageCount,
  }
}

export const wikimedia: ImageProvider = {
  id: "wikimedia",
  name: "Wikimedia Commons",
  privacyPolicyUrl:
    "https://foundation.wikimedia.org/wiki/Policy:Privacy_policy",
  searchImage,
}
