import type { Config } from 'tailwindcss'

const config: Config = {
    darkMode: 'class',
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#e6f7f9',
                    100: '#cceff3',
                    200: '#99dfe7',
                    300: '#66cfdb',
                    400: '#33bfcf',
                    500: '#00AFC3', // Main teal/cyan
                    600: '#008c9c',
                    700: '#006975',
                    800: '#00464e',
                    900: '#002327',
                },
                secondary: {
                    50: '#e6eef5',
                    100: '#ccdcea',
                    200: '#99b9d5',
                    300: '#6697c0',
                    400: '#3374ab',
                    500: '#0A2647', // Navy blue
                    600: '#081e39',
                    700: '#06172b',
                    800: '#040f1c',
                    900: '#02080e',
                },
                accent: {
                    50: '#fef3e6',
                    100: '#fde7cc',
                    200: '#fbcf99',
                    300: '#f9b766',
                    400: '#f79f33',
                    500: '#F58720', // Orange accent
                    600: '#c46c1a',
                    700: '#935113',
                    800: '#62360d',
                    900: '#311b06',
                },
                success: '#10B981',
                warning: '#F59E0B',
                error: '#EF4444',
                background: '#FFFFFF',
                surface: '#F8FAFC',
                muted: '#64748B',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                heading: ['Poppins', 'system-ui', 'sans-serif'],
            },
            fontSize: {
                'display-lg': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
                'display': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
                'display-sm': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
                'headline-lg': ['2.5rem', { lineHeight: '1.2' }],
                'headline': ['2rem', { lineHeight: '1.3' }],
                'headline-sm': ['1.75rem', { lineHeight: '1.3' }],
                'title-lg': ['1.375rem', { lineHeight: '1.4' }],
                'title': ['1.125rem', { lineHeight: '1.4' }],
                'body-lg': ['1.125rem', { lineHeight: '1.6' }],
                'body': ['1rem', { lineHeight: '1.6' }],
                'body-sm': ['0.875rem', { lineHeight: '1.5' }],
                'caption': ['0.75rem', { lineHeight: '1.4' }],
            },
            spacing: {
                '18': '4.5rem',
                '22': '5.5rem',
                '30': '7.5rem',
            },
            borderRadius: {
                '4xl': '2rem',
                '5xl': '2.5rem',
            },
            boxShadow: {
                'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
                'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 30px -5px rgba(0, 0, 0, 0.04)',
                'strong': '0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 20px 50px -15px rgba(0, 0, 0, 0.1)',
                'glow': '0 0 40px rgba(0, 175, 195, 0.3)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'slide-up': 'slideUp 0.5s ease-out',
                'slide-down': 'slideDown 0.5s ease-out',
                'fade-in': 'fadeIn 0.5s ease-out',
                'scale-in': 'scaleIn 0.3s ease-out',
                'count-up': 'countUp 2s ease-out forwards',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideDown: {
                    '0%': { transform: 'translateY(-20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                scaleIn: {
                    '0%': { transform: 'scale(0.9)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
                'hero-pattern': 'url("/images/hero-pattern.svg")',
            },
        },
        screens: {
            'xs': '375px',
            'sm': '600px',   // Mobile breakpoint
            'md': '960px',   // Tablet breakpoint
            'lg': '1280px',  // Desktop breakpoint
            'xl': '1440px',
            '2xl': '1920px',
        },
    },
    plugins: [],
}
export default config
