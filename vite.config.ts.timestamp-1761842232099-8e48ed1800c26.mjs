// vite.config.ts
import { defineConfig } from "file:///home/runner/workspace/node_modules/vite/dist/node/index.js";
import react from "file:///home/runner/workspace/node_modules/@vitejs/plugin-react-swc/index.js";
import path from "path";
import { componentTagger } from "file:///home/runner/workspace/node_modules/lovable-tagger/dist/index.js";
import tsconfigPaths from "file:///home/runner/workspace/node_modules/vite-tsconfig-paths/dist/index.js";
var __vite_injected_original_dirname = "/home/runner/workspace";
var vite_config_default = defineConfig(({ mode }) => ({
  define: {
    "import.meta.env.REACT_APP_SUPABASE_URL": JSON.stringify(process.env.REACT_APP_SUPABASE_URL || ""),
    "import.meta.env.REACT_APP_SUPABASE_ANON_KEY": JSON.stringify(process.env.REACT_APP_SUPABASE_ANON_KEY || "")
  },
  server: {
    host: "0.0.0.0",
    port: parseInt(process.env.PORT || "5000", 10),
    strictPort: false,
    allowedHosts: true,
    hmr: process.env.REPLIT_DEV_DOMAIN ? {
      protocol: "wss",
      host: process.env.REPLIT_DEV_DOMAIN,
      clientPort: 443
    } : true,
    watch: {
      ignored: [
        "**/attached_assets/**",
        "**/uploads/**",
        "**/test-results/**",
        "**/node_modules/**",
        "**/.git/**"
      ]
    }
  },
  build: {
    // Otimizações de build para performance
    target: "esnext",
    minify: "esbuild",
    sourcemap: mode === "development",
    rollupOptions: {
      output: {
        // Code splitting para melhor cache
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "ui-vendor": ["@radix-ui/react-dialog", "@radix-ui/react-dropdown-menu", "@radix-ui/react-select"]
          // Removido platform chunks - React.lazy() já faz o code splitting automaticamente
        }
      }
    },
    // Chunk size warnings
    chunkSizeWarningLimit: 1e3
  },
  optimizeDeps: {
    force: false,
    include: [
      "react",
      "react-dom",
      "react-router-dom"
    ],
    entries: [
      "index.html",
      "public/test-calendar.html"
    ]
  },
  plugins: [tsconfigPaths(), react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: [
      // New modular structure aliases for formulario
      { find: "@formulario/frontend", replacement: path.resolve(__vite_injected_original_dirname, "./src/modules/formulario/frontend") },
      { find: "@formulario/whatsapp", replacement: path.resolve(__vite_injected_original_dirname, "./src/modules/formulario/whatsapp") },
      { find: "@formulario/shared", replacement: path.resolve(__vite_injected_original_dirname, "./src/modules/formulario/shared") },
      // Compatibility aliases - point old paths to new structure
      { find: "@form", replacement: path.resolve(__vite_injected_original_dirname, "./src/modules/formulario/frontend") },
      { find: "@whatsapp", replacement: path.resolve(__vite_injected_original_dirname, "./src/modules/formulario/whatsapp") },
      { find: "@shared", replacement: path.resolve(__vite_injected_original_dirname, "./src/modules/formulario/shared") },
      { find: "@assets", replacement: path.resolve(__vite_injected_original_dirname, "./attached_assets") },
      // Fallback @ alias for main app (less specific, comes last)
      { find: "@/", replacement: path.resolve(__vite_injected_original_dirname, "./src/") },
      { find: "@", replacement: path.resolve(__vite_injected_original_dirname, "./src") }
    ]
  }
}));
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvaG9tZS9ydW5uZXIvd29ya3NwYWNlXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvaG9tZS9ydW5uZXIvd29ya3NwYWNlL3ZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9ob21lL3J1bm5lci93b3Jrc3BhY2Uvdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tIFwidml0ZVwiO1xuaW1wb3J0IHJlYWN0IGZyb20gXCJAdml0ZWpzL3BsdWdpbi1yZWFjdC1zd2NcIjtcbmltcG9ydCBwYXRoIGZyb20gXCJwYXRoXCI7XG5pbXBvcnQgeyBjb21wb25lbnRUYWdnZXIgfSBmcm9tIFwibG92YWJsZS10YWdnZXJcIjtcbmltcG9ydCB0c2NvbmZpZ1BhdGhzIGZyb20gJ3ZpdGUtdHNjb25maWctcGF0aHMnO1xuXG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKCh7IG1vZGUgfSkgPT4gKHtcbiAgZGVmaW5lOiB7XG4gICAgJ2ltcG9ydC5tZXRhLmVudi5SRUFDVF9BUFBfU1VQQUJBU0VfVVJMJzogSlNPTi5zdHJpbmdpZnkocHJvY2Vzcy5lbnYuUkVBQ1RfQVBQX1NVUEFCQVNFX1VSTCB8fCAnJyksXG4gICAgJ2ltcG9ydC5tZXRhLmVudi5SRUFDVF9BUFBfU1VQQUJBU0VfQU5PTl9LRVknOiBKU09OLnN0cmluZ2lmeShwcm9jZXNzLmVudi5SRUFDVF9BUFBfU1VQQUJBU0VfQU5PTl9LRVkgfHwgJycpLFxuICB9LFxuICBzZXJ2ZXI6IHtcbiAgICBob3N0OiBcIjAuMC4wLjBcIixcbiAgICBwb3J0OiBwYXJzZUludChwcm9jZXNzLmVudi5QT1JUIHx8ICc1MDAwJywgMTApLFxuICAgIHN0cmljdFBvcnQ6IGZhbHNlLFxuICAgIGFsbG93ZWRIb3N0czogdHJ1ZSxcbiAgICBobXI6IHByb2Nlc3MuZW52LlJFUExJVF9ERVZfRE9NQUlOID8ge1xuICAgICAgcHJvdG9jb2w6ICd3c3MnLFxuICAgICAgaG9zdDogcHJvY2Vzcy5lbnYuUkVQTElUX0RFVl9ET01BSU4sXG4gICAgICBjbGllbnRQb3J0OiA0NDMsXG4gICAgfSA6IHRydWUsXG4gICAgd2F0Y2g6IHtcbiAgICAgIGlnbm9yZWQ6IFtcbiAgICAgICAgJyoqL2F0dGFjaGVkX2Fzc2V0cy8qKicsXG4gICAgICAgICcqKi91cGxvYWRzLyoqJyxcbiAgICAgICAgJyoqL3Rlc3QtcmVzdWx0cy8qKicsXG4gICAgICAgICcqKi9ub2RlX21vZHVsZXMvKionLFxuICAgICAgICAnKiovLmdpdC8qKicsXG4gICAgICBdLFxuICAgIH0sXG4gIH0sXG4gIGJ1aWxkOiB7XG4gICAgLy8gT3RpbWl6YVx1MDBFN1x1MDBGNWVzIGRlIGJ1aWxkIHBhcmEgcGVyZm9ybWFuY2VcbiAgICB0YXJnZXQ6ICdlc25leHQnLFxuICAgIG1pbmlmeTogJ2VzYnVpbGQnLFxuICAgIHNvdXJjZW1hcDogbW9kZSA9PT0gJ2RldmVsb3BtZW50JyxcbiAgICByb2xsdXBPcHRpb25zOiB7XG4gICAgICBvdXRwdXQ6IHtcbiAgICAgICAgLy8gQ29kZSBzcGxpdHRpbmcgcGFyYSBtZWxob3IgY2FjaGVcbiAgICAgICAgbWFudWFsQ2h1bmtzOiB7XG4gICAgICAgICAgJ3JlYWN0LXZlbmRvcic6IFsncmVhY3QnLCAncmVhY3QtZG9tJywgJ3JlYWN0LXJvdXRlci1kb20nXSxcbiAgICAgICAgICAndWktdmVuZG9yJzogWydAcmFkaXgtdWkvcmVhY3QtZGlhbG9nJywgJ0ByYWRpeC11aS9yZWFjdC1kcm9wZG93bi1tZW51JywgJ0ByYWRpeC11aS9yZWFjdC1zZWxlY3QnXSxcbiAgICAgICAgICAvLyBSZW1vdmlkbyBwbGF0Zm9ybSBjaHVua3MgLSBSZWFjdC5sYXp5KCkgalx1MDBFMSBmYXogbyBjb2RlIHNwbGl0dGluZyBhdXRvbWF0aWNhbWVudGVcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSxcbiAgICAvLyBDaHVuayBzaXplIHdhcm5pbmdzXG4gICAgY2h1bmtTaXplV2FybmluZ0xpbWl0OiAxMDAwLFxuICB9LFxuICBvcHRpbWl6ZURlcHM6IHtcbiAgICBmb3JjZTogZmFsc2UsXG4gICAgaW5jbHVkZTogW1xuICAgICAgJ3JlYWN0JyxcbiAgICAgICdyZWFjdC1kb20nLFxuICAgICAgJ3JlYWN0LXJvdXRlci1kb20nLFxuICAgIF0sXG4gICAgZW50cmllczogW1xuICAgICAgJ2luZGV4Lmh0bWwnLFxuICAgICAgJ3B1YmxpYy90ZXN0LWNhbGVuZGFyLmh0bWwnLFxuICAgIF0sXG4gIH0sXG4gIHBsdWdpbnM6IFt0c2NvbmZpZ1BhdGhzKCksIHJlYWN0KCksIG1vZGUgPT09IFwiZGV2ZWxvcG1lbnRcIiAmJiBjb21wb25lbnRUYWdnZXIoKV0uZmlsdGVyKEJvb2xlYW4pLFxuICByZXNvbHZlOiB7XG4gICAgYWxpYXM6IFtcbiAgICAgIC8vIE5ldyBtb2R1bGFyIHN0cnVjdHVyZSBhbGlhc2VzIGZvciBmb3JtdWxhcmlvXG4gICAgICB7IGZpbmQ6ICdAZm9ybXVsYXJpby9mcm9udGVuZCcsIHJlcGxhY2VtZW50OiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9zcmMvbW9kdWxlcy9mb3JtdWxhcmlvL2Zyb250ZW5kJykgfSxcbiAgICAgIHsgZmluZDogJ0Bmb3JtdWxhcmlvL3doYXRzYXBwJywgcmVwbGFjZW1lbnQ6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuL3NyYy9tb2R1bGVzL2Zvcm11bGFyaW8vd2hhdHNhcHAnKSB9LFxuICAgICAgeyBmaW5kOiAnQGZvcm11bGFyaW8vc2hhcmVkJywgcmVwbGFjZW1lbnQ6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuL3NyYy9tb2R1bGVzL2Zvcm11bGFyaW8vc2hhcmVkJykgfSxcbiAgICAgIC8vIENvbXBhdGliaWxpdHkgYWxpYXNlcyAtIHBvaW50IG9sZCBwYXRocyB0byBuZXcgc3RydWN0dXJlXG4gICAgICB7IGZpbmQ6ICdAZm9ybScsIHJlcGxhY2VtZW50OiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9zcmMvbW9kdWxlcy9mb3JtdWxhcmlvL2Zyb250ZW5kJykgfSxcbiAgICAgIHsgZmluZDogJ0B3aGF0c2FwcCcsIHJlcGxhY2VtZW50OiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9zcmMvbW9kdWxlcy9mb3JtdWxhcmlvL3doYXRzYXBwJykgfSxcbiAgICAgIHsgZmluZDogJ0BzaGFyZWQnLCByZXBsYWNlbWVudDogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4vc3JjL21vZHVsZXMvZm9ybXVsYXJpby9zaGFyZWQnKSB9LFxuICAgICAgeyBmaW5kOiAnQGFzc2V0cycsIHJlcGxhY2VtZW50OiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9hdHRhY2hlZF9hc3NldHMnKSB9LFxuICAgICAgLy8gRmFsbGJhY2sgQCBhbGlhcyBmb3IgbWFpbiBhcHAgKGxlc3Mgc3BlY2lmaWMsIGNvbWVzIGxhc3QpXG4gICAgICB7IGZpbmQ6ICdALycsIHJlcGxhY2VtZW50OiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9zcmMvJykgfSxcbiAgICAgIHsgZmluZDogJ0AnLCByZXBsYWNlbWVudDogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4vc3JjJykgfSxcbiAgICBdLFxuICB9LFxufSkpO1xuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFvUCxTQUFTLG9CQUFvQjtBQUNqUixPQUFPLFdBQVc7QUFDbEIsT0FBTyxVQUFVO0FBQ2pCLFNBQVMsdUJBQXVCO0FBQ2hDLE9BQU8sbUJBQW1CO0FBSjFCLElBQU0sbUNBQW1DO0FBT3pDLElBQU8sc0JBQVEsYUFBYSxDQUFDLEVBQUUsS0FBSyxPQUFPO0FBQUEsRUFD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
