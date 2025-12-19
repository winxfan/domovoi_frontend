'use client';

import { Grid, Paper, Stack, Typography, Chip } from '@mui/material';
import type { OrganizationCard } from '@/types/result';

type OrganizationsSectionProps = {
	managementCompany: OrganizationCard;
	resourceSuppliers: OrganizationCard[];
};

const renderCard = (org: OrganizationCard) => (
	<Paper
		elevation={0}
		sx={{
			px: 2.5,
			py: 2,
			borderRadius: 3,
			border: '1px solid rgba(46,46,101,0.08)',
			height: '100%',
			backgroundColor: 'rgba(255,255,255,0.92)',
		}}
	>
		<Stack spacing={0.75}>
			<Typography variant="h6" sx={{ fontWeight: 800 }}>
				{org.name}
			</Typography>
			<Typography variant="body2" color="text.secondary">
				{org.role ?? org.resourceType ?? 'Организация'}
			</Typography>
			<Typography variant="body2" color="text.secondary">
				Регион: {org.region ?? '—'}
			</Typography>
			{org.inn ? (
				<Typography variant="body2" color="text.secondary">
					ИНН: {org.inn}
				</Typography>
			) : null}
			{org.ogrn ? (
				<Typography variant="body2" color="text.secondary">
					ОГРН: {org.ogrn}
				</Typography>
			) : null}
			{org.contacts ? (
				<Typography variant="body2" color="text.secondary">
					Контакты: {org.contacts}
				</Typography>
			) : null}
			<Chip label={org.status} color="info" variant="outlined" sx={{ alignSelf: 'flex-start' }} />
			{org.comment ? (
				<Typography variant="caption" color="text.secondary">
					{org.comment}
				</Typography>
			) : null}
		</Stack>
	</Paper>
);

export default function OrganizationsSection({ managementCompany, resourceSuppliers }: OrganizationsSectionProps) {
	return (
		<Stack spacing={2.5}>
			<Typography variant="h5" sx={{ fontWeight: 800 }}>
				Организации
			</Typography>
			<Typography variant="body1" color="text.secondary">
				Управляющая организация и ресурсоснабжающие компании, найденные в открытых реестрах.
			</Typography>

			<Stack spacing={1}>
				<Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
					Управляющая организация
				</Typography>
				{renderCard(managementCompany)}
			</Stack>

			<Stack spacing={1}>
				<Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
					Ресурсоснабжающие организации
				</Typography>
				<Grid container spacing={2}>
					{resourceSuppliers.map((org) => (
						<Grid item xs={12} sm={6} md={4} key={`${org.name}-${org.resourceType ?? org.region ?? 'org'}`}>
							{renderCard(org)}
						</Grid>
					))}
				</Grid>
			</Stack>
		</Stack>
	);
}

