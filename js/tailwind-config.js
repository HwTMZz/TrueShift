// Tailwind CDN theme: fonts and color palette
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          sans: ['Prompt', 'Inter', 'sans-serif'],
        },
        colors: {
          slatebg: '#F8FAFC',
          ink: '#0F172A',
          sky:{50:'#E6F3FF',100:'#CCE7FF',200:'#99CFFF',300:'#66B8FF',400:'#33A0FF',500:'#0088FF',600:'#0088FF',700:'#0070D6',900:'#00386B'},
          brand: {
            50: '#ECFEFF',
            100: '#CFFAFE',
            500: '#06B6D4',
            600: '#0891B2',
            700: '#0E7490',
          }
        }
      }
    }
  };
