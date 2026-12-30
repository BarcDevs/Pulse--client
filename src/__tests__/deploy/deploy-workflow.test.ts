// @vitest-environment node
import { readFileSync } from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'

const workflow = readFileSync(
    path.resolve(__dirname, '../../../.github/workflows/deploy.yml'),
    'utf8'
)

describe('deploy workflow defaults', () => {
    it('never falls back to a fixed instance id', () => {
        expect(workflow).not.toMatch(/\bi-[0-9a-f]{17}\b/)
        expect(workflow).toContain('vars.CLIENT_DEPLOY_ASG || \'pulse-server-asg\'')
    })

    it('proxies to the server container when SERVER_URL is unset', () => {
        expect(workflow).toContain('vars.SERVER_URL || \'http://server:8080\'')
    })
})
