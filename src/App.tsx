import { useEffect, useState } from 'react'
import { Container, Box, Typography } from '@mui/material';
import { getTemperature } from './api'
import { ValueChart } from './components';


interface ITemperature {
  value: number;
  ts: string;
}

function App() {
  const [temperature, setTemperature] = useState<ITemperature[]>([]);
  const getDate = async () => {
    try {
      const res = await getTemperature();
      setTemperature(res)
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => {
    getDate();
  }, [])

  const data = temperature.filter(t => t.value > 0).map(item => ({
    value: item.value,
    time: new Date(item.ts).toLocaleTimeString(),
  }));

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Temperature
        </Typography>

        <ValueChart data={data} />
      </Box>
    </Container>
  )
}

export default App
