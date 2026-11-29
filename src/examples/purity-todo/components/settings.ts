import {render} from "../../../index.js"
import {IMAGE_PROVIDERS, getImageProvider} from "../services/images.js"
import {
  downloadUserData,
  selectImageProvider,
  uploadUserData,
} from "../services/settings.js"
import {lineContainerCSS, lineTextCSS} from "./modal-style.js"
import {ACTION_BUTTON} from "./app-style.js"

const settingsStyle = () => render`
  <style>
    ul.settings li {
      border-bottom: 1px solid lightgrey;
      ${lineContainerCSS}
    }
    ul.settings li:last-child  {
      border-bottom: none;
    }

    ul.settings li p {
      ${lineTextCSS}
    }

    ul.settings li select {
      margin: 0 8px;
      font-size: 1rem;
      background-color: var(--input-bg);
      color: var(--input-color);
      border: none;
    }

  </style>
`

export const settings = (): string => render`
  <ul class="settings">
    <li>
      <p>Backup</p>
      <button ::click=${downloadUserData} class="${ACTION_BUTTON}">
        ↧
      </button>
    </li>
    <li>
      <p>Restore</p>
      <label for="restore-backup" class="${ACTION_BUTTON}">
        ↥
        <input
          type="file"
          accept=".json"
          id="restore-backup"
          ::change=${uploadUserData}
        />
      </label>
    </li>
    <li>
      <p>Pictures</p>
      <select ::change=${selectImageProvider}>
        ${IMAGE_PROVIDERS.map(
          ({id, name}) => render`
            <option value="${id}" ${id === getImageProvider().id && "selected"}>
              ${name}
            </option>
          `
        )}
      </select>
    </li>
  </ul>
  ${settingsStyle()}
`
