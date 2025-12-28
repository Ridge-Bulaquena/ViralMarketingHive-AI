
import { useState, useEffect } from 'react';

export const useGrowthData = () => {
  const [data, setData] = useState({
    reach: 1284000,
    leads: 4832,
    efficiency: 95,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        ...prev,
        reach: prev.reach + Math.floor(Math.random() * 100),
        leads: prev.leads + (Math.random() > 0.8 ? 1 : 0),
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return data;
};
