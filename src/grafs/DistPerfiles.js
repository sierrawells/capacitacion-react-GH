// Importar módulos
import React, { useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { queryCategCSV } from '../lib/dataFns';
import { themeColors } from '../themeColors';

// Aquí definimos nuestro componente DistPerfiles
const DistPerfiles = () => {
  const [chartData, setChartData] = useState({ axisCateg: [], series: [] });
  
  // Para dropdown (variable):
  const [selectedCateg, setSelectedCateg] = useState('edad');
  // Edad: edad
  // Escolaridad: escolaridad
  // Maternidad & estado conyugal: maternidad_e_con
  // Sector: sector

  // Aquí definimos el orden de los colores
  let selectedColorOrder = null;
  if (selectedCateg === 'edad'){
    selectedColorOrder = ["60 años o más", "50 a 59 años", "40 a 49 años", "30 a 39 años", "21 a 29 años"];
  } 
  if (selectedCateg === 'escolaridad'){
    selectedColorOrder = ["Doctorado", "Maestría", "Licenciatura"];
  }

  // Aquí leemos y procesamos los datos del CSV
  useEffect(() => {
    queryCategCSV({
      csvFilePath: 'csv/perfiles.csv',
      axisCateg: 'group',
      colorCateg: 'categ_name',
      valueCol: 'categ_perc',
      filterFn: row => row.categ_type === selectedCateg && row.def_type === 'ocup',
      colorOrder: selectedColorOrder // Usamos el orden definido arriba
    })
      .then(setChartData)
      .catch(error => {
        console.error('Error fetching or parsing CSV:', error);
      });
  }, [selectedCateg]);

  if (chartData.series.length === 0) {
    return <div>Loading chart data...</div>;
  }

  const options = {
    chart: {
      type: 'bar',
    },
    title: {
      text: 'Distribución de edad',
      align: 'left',
    },
    legend: {
      reversed: true,
      verticalAlign: 'top',
    },
    xAxis: {
      categories: chartData.axisCateg,
      title: {
        text: ''
      },
    },
    yAxis: {
      min: 0,
      max: 100,
      title: {
        text: ''
      },
      labels: {
        format: '{value}%'
      }
    },
    plotOptions: {
      series: {
        stacking: 'normal',
      },
    },
    tooltip: {
      valueSuffix: '%'
    },
    series: chartData.series,
    colors: themeColors
  };

  return (
    <div>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default DistPerfiles;

// done.