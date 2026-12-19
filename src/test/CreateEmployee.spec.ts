import { test, expect } from '../fixtures/hrm.fixture';
import { readDataByMethodName } from '../utilities/CsvDataReader';

/**
 * Verifies the successful employee creation flow with all mandatory fields populated.
 */
test('createEmployeeWithMandatory', async ({ pimPage }, testInfo) => {
  const testData = await readDataByMethodName(testInfo.title);

  await pimPage.openAddEmployee();
  await pimPage.fillEmployee(testData);
  await pimPage.save();

  await expect(pimPage.savedMessage).toBeVisible();
});

/**
 * Verifies that an employee cannot be saved when the mandatory Last Name is omitted.
 */
test('createEmployeeSkippingMandatory', async ({ pimPage }, testInfo) => {
  const testData = await readDataByMethodName(testInfo.title);

  await pimPage.openAddEmployee();
  await pimPage.fillEmployee(testData);
  await pimPage.save();

  await expect(pimPage.lastNameRequiredMessage).toBeVisible();
});
