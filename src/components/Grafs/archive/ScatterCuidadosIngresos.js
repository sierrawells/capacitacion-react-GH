import React, { useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { queryNumericCSV } from '../../utils/grafFns';
import { themeColors } from '../../utils/grafColors';

const ScatterCuidadosIngresos = () => {
  const [chartData, setChartData] = useState({ xCategories: [], series: [] });

  useEffect(() => {
    queryNumericCSV({
      csvFilePath: 'csv/cuidados_ingresos.csv',
      xValCol: 'cuidados_thrs',
      yValCol: 'ingocup',
      // No colorCateg for single series scatter plot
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
      type: 'scatter'
    },
    title: {
      text: 'Relación entre horas de cuidados no numeradas e ingresos',
      align: 'left',
    },
    subtitle: {
      text: 'Cada punto representa una observación',
      align: 'left',
    },
    xAxis: {
      title: {
        text: 'Horas de cuidados semanales'
      },
      min: 0,
      max: 100
    },
    yAxis: {
      title: {
        text: 'Ingresos mensuales (pesos)'
      },
      min: 0,
      max: 100000
    },
    legend: {
      enabled: false // No se requiere una leyenda
    },
    plotOptions: {
      scatter: {
        marker: {
          radius: 5,
          states: {
            hover: {
              enabled: true,
            }
          }
        },
        tooltip: {
          headerFormat: '<b>Observación</b><br>',
          pointFormat: '{point.x} hrs de cuidado, ${point.y:,.0f} pesos'
        }
      }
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

export default ScatterCuidadosIngresos;
