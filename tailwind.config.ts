import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

export default {
	content: ['./src/**/*.tsx'],
	theme: {
		fontFamily: {
			montserrat: ['var(--font-montserrat), sans-serif'],
			roboto: ['var(--font-roboto), sans-serif'],
		},
		colors: {
			transparent: 'transparent',
			white: '#fff',
			black: '#000',
		},
		lineHeight: {
			sm: '1.3',
			md: '1.6',
			lg: '1.8',
			xl: '2.1',
		},
		zIndex: {
			0: '0',
			1: '1',
			2: '2',
			3: '3',
		},
		keyframes: {
			fade: {
				from: { opacity: '0' },
				to: { opacity: '1' },
			},
			spin: {
				from: { transform: 'rotate(0deg)' },
				to: { transform: 'rotate(-1turn)' },
			},
			scroll: {
				from: { transform: 'translateX(0)' },
				to: { transform: 'translateX(-100%)' },
			},
			pulseGreen: {
				'0%': {
					transform: 'scale(.95)',
					boxShadow: '0 0 #4fbb4e',
				},
				'70%': {
					transform: 'scale(1)',
					boxShadow: '0 0 0 10px rgba(0, 0, 0, 0)',
				},
				'100%': {
					transform: 'scale(.95)',
					boxShadow: '0 0 rgba(0, 0, 0, 0)',
				},
			},
			pulseRed: {
				'0%': {
					transform: 'scale(.95)',
					boxShadow: '0 0 #f41a37',
				},
				'70%': {
					transform: 'scale(1)',
					boxShadow: '0 0 0 10px rgba(0, 0, 0, 0)',
				},
				'100%': {
					transform: 'scale(.95)',
					boxShadow: '0 0 rgba(0, 0, 0, 0)',
				},
			},
			slideFromTop: {
				from: { transform: 'translateY(-100%)' },
				to: { transform: 'translateY(0)' },
			},
			slideFromBottom: {
				from: { transform: 'translateY(100%)' },
				to: { transform: 'translateY(0)' },
			},
			slideFromRight: {
				from: { transform: 'translateX(100%)' },
				to: { transform: 'translateX(0)' },
			},
			slideFromLeft: {
				from: { transform: 'translateX(-100%)' },
				to: { transform: 'translateX(0)' },
			},
		},
		animation: {
			fade: 'fade 250ms ease-in-out forwards',
			spin: 'spin 1.1s linear infinite',
			scroll: 'scroll 30s linear infinite',
			pulseGreen: 'pulseGreen 2s linear infinite',
			pulseRed: 'pulseRed 2s linear infinite',
			slideFromTop: 'slideFromTop 300ms ease-in-out forwards',
			slideFromBottom: 'slideFromBottom 300ms ease-in-out forwards',
			slideFromLeft: 'slideFromLeft 300ms ease-in-out forwards',
			slideFromRight: 'slideFromRight 300ms ease-in-out forwards',
		},
		extend: {
			transitionTimingFunction: {
				DEFAULT: 'ease-out',
			},
			transitionDuration: {
				DEFAULT: '250ms',
			},
		},
	},
	plugins: [
		plugin(
			({
				addComponents,
				theme,
				addUtilities,
			}: {
				addUtilities: Function
				addComponents: Function
				theme: Function
			}) => {
				addComponents({
					'.button-dark': {
						whiteSpace: 'nowrap',
						textTransform: 'uppercase',
						fontFamily: theme('fontFamily.montserrat'),
						fontWeight: '700',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						borderRadius: '9999px',
						backgroundColor: '#000',
						color: '#fff',
						transition: 'background-color 250ms ease-out, color 250ms ease-out',

						'&:hover': {
							backgroundColor: '#1b1b1b',
						},
					},

					'.button-light': {
						whiteSpace: 'nowrap',
						textTransform: 'uppercase',
						fontFamily: theme('fontFamily.montserrat'),
						fontWeight: '700',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						borderRadius: '9999px',
						backgroundColor: '#fff',
						color: '#121212',
						transition: 'background-color 250ms ease-out, color 250ms ease-out',

						'&:hover': {
							backgroundColor: '#f3f3f3',
						},
					},

					'.button-gray': {
						minWidth: 'fit',
						whiteSpace: 'nowrap',
						textTransform: 'uppercase',
						fontFamily: theme('fontFamily.montserrat'),
						fontWeight: '700',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						borderRadius: '9999px',
						backgroundColor: '#f5f5f5',
						color: '#121212',
						transition: 'background-color 250ms ease-out, color 250ms ease-out',

						'&:hover': {
							backgroundColor: '#000',
							color: '#fff',
						},
					},

					'.button-outline-dark': {
						whiteSpace: 'nowrap',
						textTransform: 'uppercase',
						fontFamily: theme('fontFamily.montserrat'),
						fontWeight: '700',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						borderRadius: '9999px',
						borderColor: '#000',
						backgroundColor: 'transparent',
						color: '#121212',
						transition: 'background-color 250ms ease-out, color 250ms ease-out',

						'&:hover': {
							backgroundColor: '#000',
							color: '#fff',
						},
					},

					'.button-outline-light': {
						whiteSpace: 'nowrap',
						textTransform: 'uppercase',
						fontFamily: theme('fontFamily.montserrat'),
						fontWeight: '700',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						borderRadius: '9999px',
						borderColor: '#fff',
						backgroundColor: 'transparent',
						color: '#fff',
						transition: 'background-color 250ms ease-out, color 250ms ease-out',

						'&:hover': {
							backgroundColor: '#fff',
							color: '#121212',
						},
					},
				})

				addUtilities({
					'.scrollbar': {
						'&::-webkit-scrollbar': {
							width: '4px',
						},

						'&::-webkit-scrollbar-track': {
							backgroundColor: '#fefefe',
						},

						'&::-webkit-scrollbar-thumb': {
							backgroundColor: '#000',
							borderRadius: '9999px',
						},
					},

					'.black-overlay': {
						width: '100%',
						height: '100%',
						position: 'absolute',
						top: '0',
						bottom: '0',
						left: '0',
						right: '0',
						zIndex: '-1',
						background:
							'linear-gradient(0deg, rgba(0, 0, 0, 0) 80%, #000 100%), linear-gradient(90deg, rgba(0, 0, 0, 0) 70%, rgba(0, 0, 0, 1) 100%), linear-gradient(180deg, rgba(0, 0, 0, 0) 80%, #000 100%), linear-gradient(270deg, rgba(0, 0, 0, 0) 70%, rgba(0, 0, 0, 1) 100%);',
					},

					'.file-like-bg': {
						width: '100%',
						height: '100%',
						position: 'absolute',
						top: '0',
						bottom: '0',
						left: '0',
						right: '0',
						objectPosition: 'center',
						objectFit: 'cover',
						pointerEvents: 'none',
					},

					'.text-ellipsis': {
						maxWidth: '100%',
						display: 'block',
						overflow: 'hidden',
						whiteSpace: 'nowrap',
					},
				})
			}
		),
	],
} satisfies Config
