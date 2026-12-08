import React from 'react';

interface JsonLdProps {
  scripts: string[];
}

export function JsonLd({ scripts }: JsonLdProps) {
  if (!scripts || scripts.length === 0) return null;
  return (
    <>
      {scripts.map((json, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: json }}
        />
      ))}
    </>
  );
}
