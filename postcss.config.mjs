import { createRequire } from 'module';

var require = createRequire(import.meta.url);

const postcssConfig = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default postcssConfig;
