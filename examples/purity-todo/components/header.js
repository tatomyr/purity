import { render } from "../../../index.js";
import { openInfo } from "../services/info.js";
import { openSettings } from "../services/settings.js";
import { navItem } from "./nav-item.js";
import { ACTION_BUTTON } from "./app-style.js";
const headerStyle = () => render `
  <style id="header-style">
    .header {
      background-color: var(--bg-color-secondary);
      border-bottom: none;
      height: 3rem;
      min-height: 3rem;
      max-width: 100%;
      z-index: 1;

      ul {
        display: flex;
        justify-content: space-around;
        user-select: none;
      }

      /* The ⓘ glyph is larger than ⊡ and ⊠ at the same font size, and ⋮ takes the size of ⓘ. */
      .small-icon {
        font-size: 1.3rem;
        font-weight: bold;
      }
    }
  </style>
`;
export const header = () => render `
  <nav id="header" class="header">
    <ul>
      ${navItem({ value: "active", label: "⊡" })}
      ${navItem({ value: "completed", label: "⊠" })}
      <li>
        <button
          class="${ACTION_BUTTON} small-icon"
          ::click=${openInfo}
        >
          ⓘ
        </button>
      </li>
      <li>
        <button
          class="${ACTION_BUTTON} small-icon"
          ::click=${openSettings}
        >
          ⋮
        </button>
      </li>
    </ul>
  </nav>
  ${headerStyle()}
`;
