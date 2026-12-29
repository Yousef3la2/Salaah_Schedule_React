import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import governorates from './governorates';

export default function GovernorateSelector({ selected, onSelect }) {
    const handleCityChange = (event) => {
        onSelect(governorates.find(gov => gov.displayName === event.target.value));
    };

    return (
        <FormControl sx={{ m: 1, minWidth: 250 }} size="small">
            <InputLabel id="governorate-select-label">
                <span style={{ color: "white" }}>المحافظة</span>
            </InputLabel>
            <Select
                labelId="governorate-select-label"
                id="governorate-select"
                value={selected.displayName}
                onChange={handleCityChange}
            >
                {governorates.map((gov) => (
                    <MenuItem key={gov.displayName} value={gov.displayName}>
                        {gov.displayName}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}
