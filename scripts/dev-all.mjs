// Runs the client, the Node server (which also starts the Python chat service)
// together: one command, one terminal, one Ctrl+C
import { spawn } from 'child_process'

const procs = [
    spawn(
        'npm',
        ['run', 'dev'],
        { stdio: 'inherit', shell: true }
    ),
    spawn(
        'npm',
        ['run', 'dev:server'],
        { stdio: 'inherit', shell: true }
    )
]

const shutdown = () => {
    for (const proc of procs) {
        if (!proc.killed) proc.kill()
    }
    process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

for (const proc of procs) {
    proc.on('exit', (code) => {
        if (code !== 0) shutdown()
    })
}
