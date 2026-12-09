import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v_2_6_0_0 } from './v2.6.0_0'
import { v_2_6_0_1 } from './v2.6.0_1'

export const versionGraph = VersionGraph.of({
  current,
  other: [v_2_6_0_1, v_2_6_0_0],
})
