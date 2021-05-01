import fs from 'fs';

export * from 'fs';

interface GetFileContentsProps {
  file: string;
  defaultValue?: unknown;
  deserialiser?(fileContents: string): unknown;
}

export function getFileContents<Result = unknown>({
  file,
  defaultValue = {},
  deserialiser = JSON.parse
}: GetFileContentsProps) {
  if (!fs.existsSync(file)) {
    return defaultValue as Result;
  }

  const contents = fs.readFileSync(file, { encoding: 'utf8' });

  return deserialiser(contents) as Result;
}
