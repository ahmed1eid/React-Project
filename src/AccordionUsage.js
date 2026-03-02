import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Switch from '@mui/material/Switch';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import { useState } from 'react';
import './App.css';



export default function AccordionUsage() {
  const [Clicked, setClicked] = useState(false);
  const label = { inputProps: { 'aria-label': 'Switch demo' } };
  return (
    <div>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography component="span">Accordion 1</Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span">Accordion 2</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Switch checked = {Clicked} {...label} onChange={() => setClicked(!Clicked)} />
        </AccordionDetails>
      </Accordion>

      <Collapse in={Clicked} collapsedSize={200}>
        <Box style={{marginTop:"10px"}} bgcolor={"orange"} sx={{ width: '100%', height: `300px` }}>
          Halo World :
        </Box>
      </Collapse>

    </div>
  );
}
