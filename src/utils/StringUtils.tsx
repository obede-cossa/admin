import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import TurndownService from 'turndown';

export function decodeHTMLEntities(str: string): string {
    const parser = new DOMParser();
    const doc: Document = parser.parseFromString(str, "text/html");
    return doc.documentElement.textContent ?? "";
}

export function ToMarkdownParser({ 
  children, 
  className,
}: { 
  children: React.ReactNode, 
  className?: string,
}) {
  // const content: string = decodeHTMLEntities(String(children).replace(/\n/g, "\n\n"));
  const isHTML = /<\/?[a-z][\s\S]*>/i.test(children?.toString() || "");
  let content = children as string;

  if (isHTML) {
    const turndownService = new TurndownService();
    content = turndownService.turndown(children?.toString() || "");
  } 
    
  return (
    <ReactMarkdown 
      className={className}
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw]}
      components={{
        table: ({node, ...props}) => (
          <div className="overflow-x-auto">
            <table className="markdown-table w-full border-collapse border border-gray-200" {...props} />
          </div>
        ),
        th: ({node, ...props}) => (
          <th className="border border-gray-200 p-2 bg-gray-100" {...props} />
        ),
        td: ({node, ...props}) => (
          <td className="border border-gray-200 p-2" {...props} />
        ),
        input: (props) => {
          if (props.type === 'checkbox') {
            return <input type="checkbox" className="mr-2" {...props} />;
          }
          return <input {...props} />;
        },
        img: (props) => (
          <img 
            className="max-w-full h-auto" 
            {...props} 
            alt={props.alt || "Image"} 
          />
        ),
        code: (props) => {
          const isInline = !props.className?.includes('language-');
          return (
            <code 
              className={`${props.className || ''} ${!isInline ? 'block p-2 bg-gray-100 rounded' : ''}`}
            >
              {props.children}
            </code>
          );
        }
      }}
    >
      {content}
    </ReactMarkdown>
  );
}


export type SupportedCurrency = 'EUR' | 'MZN' | 'USD' | 'ZAR' | 'BRL' | 'JPY';

type CurrencyConfig = {
  [key in SupportedCurrency]: {
    locale: string; // Locale string
    currency: string; // ISO 4217 currency code
  };
};

const currencyConfig: CurrencyConfig = {
  EUR: { locale: 'de-DE', currency: 'EUR' },
  MZN: { locale: 'pt-MZ', currency: 'MZN' },
  USD: { locale: 'en-US', currency: 'USD' },
  ZAR: { locale: 'en-ZA', currency: 'ZAR' },
  BRL: { locale: 'pt-BR', currency: 'BRL' },
  JPY: { locale: 'ja-JP', currency: 'JPY' },
};

/**
 * Formats a given number as currency based on the provided currency code.
 *
 * @param amount - The numeric value to format
 * @param currency - The currency code (ISO 4217)
 * @returns A formatted currency string
 */
export function formatCurrency(amount: number, currency: SupportedCurrency): string {
  const config = currencyConfig[currency];
  
  if (!config) {
    throw new Error(`Unsupported currency: ${currency}`);
  }

  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: config.currency,
  }).format(amount);
}