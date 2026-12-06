import changelogSource from '../../../dist/docs/changelog.json';
import openapiSource from '../../../dist/docs/openapi.json';
import searchIndexSource from '../../../dist/docs/search-index.json';

export type SearchHeading = {
  level: number;
  title: string;
  text: string;
  slug: string;
  anchor: string;
  href: string;
};

export type SearchIndexPage = {
  title: string;
  kind: string;
  section: string;
  path: string;
  route: string;
  headings: SearchHeading[];
};

export type SearchIndex = {
  schemaVersion: number;
  sourceFingerprint: string;
  pages: SearchIndexPage[];
};

export type ChangelogEntry = {
  heading?: string;
  detail: string;
};

export type ChangelogRelease = {
  version: string;
  date: string;
  heading: string;
  entries: ChangelogEntry[];
};

export type Changelog = {
  schemaVersion: number;
  sourceFingerprint: string;
  releases: ChangelogRelease[];
};

export const openApiSpec = openapiSource as unknown as Record<string, unknown>;
export const searchIndex = searchIndexSource as unknown as SearchIndex;
export const changelog = changelogSource as unknown as Changelog;
