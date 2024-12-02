import  Markdown  from 'markdown-to-jsx'
import React from 'react';

export function decodeHTMLEntities(str: string) : string {
    const parser = new DOMParser();
    const doc:Document = parser.parseFromString(str, "text/html");
    return doc.documentElement.textContent ?? "";
}

export function ToMarkdownParser({ children, className }: { children: React.ReactNode, className?: string }) {
  // Process the content once, so it's a confirmed string
  const content:string  = decodeHTMLEntities(String(children).replace(/\n/g, "\n\n")); // Ensure decodeHTMLEntities is defined or imported

  return <Markdown  className={className}>{content}</Markdown>;
}
