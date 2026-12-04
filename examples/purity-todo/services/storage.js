import { ls } from "../../../index.js";
export const { put, get } = ls("purity-todo");
const migrate = () => {
    // Migrate 2.9 -> 2.10
    // TODO: This migration filed miserably. Some records were lost, some were duplicated. I suppose this is due to partial caching. Try understanding why.
    if (!localStorage["purity-todo"] && localStorage.tasks) {
        console.warn("Migrating to v2.10+");
        const retrieveJSON = (key, defaultValue) => {
            try {
                return (JSON.parse(window.localStorage.getItem(key)) || defaultValue);
            }
            catch (err) {
                return defaultValue;
            }
        };
        console.warn("Previous:", localStorage.tasks);
        const tasks = retrieveJSON("tasks", []);
        put({ tasks });
        localStorage.removeItem("tasks");
    }
    // Migrate 2.25 -> 2.26
    // A task held the file name of a placeholder picture as its link. `getImageSrc` picks the placeholder now.
    const { tasks } = get({ tasks: [] });
    if (tasks.some(({ image }) => isPlaceholder(image.link))) {
        console.warn("Migrating to v2.26+");
        put({
            tasks: tasks.map(({ image: { link, ...image }, ...task }) => ({
                ...task,
                image: isPlaceholder(link) ? image : { ...image, link },
            })),
        });
    }
};
const isPlaceholder = (link) => link?.startsWith("./assets/") ?? false;
migrate();
