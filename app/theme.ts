import { createTheme } from '@mui/material/styles';

const colors = {
	// Основные
	softGreen: '#6FCF97',      // Основной брендовый зелёный
	deepGreen: '#219653',      // Акцент / действия
	mintGreen: '#EAF7EF',      // Фоновые заливки
	darkGreen: '#1B5E20',      // Текст / контраст

	// Нейтральные
	softGray: '#F5F7F9',
	mediumGray: '#E0E0E0',
	textPrimary: '#1F2937',
	textSecondary: '#6B7280',

	// Статусы
	success: '#27AE60',
	warning: '#F2C94C',
	error: '#EB5757',
	info: '#2F80ED',

	// Chip palette (мягкие)
	chipGreen: '#EAF7EF',
	chipYellow: '#FFF8E1',
	chipRed: '#FDECEC',
	chipBlue: '#EAF2FD',
};



export const theme = createTheme({
	palette: {
		primary: {
			main: colors.deepGreen,
			light: colors.softGreen,
			dark: colors.darkGreen,
			contrastText: '#FFFFFF',
		},
		secondary: {
			main: colors.info,
			light: colors.chipBlue,
			contrastText: '#FFFFFF',
		},
		success: {
			main: colors.success,
			light: colors.chipGreen,
			contrastText: colors.darkGreen,
		},
		warning: {
			main: colors.warning,
			light: colors.chipYellow,
			contrastText: '#7A5E00',
		},
		error: {
			main: colors.error,
			light: colors.chipRed,
			contrastText: '#7A1C1C',
		},
		background: {
			default: colors.softGray,
			paper: '#FFFFFF',
		},
		text: {
			primary: colors.textPrimary,
			secondary: colors.textSecondary,
		},
	},
	typography: {
		fontFamily: `'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif`,
		h1: { fontSize: '40px', fontWeight: 700 },
		h2: { fontSize: '28px', fontWeight: 700 },
		h3: { fontSize: '22px', fontWeight: 600 },
		body1: { fontSize: '16px', lineHeight: 1.6 },
		button: { textTransform: 'none', fontWeight: 600 },
	},
	shape: {
		borderRadius: 14,
	},
	components: {
		// Кнопки
		MuiButton: {
			styleOverrides: {
				root: {
					borderRadius: 12,
					padding: '10px 20px',
					boxShadow: 'none',
					'&:hover': {
						boxShadow: '0 4px 12px rgba(33, 150, 83, 0.25)',
					},
				},
				containedPrimary: {
					backgroundColor: colors.deepGreen,
					'&:hover': {
						backgroundColor: '#1E874B',
					},
				},
			},
		},

		// Карточки
		MuiCard: {
			styleOverrides: {
				root: {
					borderRadius: 16,
					boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
					border: `1px solid ${colors.mediumGray}`,
				},
			},
		},

		// Paper
		MuiPaper: {
			styleOverrides: {
				root: {
					borderRadius: 16,
					boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
				},
			},
		},

		// Chip — мягкие палитровые цвета
		MuiChip: {
			styleOverrides: {
				root: {
					borderRadius: 10,
					fontWeight: 500,
				},
				colorSuccess: {
					backgroundColor: colors.chipGreen,
					color: colors.darkGreen,
				},
				colorWarning: {
					backgroundColor: colors.chipYellow,
					borderColor: colors.chipYellow,
					color: '#7A5E00',
				},
				colorError: {
					backgroundColor: colors.chipRed,
					borderColor: colors.chipRed,
					color: '#7A1C1C',
				},
				colorInfo: {
					backgroundColor: colors.chipBlue,
					borderColor: colors.chipBlue,
					color: '#1E3A8A',
				},
			},
		},

		// TextField
		MuiTextField: {
			styleOverrides: {
				root: {
					'& .MuiOutlinedInput-root': {
						borderRadius: 12,
						backgroundColor: '#FFFFFF',
					},
				},
			},
		},
	},
});


