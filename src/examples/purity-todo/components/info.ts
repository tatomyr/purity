import {render} from "../../../index.js"
import {useAsync} from "../app.js"
import {getImageProvider} from "../services/images.js"
import type {JSONValue} from "../services/storage.js"

type Manifest = JSONValue & {name: string; release_date: string}

const infoStyle = (): string => render`
  <style>
    .info {
      padding: 8px;
    }

    .info p {
      padding: 8px;
    }
  </style>
`

// `render` removes the white space before a tag at the start of a line, so a link stays on the line of the text before it.
export const info = (): string => {
  const {data} = useAsync<Manifest>("./manifest.json", () =>
    fetch("./manifest.json").then(res => res.json())
  ).call()
  const version = data?.name.match(/\d+\.\d+/)?.[0]
  const {name, privacyPolicyUrl} = getImageProvider()

  return render`
    <div class="info">
      ${
        data &&
        render`
          <p>Purity Todo v${version}, released ${data.release_date}.</p>
        `
      }
      <p>
        A todo list with a picture for each task, built with <a href="https://github.com/tatomyr/purity" target="_blank" rel="noopener">Purity</a>.
      </p>
      <p>
        Your tasks stay in this browser.
        To find pictures, the app sends the task text to <a href="${privacyPolicyUrl}" target="_blank" rel="noopener">${name}</a>.
      </p>
      <p>
        Made by Andrew Tatomyr. <a href="https://github.com/tatomyr/purity/issues/new" target="_blank" rel="noopener">Report a problem</a>.
      </p>
    </div>
    ${infoStyle()}
  `
}
