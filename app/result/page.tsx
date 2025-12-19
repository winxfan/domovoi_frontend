'use client';

import { useEffect, useMemo, useState } from 'react';
import type { AlertColor } from '@mui/material';
import { Alert, Box, Container, Snackbar, Stack, Typography } from '@mui/material';
import AddressSelector from '@/components/result/AddressSelector';
import ProcessingState from '@/components/result/ProcessingState';
import ResultHero from '@/components/result/ResultHero';
import ServiceSection from '@/components/result/ServiceSection';
import OrganizationsSection from '@/components/result/OrganizationsSection';
import ActionSummary from '@/components/result/ActionSummary';
import MissingDataSection from '@/components/result/MissingDataSection';
import type { AddressResult, ResultMock } from '@/types/result';
import mockData from '../../mock.json';

const typedMock = mockData as ResultMock;

export default function ResultPage() {
	const [selectedAddressId, setSelectedAddressId] = useState<string>(typedMock.addresses[0]?.id ?? '');
	const [isProcessing, setIsProcessing] = useState(typedMock.status === 'processing');
	const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: AlertColor }>({
		open: false,
		message: '',
		severity: 'info',
	});

	const currentAddress: AddressResult | undefined = useMemo(
		() => typedMock.addresses.find((address) => address.id === selectedAddressId) ?? typedMock.addresses[0],
		[selectedAddressId],
	);

	useEffect(() => {
		if (typedMock.status === 'processing') {
			const timer = setTimeout(() => setIsProcessing(false), 900);
			return () => clearTimeout(timer);
		}
		return undefined;
	}, []);

	useEffect(() => {
		if (!selectedAddressId && typedMock.addresses.length) {
			setSelectedAddressId(typedMock.addresses[0].id);
		}
	}, [selectedAddressId]);

	const handleAction = (message: string) => {
		setSnackbar({ open: true, message, severity: 'info' });
	};

	const handleCloseSnackbar = () => setSnackbar((prev) => ({ ...prev, open: false }));

	if (!typedMock.addresses.length) {
		return (
			<Container maxWidth="lg" sx={{ py: 6 }}>
				<Alert severity="warning">Нет данных для отображения результатов.</Alert>
			</Container>
		);
	}

	if (isProcessing) {
		return <ProcessingState message={typedMock.processingMessage} />;
	}

	if (!currentAddress) {
		return (
			<Container maxWidth="lg" sx={{ py: 6 }}>
				<Alert severity="error">Не удалось определить выбранный адрес</Alert>
			</Container>
		);
	}

	return (
		<>
			<Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
				<Stack spacing={4}>
					<Stack spacing={1}>
						<Typography variant="h3" sx={{ fontWeight: 800 }}>
							Результаты проверки квитанций
						</Typography>
						<Typography variant="body1" color="text.secondary">
							Агрегированная аналитика по адресам, услугам и найденным отклонениям.
						</Typography>
						<AddressSelector
							addresses={typedMock.addresses.map((address) => ({ id: address.id, label: address.label }))}
							value={currentAddress.id}
							onChange={setSelectedAddressId}
						/>
					</Stack>

					<ResultHero address={currentAddress} addressesCount={typedMock.addresses.length} />

					<Stack spacing={3}>
						<Typography variant="h5" sx={{ fontWeight: 800 }}>
							Услуги и начисления
						</Typography>
						<Box display="grid" gap={2.5}>
							{currentAddress.services.map((service) => (
								<ServiceSection key={service.key} service={service} />
							))}
						</Box>
					</Stack>

					<OrganizationsSection
						managementCompany={currentAddress.managementCompany}
						resourceSuppliers={currentAddress.resourceSuppliers}
					/>

					<ActionSummary
						overpayment={currentAddress.potentialOverpayment}
						period={currentAddress.period}
						address={currentAddress.label}
						onAction={handleAction}
					/>

					<MissingDataSection items={currentAddress.missingData} />

					<Alert severity="info" variant="outlined" sx={{ borderRadius: 2 }}>
						Данные основаны на открытых источниках (ГИС ЖКХ). Информация носит справочный характер и не является
						юридической консультацией.
					</Alert>
				</Stack>
			</Container>

			<Snackbar
				open={snackbar.open}
				autoHideDuration={3500}
				onClose={handleCloseSnackbar}
				anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
			>
				<Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%', borderRadius: 1 }}>
					{snackbar.message}
				</Alert>
			</Snackbar>
		</>
	);
}