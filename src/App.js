import React, { useState } from 'react';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement } from 'chart.js';
import { Send, Upload, Download, Brain, BarChart3, PieChart, TrendingUp } from 'lucide-react';
import './App.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement);

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [chartData, setChartData] = useState(null);
  const [chartType, setChartType] = useState('bar');
  const [insights, setInsights] = useState('');

  // Sample data for demo
  const sampleChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Sales 2024',
        data: [65, 59, 80, 81, 56, 55],
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  // Handle user input
  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    setMessages([...messages, { text: input, sender: 'user' }]);
    setLoading(true);

    // Simulate AI processing
    setTimeout(() => {
      // Generate chart based on input
      let newChartData = { ...sampleChartData };
      
      if (input.toLowerCase().includes('profit') || input.toLowerCase().includes('loss')) {
        newChartData.datasets[0].label = 'Profit/Loss';
        newChartData.datasets[0].data = [45, 59, 38, 71, 56, 62];
      } else if (input.toLowerCase().includes('revenue')) {
        newChartData.datasets[0].label = 'Revenue (in ₹)';
        newChartData.datasets[0].data = [45000, 59000, 80000, 81000, 56000, 55000];
      } else if (input.toLowerCase().includes('user') || input.toLowerCase().includes('customer')) {
        newChartData.datasets[0].label = 'New Users';
        newChartData.datasets[0].data = [120, 150, 180, 220, 260, 310];
      }

      setChartData(newChartData);
      
      // Generate AI insights
      const aiInsights = generateInsights(input, newChartData);
      setInsights(aiInsights);

      // Add AI response
      setMessages([...messages, 
        { text: input, sender: 'user' },
        { text: "Here's your visualization! I've analyzed the data and added insights below.", sender: 'ai' }
      ]);

      setLoading(false);
      setInput('');
    }, 2000);
  };

  // Generate AI insights
  const generateInsights = (query, data) => {
    const values = data.datasets[0].data;
    const max = Math.max(...values);
    const min = Math.min(...values);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const trend = values[values.length - 1] > values[0] ? 'upward' : 'downward';

    return `📊 **Data Analysis:**
    
• Highest value: ${max} in ${data.labels[values.indexOf(max)]}
• Lowest value: ${min} in ${data.labels[values.indexOf(min)]}
• Average: ${avg.toFixed(2)}
• Overall trend: ${trend} trend detected
• Growth rate: ${(((values[values.length - 1] - values[0]) / values[0]) * 100).toFixed(1)}%

💡 **Recommendations:**
${trend === 'upward' 
  ? '• Continue current strategy as growth is positive\n• Consider investing more in marketing'
  : '• Review current strategy for improvements\n• Analyze competitor activities'
}
• Focus on ${data.labels[values.indexOf(max)]} strategies
• Prepare for seasonal variations`;
  };

  // Chart components based on type
  const renderChart = () => {
    if (!chartData) return null;

    const options = {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: true, text: 'Data Visualization' },
      },
    };

    switch(chartType) {
      case 'bar':
        return <Bar data={chartData} options={options} />;
      case 'line':
        return <Line data={chartData} options={options} />;
      case 'pie':
        return <Pie data={chartData} options={options} />;
      default:
        return <Bar data={chartData} options={options} />;
    }
  };

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Simulate file processing
      setLoading(true);
      setTimeout(() => {
        setChartData(sampleChartData);
        setInsights("📁 File uploaded successfully! I've analyzed the data and created a visualization based on the first few columns.");
        setLoading(false);
      }, 1500);
    }
  };

  // Export chart as PNG
  const exportChart = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = 'chart.png';
      a.click();
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <h1>
            <Brain className="icon" />
            AI Data Visualizer
            <span className="badge">GPT-4</span>
          </h1>
          <p>Just describe your data in plain English - I'll visualize it for you!</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container main">
        <div className="split-layout">
          {/* Left Side - Chat */}
          <div className="chat-section glass">
            <div className="chat-header">
              <h2>Chat with AI</h2>
              <p>Describe what you want to visualize</p>
            </div>

            <div className="chat-messages">
              {messages.map((msg, idx) => (
                <div key={idx} className={`message ${msg.sender}`}>
                  {msg.text}
                </div>
              ))}
              {loading && (
                <div className="message ai">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}
            </div>

            <div className="chat-input">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., Show me sales trend for last 6 months"
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend} disabled={loading}>
                <Send />
              </button>
            </div>

            <div className="examples">
              <p>Try these:</p>
              <button onClick={() => setInput("Compare quarterly profit for 2024")}>
                📊 Profit comparison
              </button>
              <button onClick={() => setInput("Show user growth trend")}>
                📈 User growth
              </button>
              <button onClick={() => setInput("Revenue breakdown by product")}>
                🥧 Revenue pie chart
              </button>
            </div>
          </div>

          {/* Right Side - Visualization */}
          <div className="viz-section">
            {/* Upload Area */}
            <div className="upload-card glass">
              <label className="upload-btn">
                <Upload />
                Upload CSV/Excel
                <input 
                  type="file" 
                  accept=".csv,.xlsx,.xls"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
              </label>
              <p>or drag & drop your data file</p>
            </div>

            {/* Chart Type Selector */}
            {chartData && (
              <div className="chart-controls glass">
                <button 
                  className={chartType === 'bar' ? 'active' : ''}
                  onClick={() => setChartType('bar')}
                >
                  <BarChart3 /> Bar
                </button>
                <button 
                  className={chartType === 'line' ? 'active' : ''}
                  onClick={() => setChartType('line')}
                >
                  <TrendingUp /> Line
                </button>
                <button 
                  className={chartType === 'pie' ? 'active' : ''}
                  onClick={() => setChartType('pie')}
                >
                  <PieChart /> Pie
                </button>
                <button onClick={exportChart} className="export-btn">
                  <Download /> Export
                </button>
              </div>
            )}

            {/* Chart Display */}
            <div className="chart-container glass">
              {chartData ? (
                renderChart()
              ) : (
                <div className="no-data">
                  <BarChart3 className="no-data-icon" />
                  <h3>No data to visualize</h3>
                  <p>Ask AI something or upload a file to get started</p>
                </div>
              )}
            </div>

            {/* AI Insights */}
            {insights && (
              <div className="insights-card glass">
                <h3>
                  <Brain />
                  AI Insights
                </h3>
                <div className="insights-content">
                  {insights.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;