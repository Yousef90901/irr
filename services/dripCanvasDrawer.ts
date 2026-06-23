
import { DripInput, DripResult } from '../types';

function drawLegend(ctx: CanvasRenderingContext2D, scale: number) {
    const legendX = 10 / scale;
    const legendY = 10 / scale;
    const spacing = 20 / scale;
    const itemHeight = 15 / scale;
    const boxWidth = 130 / scale;
    const boxHeight = (spacing * 5) + (itemHeight * 1.5);
    const textOffset = 25 / scale;
    const lineLength = 20 / scale;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.lineWidth = 1;
    ctx.fillRect(legendX - 5, legendY - 5, boxWidth, boxHeight);
    ctx.strokeRect(legendX - 5, legendY - 5, boxWidth, boxHeight);

    ctx.fillStyle = '#000';
    ctx.font = `${12 / scale}px Arial`;

    const drawLegendItem = (y: number, color: string, text: string, lineWidth: number) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth / scale;
        ctx.beginPath();
        ctx.moveTo(legendX, y);
        ctx.lineTo(legendX + lineLength, y);
        ctx.stroke();
        ctx.fillText(text, legendX + textOffset, y + 5 / scale);
    };

    // Main Pipe
    drawLegendItem(legendY + spacing * 0.5, '#ff3333', 'خط رئيسي', 3);
    // Sub-main Pipe
    drawLegendItem(legendY + spacing * 1.5, '#4444ff', 'خط تحت رئيسي', 2);
    // Lateral Pipe
    drawLegendItem(legendY + spacing * 2.5, '#00aa00', 'خط فرعي', 1);

    // Tree
    const treeY = legendY + spacing * 3.5;
    ctx.fillStyle = '#228B22';
    ctx.beginPath();
    ctx.arc(legendX + 10 / scale, treeY, 5 / scale, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillText('شجرة', legendX + textOffset, treeY + 5 / scale);

    // Valve
    const valveY = legendY + spacing * 4.5;
    ctx.fillStyle = '#cc0000';
    ctx.beginPath();
    ctx.arc(legendX + 10 / scale, valveY, 6 / scale, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillText('محبس', legendX + textOffset, valveY + 5 / scale);

    ctx.restore();
}

export function drawDripIrrigationSystem(
    ctx: CanvasRenderingContext2D,
    inputs: DripInput,
    results: DripResult,
    canvasScale: number
) {
    const { width, length, treePlantDistanceX, treePlantDistanceY } = inputs;
    const { treesPerLine, numberOfLines, numberOfSections } = results;
    const servicePath = 10;

    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    const margin = 50;
    const canvasWidth = ctx.canvas.width - 2 * margin;
    const canvasHeight = ctx.canvas.height - 2 * margin;

    const scaleX = canvasWidth / width;
    const scaleY = canvasHeight / length;
    const scale = Math.min(scaleX, scaleY) * canvasScale;

    ctx.translate(ctx.canvas.width / 2, ctx.canvas.height / 2);
    ctx.scale(scale, scale);
    ctx.translate(-width / 2, -length / 2);

    // Land plot
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2 / scale;
    ctx.strokeRect(0, 0, width, length);

    // Service path
    ctx.fillStyle = 'rgba(200, 200, 200, 0.5)';
    ctx.fillRect(0, length / 2 - servicePath / 2, width, servicePath);
    
    // Main pipe
    ctx.strokeStyle = '#ff3333';
    ctx.lineWidth = 5 / scale;
    ctx.beginPath();
    ctx.moveTo(0, length / 2);
    ctx.lineTo(width, length / 2);
    ctx.stroke();

    const effectiveWidthHalf = (width - servicePath) / 2;

    // Sub-main pipes (from center)
    ctx.strokeStyle = '#4444ff';
    ctx.lineWidth = 4 / scale;
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, length);
    ctx.stroke();

    // Lateral pipes and trees
    ctx.strokeStyle = '#00aa00';
    ctx.lineWidth = 1 / scale;
    ctx.fillStyle = '#228B22'; // Tree color
    const treeRadius = Math.min(treePlantDistanceX, treePlantDistanceY) * 0.25;

    for (let i = 0; i < numberOfLines; i++) {
        const y = (i + 0.5) * treePlantDistanceY;
        
        // Left side laterals
        ctx.beginPath();
        ctx.moveTo(width / 2, y);
        ctx.lineTo(servicePath / 2, y);
        ctx.stroke();

        for (let j = 0; j < treesPerLine; j++) {
            const x = width / 2 - (j + 1) * treePlantDistanceX;
            if (x > servicePath / 2) {
                ctx.beginPath();
                ctx.arc(x, y, treeRadius, 0, 2 * Math.PI);
                ctx.fill();
            }
        }
        
        // Right side laterals
        ctx.beginPath();
        ctx.moveTo(width / 2, y);
        ctx.lineTo(width - servicePath / 2, y);
        ctx.stroke();

        for (let j = 0; j < treesPerLine; j++) {
            const x = width / 2 + (j + 1) * treePlantDistanceX;
             if (x < width - servicePath / 2) {
                ctx.beginPath();
                ctx.arc(x, y, treeRadius, 0, 2 * Math.PI);
                ctx.fill();
             }
        }
    }

    // Valves
    ctx.fillStyle = '#cc0000';
    const valveRadius = 8 / scale;
    const sectionHeight = length / numberOfSections;
    for (let i = 0; i < numberOfSections; i++) {
        const valveY = (i + 0.5) * sectionHeight;
        ctx.beginPath();
        ctx.arc(width / 2, valveY, valveRadius, 0, 2 * Math.PI);
        ctx.fill();
    }

    drawLegend(ctx, scale);
}
