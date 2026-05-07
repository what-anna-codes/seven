import './envConfig'

module.exports = {
    overwrite: true,
    schema: process.env.NEXT_PUBLIC_API,
    documents: [
      'graphql/**/*.graphql',
    ],
    generates: {
      'src/generated/': {
        preset: 'client',
        config: {
          withHooks: true,
          withComponent: false,
          futureProofEnums: true
        },
        presetConfig: {
         fragmentMasking: false,
        },
      }
    }
  };