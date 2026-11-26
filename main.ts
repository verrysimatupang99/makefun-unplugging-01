#!/usr/bin/env node
// cloud-native — a tiny CLI that prints one honest line about the cloud.
//
// Usage:
//   node main.ts           print the line
//   node main.ts --shout   print the line, LOUDER
//   node main.ts --help    show usage on stderr and exit 0

const LINE = "Everything I know is in the cloud. Unfortunately, so am I.";

const KNOWN_FLAGS = new Set(["--shout", "--help", "-h"]);

function renderLine(shout: boolean): string {
  return shout ? LINE.toUpperCase() : LINE;
}

function usage(): void {
  console.error("Usage: node main.ts [--shout] [--help]");
}

function parseArgs(argv: string[]): { shout: boolean; help: boolean } {
  const flags = new Set(argv);
  for (const arg of flags) {
    if (!KNOWN_FLAGS.has(arg)) {
      console.error(`Unknown flag: ${arg}`);
      usage();
      process.exit(2);
    }
  }
  return {
    shout: flags.has("--shout"),
    help: flags.has("--help") || flags.has("-h"),
  };
}

function hasFlag(flag: string): boolean {
  return process.argv.slice(2).includes(flag);
}

function main(): void {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    usage();
    process.exit(0);
  }
  console.log(renderLine(hasFlag("--shout")));
}

main();
