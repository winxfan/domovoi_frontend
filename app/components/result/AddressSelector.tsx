'use client';

import { MenuItem, TextField } from '@mui/material';

type AddressSelectorProps = {
	addresses: { id: string; label: string }[];
	value: string;
	onChange: (id: string) => void;
};

export default function AddressSelector({ addresses, value, onChange }: AddressSelectorProps) {
	return (
		<TextField
			select
			fullWidth
			label="Адрес"
			value={value}
			onChange={(event) => onChange(event.target.value)}
			size="medium"
			sx={{ maxWidth: 520 }}
		>
			{addresses.map((address) => (
				<MenuItem key={address.id} value={address.id}>
					{address.label}
				</MenuItem>
			))}
		</TextField>
	);
}



