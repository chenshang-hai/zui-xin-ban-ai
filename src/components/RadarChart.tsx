import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS, RadialLinearScale, PointElement, LineElement,
  Filler, Tooltip, Legend
} from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

interface Props {
  skills: string[];
}

export function RadarChart({ skills }: Props) {
  if (skills.length === 0) {
    return <div className="flex items-center justify-center h-full text-sm text-gray-400">暂无技能数据</div>;
  }

  const labels = skills.slice(0, 8);
  const data = {
    labels,
    datasets: [{
      label: '技能掌握度',
      data: labels.map(() => Math.floor(Math.random() * 30) + 60), // simulated scores
      backgroundColor: 'rgba(59, 130, 246, 0.15)',
      borderColor: 'rgba(59, 130, 246, 0.8)',
      borderWidth: 2,
      pointBackgroundColor: 'rgba(59, 130, 246, 1)',
      pointBorderColor: '#fff',
      pointHoverRadius: 6,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        beginAtZero: false,
        min: 30,
        max: 100,
        ticks: { stepSize: 15, font: { size: 10 }, backdropColor: 'transparent' },
        pointLabels: { font: { size: 11, weight: 500 as const } },
        grid: { color: 'rgba(0,0,0,0.06)' },
      },
    },
    plugins: { legend: { display: false } },
  };

  return <Radar data={data} options={options} />;
}
