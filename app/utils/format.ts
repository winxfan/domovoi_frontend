export const formatCurrency = (
	value: number,
	options?: {
		minimumFractionDigits?: number;
		maximumFractionDigits?: number;
	},
) => {
	const formatter = new Intl.NumberFormat('ru-RU', {
		minimumFractionDigits: options?.minimumFractionDigits ?? 0,
		maximumFractionDigits: options?.maximumFractionDigits ?? 0,
	});

	return `${formatter.format(value)} ₽`;
};



