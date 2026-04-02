import Chart from 'react-apexcharts';

const Cryptochart = ({ pair = "LTC/BTC" }) => {
    const series = [{
        data: [
            { x: new Date('2016-01-01').getTime(), y: [52, 55, 51, 54] },
            { x: new Date('2016-04-01').getTime(), y: [54, 58, 53, 57] },
            { x: new Date('2016-07-01').getTime(), y: [57, 53, 50, 52] },
            { x: new Date('2016-10-01').getTime(), y: [52, 55, 48, 50] },
            { x: new Date('2017-01-01').getTime(), y: [50, 62, 50, 60] },
            { x: new Date('2017-04-01').getTime(), y: [60, 61, 55, 58] },
            { x: new Date('2017-07-01').getTime(), y: [58, 63, 57, 61] },
            { x: new Date('2017-10-01').getTime(), y: [61, 65, 59, 63] },
            { x: new Date('2018-01-01').getTime(), y: [63, 61, 58, 59] },
            { x: new Date('2018-04-01').getTime(), y: [59, 62, 55, 57] },
            { x: new Date('2018-07-01').getTime(), y: [57, 64, 56, 62] },
        ]
    }];

    const options = {
        chart: {
            type: 'candlestick',
            height: 350,
            toolbar: {
                show: true,
                tools: {
                    download: false,
                    selection: true,
                    zoom: true,
                    zoomin: true,
                    zoomout: true,
                    pan: true,
                    reset: true,
                },
            },
            background: 'transparent',
        },
        theme: { mode: 'dark' },
        xaxis: {
            type: 'datetime',
            labels: { style: { colors: '#94a3b8' } },
            axisBorder: { show: false },
            axisTicks: { show: false },
        },
        yaxis: {
            tooltip: { enabled: true },
            labels: { style: { colors: '#94a3b8' } },
        },
        grid: {
            borderColor: '#334155',
            strokeDashArray: 0,
            xaxis: { lines: { show: false } },
            yaxis: { lines: { show: true } },
        },
        plotOptions: {
            candlestick: {
                colors: {
                    upward: '#10b981', 
                    downward: '#ef4444'
                },
                wick: { useFillColor: true }
            }
        }
    };

    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-white text-lg">{pair}</h3>
                <div className="flex bg-[#24303f] rounded p-1 gap-1">
                    {['1m', '5m', '30m', '1h', '1d'].map((time) => (
                        <button
                            key={time}
                            className={`px-3 py-1 text-xs rounded transition ${time === '5m' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
                        >
                            {time}
                        </button>
                    ))}
                </div>
            </div>

            <div className="h-[350px]">
                <Chart options={options} series={series} type="candlestick" height="100%" />
            </div>
        </div>
    );
};

export default Cryptochart;