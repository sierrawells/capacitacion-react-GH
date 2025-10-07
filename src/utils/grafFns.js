// Importa la librería PapaParse para leer archivos CSV en JavaScript
import Papa from 'papaparse';

// queryCategCSV 
/**
 * Lee y resume un archivo CSV para graficar datos categóricos (ej. barras, barras apiladas para distribución, etc.)
 * @param {Object} params - Parámetros de la función.
 * @param {string} params.csvFilePath - Ruta al archivo CSV (string).
 * @param {string} params.axisCateg - Nombre de la columna para el eje (string, debe existir en el CSV).
 * @param {string} params.colorCateg - OPCIONAL: Nombre de la columna para agrupar por color (string, debe existir en el CSV).
 * @param {string} params.valueCol - Nombre de la columna con los valores a graficar (string, debe existir en el CSV).
 * @param {string} params.countCol - OPCIONAL: Nombre de la columna con los conteos en caso de que valueCol son % (string, debe existir en el CSV).
 * @param {string[]} [params.colorOrder] - OPCIONAL: Orden específico para las categorías de color (opcional).
 * @param {function(Object): boolean} [params.filterFn] - OPCIONAL: Función para filtrar filas (opcional).
 * @returns {Promise<{axisCateg: string[], series: Array<{name: string, data: Array<number|null>}>}>}
 */

export async function queryCategCSV({ 
  csvFilePath, 
  axisCateg, 
  colorCateg = null, 
  valueCol,
  countCol = null,
  filterFn = null,
  colorOrder = null,
}) {
  // Lee el archivo CSV desde la ruta indicada
  const response = await fetch(csvFilePath);
  const csvText = await response.text();

  // Parsea el texto CSV en un "data frame" (arreglo de objetos)
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,           // Usa la primera fila como nombres de columnas
      dynamicTyping: true,    // Convierte números automáticamente
      complete: (results) => {
        let data = results.data; // 'data' es como un data frame en R

        // Filtra los datos si hay condiciones de filtro
        if (filterFn) {
          data = data.filter(filterFn);
        }

        // Obtiene los valores únicos de la columna de eje
        const axisCategList = [...new Set(data.map(row => row[axisCateg]).filter(v => v !== null && v !== undefined))];

        let series;
        if (!colorCateg) {
          // Solo agrupar por axisCateg, sin color
          const seriesData = axisCategList.map(axisName => {
            const row = data.find(r => r[axisCateg] === axisName);
            if (row) {
              if (countCol) {
                return { y: row[valueCol], count: row[countCol] };
              } else {
                return row[valueCol];
              }
            }
            return null;
          });
          series = [{
            name: axisCateg, // El nombre de la serie será el nombre del eje
            data: seriesData
          }];
        } else {
          // Agrupar por axisCateg y colorCateg
          let colorNames = [...new Set(data.map(row => row[colorCateg]).filter(v => v !== null && v !== undefined))];
          // Si colorOrder está definido, úsalo para ordenar colorNames
          if (colorOrder) {
            colorNames = colorOrder.filter(name => colorNames.includes(name));
          }

          series = colorNames.map(colorName => {
            const seriesData = axisCategList.map(axisName => {
              const row = data.find(r => r[axisCateg] === axisName && r[colorCateg] === colorName);
              if (row) {
                if (countCol) {
                  return { y: row[valueCol], count: row[countCol] };
                } else {
                  return row[valueCol];
                }
              }
              return null;
            });
            return {
              name: colorName,
              data: seriesData
            };
          });
        }

        // Devuelve los datos resumidos para graficar
        resolve({ axisCateg: axisCategList, series });
        console.log({ axisCateg: axisCategList, series });
      },
      error: reject
    });
  });
}

// queryNumericCSV
/**
 * Lee y resume un archivo CSV para graficar datos numéricos (ej. fiebres, scatter, etc.)
 * @param {Object} params - Parámetros de la función.
 * @param {string} params.csvFilePath - Ruta al archivo CSV (string).
 * @param {string} params.xValCol - Nombre de la columna para el eje X (string, debe existir en el CSV).
 * @param {string} params.yValCol - Nombre de la columna para el eje Y (string, debe existir en el CSV).
 * @param {string} [params.colorCateg] - OPCIONAL: Nombre de la columna para agrupar por color/series (string, debe existir en el CSV).
 * @param {function(Object): boolean} [params.filterFn] - OPCIONAL: Función para filtrar filas (opcional).
 * @returns {Promise<{xCategories: Array<number|string>, series: Array<{name: string, data: Array<Array<number>>}>}>}
 */
export async function queryNumericCSV({
  csvFilePath,
  xValCol,
  yValCol,
  colorCateg = null,
  filterFn = null,
}) {
  // Lee el archivo CSV desde la ruta indicada
  const response = await fetch(csvFilePath);
  const csvText = await response.text();

  // Parsea el texto CSV en un "data frame" (arreglo de objetos)
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,           // Usa la primera fila como nombres de columnas
      dynamicTyping: true,    // Convierte números automáticamente
      complete: (results) => {
        let data = results.data; // 'data' es como un data frame en R

        // Filtra los datos si hay condiciones de filtro
        if (filterFn) {
          data = data.filter(filterFn);
        }

        // Ordena los datos por la columna xValCol
        data.sort((a, b) => {
          if (a[xValCol] < b[xValCol]) return -1;
          if (a[xValCol] > b[xValCol]) return 1;
          return 0;
        });

        // Obtiene los valores únicos de la columna X (ordenados)
        const xCategories = [...new Set(data.map(row => row[xValCol]).filter(v => v !== null && v !== undefined))];

        let series;
        if (!colorCateg) {
          // Solo una serie, sin agrupación por color
          const seriesData = data.map(row => [row[xValCol], row[yValCol]]);
          series = [{
            name: yValCol, // El nombre de la serie será el nombre de la columna Y
            data: seriesData
          }];
        } else {
          // Agrupar por colorCateg para crear múltiples series
          let colorNames = [...new Set(data.map(row => row[colorCateg]).filter(v => v !== null && v !== undefined))];

          series = colorNames.map(colorName => {
            const filteredData = data.filter(row => row[colorCateg] === colorName);
            const seriesData = filteredData.map(row => [row[xValCol], row[yValCol]]);
            return {
              name: colorName,
              data: seriesData
            };
          });
        }

        // Devuelve los datos resumidos para graficar
        resolve({ xCategories, series });
        console.log({ xCategories, series });
      },
      error: reject
    });
  });
}