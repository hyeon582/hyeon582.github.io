import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';

// A raw branch checkout uses the static snapshot. Vite always compiles current JSX.
export default defineConfig({
  plugins: [
    {
      name: 'solid-source-entry',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html.replace(/<!-- static-start -->[\s\S]*?<!-- static-end -->/,
            '<script type="module" src="/src/main.jsx"></script>');
        }
      }
    },
    solid()
  ]
});
