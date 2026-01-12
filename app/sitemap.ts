import type { MetadataRoute } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3003';


type SitemapEntry = MetadataRoute.Sitemap[number];

function formatUrl(path: string): string {
	if (!path) {
		return SITE_URL;
	}
	const normalized = path.replace(/^\/+/, '');
	return `${SITE_URL}/${normalized}`;
}

function createEntry(
	path: string,
	now: Date,
	changeFrequency: SitemapEntry['changeFrequency'] = 'weekly',
	priority = 0.5,
): SitemapEntry {
	return {
		url: formatUrl(path),
		lastModified: now,
		changeFrequency,
		priority,
	};
}

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date();
	const staticRoutes = ['', 'privacy', 'personal-data', 'user-agreement', 'profile'].map((path) =>
		createEntry(path, now, path === '' ? 'daily' : 'weekly', path === '' ? 1 : 0.5),
	);


	return [...staticRoutes];
}



