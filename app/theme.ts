import { createTheme } from '@mui/material/styles';

// Медицинская hi-tech цветовая палитра
const colors = {
	// Основные
	softBlue: '#90D8FF', // Мягкий голубой - фон
	deepBlue: '#355CFF', // Насыщенный синий - глубина
	neonPurple: '#7B6BFF', // Фиолетово-синий неон - акцент технологичности
	darkIndigo: '#2E2E65', // Тёмный индиго - контрастные блоки
	
	// Акценты
	azure: '#2CE7FF', // Лазурный - элементы подсветки
	limeGreen: '#6BFF8A', // Салатовый - позитивные показатели
	coral: '#FF8F8F', // Нежный коралловый - отклонения
};

export const theme = createTheme({
	palette: {
		primary: {
			light: colors.softBlue,
			main: colors.neonPurple, // Фиолетово-синий неон - основной акцент
			dark: colors.deepBlue,
			contrastText: '#FFFFFF',
		},
		secondary: {
			light: '#B8F0FF',
			main: colors.azure, // Лазурный - подсветка
			dark: colors.deepBlue,
			contrastText: colors.darkIndigo,
		},
		success: {
			light: '#D4FFE0',
			main: colors.limeGreen, // Салатовый - позитивные показатели
			dark: '#4DD96B',
			contrastText: '#0E2D1C',
		},
		error: {
			light: '#FFE0E0',
			main: colors.coral, // Нежный коралловый - отклонения
			dark: '#FF6B6B',
			contrastText: '#FFFFFF',
		},
		warning: {
			light: '#FFF4E0',
			main: '#FFB84D',
			dark: '#FF9500',
			contrastText: colors.darkIndigo,
		},
		background: {
			paper: 'rgba(255, 255, 255, 0.7)', // Полупрозрачный для glassmorphism
		},
		text: {
			primary: colors.darkIndigo, // Тёмный индиго - основной текст
			secondary: '#6A6A8C',
		},
	},
	typography: {
		fontFamily: `'Roboto', 'Helvetica', 'Arial', 'sans-serif'`,
		h1: { fontSize: '48px', fontWeight: 700, color: colors.darkIndigo },
		h2: { fontSize: '32px', fontWeight: 700, color: colors.darkIndigo },
		body1: { fontSize: '18px', lineHeight: 1.5, color: colors.darkIndigo },
		button: { textTransform: 'none', fontWeight: 600, fontSize: '16px' },
	},
	shape: { borderRadius: 20 },
	components: {
		MuiButton: {
			styleOverrides: {
				root: {
					borderRadius: 16,
					padding: '12px 24px',
					boxShadow: `0 4px 20px rgba(123, 107, 255, 0.3)`, // Мягкое свечение
					transition: 'all 0.3s ease',
					'&:hover': {
						boxShadow: `0 6px 30px rgba(123, 107, 255, 0.5)`, // Усиленное свечение при наведении
						transform: 'translateY(-2px)',
					},
					'&.MuiButton-contained': {
						background: `linear-gradient(135deg, ${colors.softBlue} 0%, ${colors.neonPurple} 100%)`,
						'&:hover': {
							background: `linear-gradient(135deg, ${colors.azure} 0%, ${colors.deepBlue} 100%)`,
						},
					},
				},
			},
		},
		MuiTextField: {
			styleOverrides: {
				root: {
					'& .MuiOutlinedInput-root': {
						borderRadius: 16,
						backgroundColor: 'rgba(255, 255, 255, 0.8)', // Glassmorphism
						backdropFilter: 'blur(10px)',
						transition: 'all 0.3s ease',
						'&:hover': {
							boxShadow: `0 0 0 2px rgba(123, 107, 255, 0.2)`,
						},
						'&.Mui-focused': {
							boxShadow: `0 0 0 3px rgba(123, 107, 255, 0.3)`,
						},
					},
				},
			},
		},
		MuiPaper: {
			styleOverrides: {
				root: {
					borderRadius: 24, // Увеличенное закругление для мягкости
					background: 'rgba(255, 255, 255, 0.7)', // Glassmorphism эффект
					backdropFilter: 'blur(10px)',
					boxShadow: `0 8px 32px rgba(46, 46, 101, 0.1)`, // Мягкая тень
					border: '1px solid rgba(255, 255, 255, 0.3)',
					transition: 'all 0.3s ease',
					'&:hover': {
						boxShadow: `0 12px 40px rgba(46, 46, 101, 0.15)`,
					},
				},
			},
		},
		MuiCard: {
			styleOverrides: {
				root: {
					borderRadius: 24,
					background: 'rgba(255, 255, 255, 0.7)',
					backdropFilter: 'blur(10px)',
					boxShadow: `0 8px 32px rgba(46, 46, 101, 0.1)`,
					border: '1px solid rgba(255, 255, 255, 0.3)',
				},
			},
		},
		MuiChip: {
			styleOverrides: {
				root: {
					borderRadius: 16,
					backdropFilter: 'blur(10px)',
				},
			},
		},
	},
});

// Экспорт цветов для использования в компонентах
export const themeColors = colors;

// Градиенты для использования в компонентах
export const gradients = {
	blueToPurple: `linear-gradient(135deg, ${colors.softBlue} 0%, ${colors.neonPurple} 100%)`,
	azureToBlue: `linear-gradient(135deg, ${colors.azure} 0%, ${colors.deepBlue} 100%)`,
	blueToWhite: `linear-gradient(180deg, ${colors.softBlue} 0%, #FFFFFF 100%)`,
};



