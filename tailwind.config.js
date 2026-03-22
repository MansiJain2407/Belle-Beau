module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      animation: {
        slideLeft: 'slideLeft 1s ease-in-out forwards',
        fadeIn: 'fadeIn 2s ease-in-out forwards',
        slideUp:'slideUp 1s ease-in-out forwards',
        fadeIn2:'fadeIn 0.3s ease-out forwards',
      },
      keyframes: {
        slideLeft: {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '100%': { transform: 'translateX(-200%)', opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(0px)' },
          '100%': { opacity: '1', transform: 'translateY(10pxs)' },
        },
      },
      keyframes:{
        slideUp:{
          '0%':{trnasform: 'trnaslateY(0%)' , opacity:'1'},
          '100%':{transform: 'trnaslateY(-100%)'}
        },
        fadeIn2:{
            '0%':{opacity: '0', transform: 'translateY(20px)'},
            '100%':{opacity: '1', transform: "translateY(0px)"},

        },
      },
      colors: {
        'beige': {
          '50': '#fcf8f3',   // Very light beige
          '100': '#f7e3da',  // Light beige
          '200': '#e9d8cb',  // Neutral beige
          '300': '#d3c2b6',  // Medium beige
          '400': '#c0b0a2',  // Darker beige
        }
      },
      fontFamily: {
        'myFont': ["Allura",'cursive'],
        // Add more custom font families here if needed
      },
      textShadow: {
        'sm': '0 0 5px rgba(255, 255, 255, 0.5)',
        'md': '0 0 10px rgba(255, 255, 255, 0.7)',
        'lg': '0 0 15px rgba(255, 255, 255, 0.8)',
        'xl': '0 0 20px rgba(255, 255, 255, 0.9)',
        '2xl': '0 0 30px rgba(255, 255, 255, 1)',
        'beige-light': '0 0 5px #D4B89C, 0 0 10px #D4B89C, 0 0 15px #D4B89C',
        'beige-md': '0 0 10px #D4B89C, 0 0 20px #D4B89C, 0 0 30px #D4B89C',
        'white-light': '0 0 5px #FFFFFF, 0 0 10px #FFFFFF, 0 0 15px #FFFFFF',
        'white-md': '0 0 10px #FFFFFF, 0 0 20px #FFFFFF, 0 0 30px #FFFFFF',
      },
    },
  },
  plugins: [
    function ({ addUtilities, theme }) {
      const newUtilities = {};
      Object.entries(theme('textShadow')).forEach(([key, value]) => {
        newUtilities[`.text-shadow-${key}`] = {
          textShadow: value,
        };
      });
      addUtilities(newUtilities, ['responsive', 'hover']);
    },
  ],
};