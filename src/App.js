import React, { useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import Papa from 'papaparse';

const App = () => {
// Crea un objeto vacío para almacenar los datos de la gráfica (chartData)
// y una función para actualizarlos más adeltante (setChartData)
  const [chartData, setChartData] = useState({ categories: [], series: [] });

  useEffect(() => {
    // Ruta al archivo CSV desde el directorio "public"
    const csvFilePath = 'csv/perfiles.csv';

    // Lee el archivo CSV y lo parsea
    fetch(csvFilePath)
      .then(response => response.text()) // Lee el contenido del archivo CSV como texto
      .then(csvText => {
        // Parsea el contenido CSV usando PapaParse
        Papa.parse(csvText, {
          header: true, // Indica que la primera fila contiene los nombres de las columnas
          dynamicTyping: true, // Convierte automáticamente los valores numéricos
          complete: (results) => {
            // Filtra los datos para obtener solo las filas relevantes
            // y guarda el resultado en el objeto "data"
            const data = results.data.filter(row =>
              row.categ_type === 'edad' &&
              row.def_type === 'ocup'
            );

            // Crea un vector con los nombres únicos de la variable "group" de data 
            const categories = [...new Set(data.map(row => row.group))];

            // Crea un vector con los nombres únicos de la variable "categ_name" de data
            const seriesNames = [...new Set(data.map(row => row.categ_name))];
            // Invierte el orden de las categorías de edad
            seriesNames.reverse();
            
            // Para cada categoría de edad, crea un objeto con su nombre y los "perc" correspondientes
            // para cada valor de group ("Mujeres abogadas", "Hombres abogados", etc.)
            const series = seriesNames.map(ageGroup => {
            const seriesData = categories.map(groupName => {
                const row = data.find(r => r.group === groupName && r.categ_name === ageGroup);
                return row ? row.categ_perc : null;
            });

            return {
                name: ageGroup,
                data: seriesData
            };
            });

            setChartData({ categories: categories, series: series });

          },
        });
      })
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
      text: 'Distribución de edad',
    },
    legend: {
        reversed: true,
        verticalAlign: 'top',
    },
    xAxis: {
      categories: chartData.categories,
    },
    yAxis: {
      min: 0,
      max: 100,
      title : {
        text: ''
      },
      labels: {
          format: '{value}%',
      },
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
  };

  return (
    <div>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default App;

// done.
