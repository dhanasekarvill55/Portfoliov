export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
    // Optional: Add CSS nesting support (like Sass)
    ...(process.env.NODE_ENV === "production" ? { cssnano: {} } : {}),
  },
};
