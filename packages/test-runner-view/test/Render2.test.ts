import { beforeEach, expect, test } from '@jest/globals'
import { ViewletCommand } from '@lvce-editor/constants'
import type { TestRunnerState } from '../src/parts/TestRunnerState/TestRunnerState.ts'
import { getTestRunnerVirtualDom } from '../src/parts/GetTestRunnerVirtualDom/GetTestRunnerVirtualDom.ts'
import { render2 } from '../src/parts/Render2/Render2.ts'
import * as TestRunnerStates from '../src/parts/TestRunnerStates/TestRunnerStates.ts'

beforeEach(() => {
  TestRunnerStates.clear()
})

test('render2 renders test files that changed after the caller computed the diff', () => {
  const id = 9701
  const oldState: TestRunnerState = {
    id,
    rendered: true,
    testFiles: [],
    workspacePath: 'file:///workspace',
  }
  const testFiles = [{ name: 'first.test.ts', uri: 'file:///workspace/first.test.ts' }]
  const newState: TestRunnerState = { ...oldState, testFiles }
  TestRunnerStates.set(id, oldState, newState)

  expect(render2(id, [])).toStrictEqual([[ViewletCommand.SetDom2, id, getTestRunnerVirtualDom(testFiles)]])
  expect(TestRunnerStates.get(id).oldState).toBe(newState)
})

test('render2 returns no commands when nothing changed', () => {
  const id = 9702
  const state: TestRunnerState = {
    id,
    rendered: true,
    testFiles: [],
    workspacePath: 'file:///workspace',
  }
  TestRunnerStates.set(id, state, state)

  expect(render2(id, [])).toStrictEqual([])
})
