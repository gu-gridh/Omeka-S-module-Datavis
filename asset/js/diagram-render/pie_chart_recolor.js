const recolorPieChart = () => {
    if (!window.d3) return;
    const colors = [
        '#c98b65',
        '#d1e6f6',
        '#6c859e',
        '#004166',
        '#3d4b59',
        '#d1e6f6',
        '#c3a997'
    ];

    const sel = d3.selectAll('.datavis-diagram.pie_chart svg path');
    sel.attr('fill', (d, i) => colors[i % colors.length]);
};

document.addEventListener('DOMContentLoaded', recolorPieChart);

// Re-apply shortly after render
setTimeout(recolorPieChart, 300);
setTimeout(recolorPieChart, 800);