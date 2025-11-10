module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      screens: {  
        sm: '393px', 
        md: '768px',  
        lg: '1024px',  
        xl: '1280px',  
        '2xl': '1536px', 
      },  
    },
    fontFamily: {
      syne: ["Syne"],
    },
    letterSpacing:{
      tight:"-0.02em"
    }
  },
  plugins: [],
}
