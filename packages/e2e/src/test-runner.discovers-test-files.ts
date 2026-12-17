import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'test-runner.discovers-test-files'

// The bundled editor fixture does not register the Test Runner sidebar.
export const skip = 1

export const test: Test = async ({ Command, expect, FileSystem, Locator, SideBar }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/sample.test.ts`, 'export const value = 1')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright has no typed Workspace.setUri
  await Command.execute('Workspace.setUri', tmpDir)

  await SideBar.open('Test Runner')

  const testItems = Locator('.TestRunnerItem')
  await expect(testItems).toHaveCount(1)
  const testItem = testItems.nth(0)
  await expect(testItem).toHaveText('sample.test.ts')
}
