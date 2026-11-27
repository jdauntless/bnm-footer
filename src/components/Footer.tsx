import { readFileSync } from "fs";
import { join } from "path";
import type {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "@quartz-community/types";
import { i18n } from "../i18n";
import style from "./styles/footer.scss";

function getQuartzVersion(): string {
  try {
    const pkg = JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf-8"));
    return pkg.version ?? "";
  } catch {
    return "";
  }
}

export interface FooterOptions {
  links: Record<string, string>;
  /**
   * Extra text shown in the footer, below the main line. HTML is allowed
   * (e.g. `'Licensed under <a href="/license">CC BY 4.0</a>'`).
   */
  message?: string;
  /**
   * Replaces the "Created with Quartz" line. HTML is allowed, and {year}
   * is replaced by the current year. When not set, the original line is shown.
   */
  tagline?: string;
}

export default ((opts?: FooterOptions) => {
  const version = getQuartzVersion();

  const Footer: QuartzComponent = ({ displayClass, cfg }: QuartzComponentProps) => {
    const year = new Date().getFullYear();
    const links = opts?.links ?? [];
    const tagline = opts?.tagline?.replace(/\{year\}/g, String(year));
    return (
      <footer class={`${displayClass ?? ""}`}>
        {tagline ? (
          <p class="footer-tagline" dangerouslySetInnerHTML={{ __html: tagline }} />
        ) : (
          <p>
            {i18n(cfg?.locale ?? "en-US").components.footer.createdWith}{" "}
            <a href="https://quartz.jzhao.xyz/">Quartz{version ? ` v${version}` : ""}</a> &copy;{" "}
            {year}
          </p>
        )}
        {opts?.message ? (
          <p class="footer-message" dangerouslySetInnerHTML={{ __html: opts.message }} />
        ) : null}
        <ul>
          {Object.entries(links).map(([text, link]) => (
            <li>
              <a href={link}>{text}</a>
            </li>
          ))}
        </ul>
      </footer>
    );
  };

  Footer.css = style;
  return Footer;
}) satisfies QuartzComponentConstructor;