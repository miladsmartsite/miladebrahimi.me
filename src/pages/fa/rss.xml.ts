import type { APIContext } from 'astro';
import { translatedFeed } from '@lib/rss-feed';

export const GET = (context: APIContext) => translatedFeed('fa', context.site!);
