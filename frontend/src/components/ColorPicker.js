import React from 'react';
import { Box, Typography, TextField, Popover, IconButton } from '@mui/material';
import { ChromePicker } from 'react-color';
import ColorLensIcon from '@mui/icons-material/ColorLens';

export default function ColorPicker({ label, color, onChange, disabled }) {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <Box mb={2}>
      <Typography variant="subtitle2" gutterBottom>
        {label}
      </Typography>
      <Box display="flex" alignItems="center">
        <TextField
          value={color}
          size="small"
          disabled
          sx={{ flexGrow: 1, mr: 1 }}
          InputProps={{
            startAdornment: (
              <Box
                sx={{
                  width: 20,
                  height: 20,
                  backgroundColor: color,
                  border: '1px solid #ccc',
                  mr: 1
                }}
              />
            ),
          }}
        />
        <IconButton 
          onClick={handleClick} 
          disabled={disabled}
          sx={{ 
            border: '1px solid #ddd',
            backgroundColor: color,
            '&:hover': {
              backgroundColor: color,
              opacity: 0.9
            }
          }}
        >
          <ColorLensIcon sx={{ color: '#fff' }} />
        </IconButton>
      </Box>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
      >
        <ChromePicker color={color} onChangeComplete={(color) => onChange(color.hex)} />
      </Popover>
    </Box>
  );
}