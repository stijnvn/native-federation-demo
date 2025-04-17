const {
  withNativeFederation,
  shareAll,
} = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'user-details',

  exposes: {
    './Component': './apps/user-details/src/app/app.component.ts',
  },

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto',
    }),
  },

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
    '@angular/animations',
    // Add further packages you don't need at runtime
  ],

  features: {
    mappingVersion: true,
  },

  // Please read our FAQ about sharing libs:
  // https://shorturl.at/jmzH0
});
