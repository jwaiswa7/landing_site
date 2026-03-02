import { useEffect } from "react";

const WIDGET_SCRIPT_URL = "https://app.schedulze.com/embed/widget.js";
const WIDGET_ORG_SLUG = "11-detlef-safaris";
const WIDGET_EMBED_TOKEN = "D4qtPy6C_cjjkkk95NRXYu2o9wnQBFxr35rtDhYh5MI";

export default function ChatWidget() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = WIDGET_SCRIPT_URL;
    script.setAttribute("data-organization-slug", WIDGET_ORG_SLUG);
    script.setAttribute("data-embed-token", WIDGET_EMBED_TOKEN);
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return null;
}
