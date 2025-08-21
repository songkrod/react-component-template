#!/usr/bin/env node
import * as recommendedBump from 'conventional-recommended-bump'
import { execSync } from 'node:child_process'



function getCurrentBranch() {
    try {
        return execSync('git rev-parse --abbrev-ref HEAD', { stdio: 'pipe' })
            .toString()
            .trim()
    } catch {
        return 'unknown'
    }
}

recommendedBump({ preset: 'conventionalcommits' }, (err, result) => {
    if (err) {
        console.error('[release-guard] error:', err)
        process.exit(1)
    }
    const { releaseType, reason } = result || {}
    if (!releaseType) {
        console.error(
            `[release-guard] No conventional commits since last release. Aborting.\nBranch: ${getCurrentBranch()}\nReason: ${reason || 'n/a'}`,
        )
        process.exit(2)
    }
    console.log(`[release-guard] OK: recommended bump: ${releaseType}. Reason: ${reason}`)
    process.exit(0)
})


