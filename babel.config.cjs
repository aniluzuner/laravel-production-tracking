// Jest, ES modül sözdizimini (import/export) çalıştırabilsin diye Babel kullanır.
module.exports = {
  presets: [['@babel/preset-env', { targets: { node: 'current' } }]],
};
