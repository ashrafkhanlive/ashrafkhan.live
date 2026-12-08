import React from 'react';
import '../globals.css';
import {
  RootDocument,
  sharedRootMetadata,
  sharedViewport,
} from '@/components/layout/RootDocument';

export const viewport = sharedViewport;
export const metadata = sharedRootMetadata;

export default function EnglishRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
