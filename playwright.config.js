const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests/e2e',

    use: {
        baseURL: 'http://127.0.0.1:4173',
        headless: true
    },

    webServer: {
        command: 'node ./node_modules/vite/bin/vite.js site --host 127.0.0.1 --port 4173 --strictPort',
        url: 'http://127.0.0.1:4173',
        reuseExistingServer: !process.env.CI,
        timeout: 120000
    }
});