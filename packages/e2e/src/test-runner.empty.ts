import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'test-runner.empty'

// The bundled editor fixture does not register the Test Runner sidebar.
export const skip = 1

export const test: Test = async ({ Command, expect, FileSystem, Locator, SideBar }) => {
  const tmpDir = await FileSystem.getTmpDir()
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright has no typed Workspace.setUri
  await Command.execute('Workspace.setUri', tmpDir)

  await SideBar.open('Test Runner')

  const testRunner = Locator('.TestRunner')
  await expect(testRunner).toBeVisible()
  const testRunnerItems = testRunner.locator('.TestRunnerItem')
  await expect(testRunnerItems).toHaveCount(0)
}
