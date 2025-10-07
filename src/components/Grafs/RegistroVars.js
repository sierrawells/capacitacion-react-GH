// Importar módulos
import React, { useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { queryCategCSV } from '../../utils/grafFns';
import { themeColors } from '../../utils/grafColors';

// Aquí definimos nuestro componente RegistroVars
const RegistroVars = () => {
  const [chartData, setChartData] = useState({ axisCateg: [], series: [] });

  // Aquí leemos y procesamos los datos del CSV
  useEffect(() => {
    queryCategCSV({
      csvFilePath: 'csv/registro_vars.csv',
      axisCateg: 'var_desc',
      valueCol: 'perc_reported',
    })
      .then(setChartData)
      .catch(error => {
        console.error('Error fetching or parsing CSV:', error);
      });
  }, []);

  if (chartData.series.length === 0) {
    return <div>Loading chart data...</div>;
  }

  const options = {
    chart: {
      type: 'bar',
    },
    title: {
      text: 'Porcentaje de variables con algún valor reportado en el RNPDNO',
      align: 'left',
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
    colors: themeColors,
    // Sort the series in descending order by value
    plotOptions: {
        series: {
            dataSorting: {
                enabled: true,
                sortKey: 'y' // Sort by the 'y' value
            }
        }
    }
  };

  return (
    <div>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default RegistroVars;