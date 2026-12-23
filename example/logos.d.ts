interface NodeRequire {
  context(directory: string, recursive: boolean, pattern: RegExp): { keys(): string[]; (key: string): unknown };
}
