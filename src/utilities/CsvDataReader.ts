import { readFile } from 'node:fs/promises';
import path from 'node:path';

export type TestData = Record<string, string>;

/**
 * Reads testdata.csv and returns the key/value fields belonging to a test name.
 *
 * CSV format:
 * Test1|createEmployeeWithMandatory,First Name|John,Last Name|Doe
 *
 * @param methodName Playwright test title, usually supplied as testInfo.title.
 * @returns Employee field values for the matching test row.
 * @throws Error when no matching test row exists.
 */
export async function readDataByMethodName(methodName: string): Promise<TestData> {
  const csvPath = path.join(process.cwd(), 'testdata.csv');
  const content = await readFile(csvPath, 'utf8');

  for (const line of content.split(/\r?\n/)) {
    if (!line.trim()) {
      continue;
    }

    const columns = line.split(',');
    const methodNameColumn = columns[0]?.split('|')[1]?.trim() ?? '';

    if (normalizeMethodName(methodNameColumn) === normalizeMethodName(methodName)) {
      const testData: TestData = {};

      for (const column of columns.slice(1)) {
        const separatorIndex = column.indexOf('|');
        if (separatorIndex < 0) {
          continue;
        }

        const fieldName = column.slice(0, separatorIndex).trim();
        const value = column.slice(separatorIndex + 1).trim();
        testData[fieldName] = value;
      }
      return testData;
    }
  }

  throw new Error(`No test data found in ${csvPath} for method: ${methodName}`);
}

/**
 * Removes punctuation and capitalization so test names can be compared safely.
 * For example, "Create Employee" and "createEmployee" become the same normalized value.
 */
function normalizeMethodName(methodName: string): string {
  return methodName.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
}
