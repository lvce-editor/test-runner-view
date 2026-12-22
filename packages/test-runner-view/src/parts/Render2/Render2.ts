import { ViewletCommand } from '@lvce-editor/constants'
import * as Diff2 from '../Diff2/Diff2.ts'
import { getTestRunnerVirtualDom } from '../GetTestRunnerVirtualDom/GetTestRunnerVirtualDom.ts'
import * as TestRunnerStates from '../TestRunnerStates/TestRunnerStates.ts'

export const render2 = (id: number, diffResult: readonly number[]): readonly unknown[] => {
  const pendingDiffs = [...new Set([...diffResult, ...Diff2.diff2(id)])]
  const { newState } = TestRunnerStates.get(id)
  TestRunnerStates.set(id, newState, newState)
  if (pendingDiffs.length === 0) {
    return []
  }
  return [[ViewletCommand.SetDom2, id, getTestRunnerVirtualDom(newState.testFiles)]]
}
