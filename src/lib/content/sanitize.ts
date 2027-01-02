const ALLOWED = new Set(["P", "BR", "STRONG", "B", "EM", "I", "UL", "OL", "LI", "H2", "H3", "A"]);

export function sanitizeRichText(input: string) {
  if (!input) return "";
  if (typeof window === "undefined") {
    return input
      .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
      .replace(/\son\w+="[^"]*"/gi, "")
      .replace(/\son\w+='[^']*'/gi, "")
      .replace(/javascript:/gi, "");
  }
  const template = document.createElement("template");
  template.innerHTML = input;
  const walk = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const element = child as HTMLElement;
        if (!ALLOWED.has(element.tagName)) {
          element.replaceWith(...Array.from(element.childNodes));
          continue;
        }
        for (const attribute of Array.from(element.attributes)) {
          if (element.tagName === "A" && attribute.name === "href") {
            const href = attribute.value.trim();
            if (!/^https?:\/\//i.test(href) && !href.startsWith("/")) {
              element.removeAttribute("href");
            }
          } else {
            element.removeAttribute(attribute.name);
          }
        }
        walk(element);
      }
    }
  };
  walk(template.content);
  return template.innerHTML;
}

export function plainTextFromHtml(input: string) {
  return input.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
