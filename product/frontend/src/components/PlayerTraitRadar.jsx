// components/PlayerTraitRadar.jsx
import { Radar } from "react-chartjs-2"
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js"

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
)

export default function PlayerTraitRadar({
  touches = 100,
  shots = 98,
  goals = 99,
  chances = 98,
  duels = 32,
  dribbles = 96,
  title = "Trait comparison vs forwards",
}) {
  const data = {
    labels: [
      "Touches",
      "Shot attempts",
      "Goals",
      "Chances created",
      "Defensive duels won",
      "Dribbles",
    ],
    datasets: [
      {
        label: "Percentile",
        data: [touches, shots, goals, chances, duels, dribbles],
        backgroundColor: "rgba(147, 51, 234, 0.25)", // purple-600/25
        borderColor: "#9333EA",
        pointBackgroundColor: "#9333EA",
        pointBorderColor: "#fff",
        borderWidth: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    scales: {
      r: {
        suggestedMin: 0,
        suggestedMax: 100,
        angleLines: { color: "#374151" },
        grid: { color: "#374151" },
        pointLabels: { color: "#e5e7eb", font: { size: 11 } },
        ticks: { display: false },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: { label: (ctx) => `${ctx.label}: ${ctx.parsed}%` },
      },
    },
  }

  return (
    <div className="p-4 bg-gray-900 rounded-md border border-purple-500">
      <h3 className="text-white text-sm mb-3">{title}</h3>
      <div className="w-72 h-72 mx-auto">
        <Radar data={data} options={options} />
      </div>
    </div>
  )
}
