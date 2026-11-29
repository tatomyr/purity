import type {Task} from "../app.js"

export const IMAGES = {
  LOADING: "./assets/images/preloader.svg",
  UNDEFINED_TASK: "./assets/images/icon-pack/idea.svg",
  BROKEN: "./assets/images/icon-pack/forbidden.svg",
}

export const getImageSrc = ({
  isImageLoading,
  image,
}: Pick<Task, "isImageLoading" | "image">): string =>
  isImageLoading ? IMAGES.LOADING : image.link ?? IMAGES.UNDEFINED_TASK

export const imageOnerror = `this.onerror = null; this.src = '${IMAGES.BROKEN}'`
