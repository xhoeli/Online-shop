import * as React from 'react';
import { useEffect, useRef } from 'react';
import { Bar as ChartJS } from 'chart.js/auto'
import { Bar } from 'react-chartjs-2';
import { CategoryScale } from 'chart.js';


const BarChart = ({ data }) => {
  // Extracting unique months from data
  const months = [...new Set(data.map(item => { return new Date(item.orderDate).getUTCMonth() }))];
  // Grouping data by month
  const groupedData = months.map(month => ({
    month,
    earned: data.filter(item => { return new Date(item.orderDate).getUTCMonth() === month && item.status === 'earned' }).reduce((acc, curr) => acc + parseInt(curr.amount), 0),
    spent: data.filter(item => { return new Date(item.orderDate).getUTCMonth() === month && item.status === 'spent' }).reduce((acc, curr) => acc + parseInt(curr.amount), 0)
  }));

  const datasets = [
    {
      label: 'Earned',
      backgroundColor: 'rgba(22, 160, 133, 0.7)',
      data: groupedData.map(item => { return item.earned })
    },
    {
      label: 'Spent',
      backgroundColor: 'rgba(207, 0, 15, 0.7)',
      data: groupedData.map(item => { return item.spent })
    }
  ];

  // x-axis labels
  const labels = months.map(month => new Date(0, month).toLocaleString('default', { month: 'long' }));

  const chartData = {
    labels,
    datasets
  };

  const chartRef = useRef(null);

  useEffect(() => {
    // Ensure chart is destroyed when component unmounts
    return () => {
      if (chartRef.current) {
        chartRef.current.chartInstance.destroy();
      }
    };
  }, []);

  useEffect(() => {
    if (chartRef.current) {
      const chartInstance = chartRef.current.chartInstance;
      // If chart is already created, update the data
      chartInstance.data.labels = data.labels;
      chartInstance.data.datasets = data.datasets;
      chartInstance.update();
    }
  }, [data]);

  return (
    <React.Fragment>
      <div>
      <h2>Spending and Earnings in {(new Date()).getFullYear()}</h2>
        <Bar
          data={chartData}
          options={{
            scales: {
              xAxes: [{
                stacked: true,
                scaleLabel: {
                  display: true,
                  labelString: 'Month'
                },
              }],
              yAxes: [{
                stacked: true,
                scaleLabel: {
                  display: true,
                  labelString: 'Total Amount'
                }
              }]
            }
          }}
        />
      </div>
    </React.Fragment>
  );
};

export default BarChart;
