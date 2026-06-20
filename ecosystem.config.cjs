module.exports = {
  apps: [
    {
      name: 'elay-digital',
      script: 'npx',
      args: 'vite preview --port 3000 --host',
      cwd: '/home/user/webapp',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      watch: false,
      instances: 1,
      exec_mode: 'fork',
    },
  ],
}
