import React, { useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { queryCategCSV } from '../../utils/grafFns';
import { themeColors } from '../../utils/grafColors';

const DistStatus = () => {
  const [statusData, setChartData] = useState({ axisCateg: [], series: [] });

  useEffect(() => {
    queryCategCSV({
      csvFilePath: 'csv/status.csv',
      axisCateg: 'sexo',
      colorCateg: 'status',
      valueCol: 'perc',
      countCol: 'n',
    })
      .then(setChartData)
      .catch(error => {
        console.error('Error fetching or parsing CSV:', error);
      });
  }, []);

  if (statusData.series.length === 0) {
    return <div>Loading chart data...</div>;
  }

  const options = {
    chart: {
      type: 'bar',
    },
    title: {
      text: 'Distribución de status de personas desaparecidas',
      align: 'left',
    },
    subtitle: {
        text: 'Por sexo',
        align: 'left',
        },
    legend: {
      reversed: true,
      verticalAlign: 'top',
    },
    xAxis: {
      categories: statusData.axisCateg,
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
      pointFormat: '{series.name}: <b>{point.y}%</b> ({point.count} personas)<br/>'
    },
    series: statusData.series,
    colors: themeColors
  };

  return (
    <div>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default DistStatus;

// done.