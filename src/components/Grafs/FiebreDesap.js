import React, { useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { queryNumericCSV } from '../../utils/grafFns';
import { themeColors } from '../../utils/grafColors';

const FiebreDesap = () => {
  const [chartData, setChartData] = useState({ xVal: [], series: [] });

  useEffect(() => {
    queryNumericCSV({
      csvFilePath: 'csv/desap_anual.csv',
      xValCol: 'year',
      yValCol: 'n',
      colorCateg: 'sexo'
    })
      .then(setChartData)
      .catch(error => {
        console.error('Error fetching or parsing CSV:', error);
      });
      console.log('chartData inside useEffect:', chartData);
  }, []);

  if (chartData.series.length === 0) {
    return <div>Loading chart data...</div>;
  }

  const options = {
    chart: {
      type: 'line',
    },
    title: {
      text: 'Personas desaparecidas por año',
      align: 'left',
    },
    xAxis: {
    // Para gráficas numéricas, Highcharts automáticamente detecta el eje x
    // (el primer valor de cada par en data: [[x1, y1], [x2, y2], ...])
      title: {
        text: 'Años'
      },
    },
    yAxis: {
      // Para gráficas numéricas, Highcharts automáticamente detecta el eje y
      // (el segundo valor de cada par en data: [[x1, y1], [x2, y2], ...])
      title: {
        text: 'Número de personas'
      },
      labels: {
        // Formatear las etiquetas del eje dividiendo entre 1000 y agregando "mil"
        formatter: function() {
          return (this.value / 1000) + ' mil';
        }
      }
    },
    tooltip: {
      valueSuffix: ' personas'
    },
    series: chartData.series,
    colors: themeColors,
    plotOptions: {
      series: {
        marker: {
          symbol: 'circle'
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

export default FiebreDesap;