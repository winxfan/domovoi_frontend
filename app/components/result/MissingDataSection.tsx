'use client';

import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import { List, ListItem, ListItemIcon, ListItemText, Paper, Stack, Typography } from '@mui/material';

type MissingDataSectionProps = {
	items: string[];
};

export default function MissingDataSection({ items }: MissingDataSectionProps) {
	if (!items.length) return null;

	return (
		<Paper
			elevation={0}
			sx={{
				borderRadius: 3,
				px: { xs: 2, md: 3 },
				py: 2.5,
				border: '1px solid rgba(255,184,77,0.35)',
				backgroundColor: 'rgba(255,184,77,0.08)',
			}}
		>
			<Stack spacing={1.5}>
				<Typography variant="h6" sx={{ fontWeight: 800 }}>
					Не хватает данных
				</Typography>
				<List dense disablePadding>
					{items.map((item) => (
						<ListItem key={item} disableGutters>
							<ListItemIcon sx={{ minWidth: 36 }}>
								<WarningAmberRoundedIcon color="warning" />
							</ListItemIcon>
							<ListItemText primary={item} />
						</ListItem>
					))}
				</List>
			</Stack>
		</Paper>
	);
}



