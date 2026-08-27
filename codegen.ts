import './envConfig'

module.exports = {
    overwrite: true,
    schema: process.env.NEXT_PUBLIC_API,
    documents: [
      'src/**/*.graphql',
    ],
    generates: {
      'src/__generated__/': {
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