// The site's colour theme, fixed per build/server: dark when NEXT_PUBLIC_THEME
// is "dark", light otherwise. The CSS side lives under [data-theme] in globals.css.
export const theme: "light" | "dark" = process.env.NEXT_PUBLIC_THEME === "dark" ? "dark" : "light";
