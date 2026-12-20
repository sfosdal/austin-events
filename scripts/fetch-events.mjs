#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://austin.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/austin-events/archive/events-archive.json',
});
