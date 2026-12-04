import { state } from "../app.js";
import { openverse } from "./image-search/openverse.js";
import { wikimedia } from "./image-search/wikimedia.js";
export const IMAGE_PROVIDERS = [wikimedia, openverse];
// The first provider is the default, also for a stored one that the app no longer has.
export const getImageProvider = () => IMAGE_PROVIDERS.find(({ id }) => id === state.imageProviderId) ??
    IMAGE_PROVIDERS[0];
export const fetchAndNormalizeImages = async (task, page = 1) => {
    // A provider can return random pictures for an empty search.
    if (task.description.trim() === "") {
        return { queries: {} };
    }
    const { pageCount, ...image } = await getImageProvider().searchImage(task.description, page);
    return {
        ...image,
        queries: {
            request: { startIndex: page },
            ...(page < pageCount && { nextPage: { startIndex: page + 1 } }),
            ...(page > 1 && { previousPage: { startIndex: page - 1 } }),
        },
    };
};
