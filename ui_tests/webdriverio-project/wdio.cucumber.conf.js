const baseConfig = require('./wdio.conf').config;

exports.config = {
    ...baseConfig,

    framework: 'cucumber',

    specs: [
        './src/specs/features/**/*.feature',
    ],

    cucumberOpts: {
        require: [
            './src/specs/step-definitions/**/*.js',
        ],
        timeout: 60000,
    },
};