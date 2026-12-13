module.exports = {
  apps: [{
    name: 'search-api',
    script: 'src/app.js',
    instances: process.env.INSTANCES || 2,
    exec_mode: 'cluster',
    max_memory_restart: '500M',
    env: {
      NODE_ENV: 'production',
      LOG_LEVEL: 'warn'
    },
    // PM2 cluster mode pipes worker output to the daemon, and pm2-runtime
    // prints that to the container logs. Opening /dev/stdout from the worker
    // throws ENXIO under Coolify and the process never reaches /health.
    error_file: '/dev/null',
    out_file: '/dev/null',
    merge_logs: true,
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    listen_timeout: 10000,
    kill_timeout: 5000,
    // Requires process.send('ready') after fastify.listen — see src/app.js
    wait_ready: true,
    autorestart: true,
    max_restarts: 10,
    restart_delay: 1000
  }]
};
