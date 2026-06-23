
import { SprinklerInput, SprinklerResult } from '../types';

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
    drawLegendItem(legendY + spacing * 0.5, '#ff3333', 'خط رئيسي', 5);
    // Sub-main Pipe
    drawLegendItem(legendY + spacing * 1.5, '#4444ff', 'خط تحت رئيسي', 4);
    // Lateral Pipe
    drawLegendItem(legendY + spacing * 2.5, '#00aa00', 'خط فرعي', 1);
    
    // Sprinkler
    const sprinklerY = legendY + spacing * 3.5;
    ctx.fillStyle = '#0088ff';
    ctx.beginPath();
    ctx.arc(legendX + 10 / scale, sprinklerY, 4 / scale, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillText('رشاش', legendX + textOffset, sprinklerY + 5 / scale);
    
    // Valve
    const valveY = legendY + spacing * 4.5;
    ctx.fillStyle = '#cc0000';
    ctx.beginPath();
    ctx.arc(legendX + 10 / scale, valveY, 6 / scale, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillText('محبس', legendX + textOffset, valveY + 5 / scale);

    ctx.restore();
}

export function drawSprinklerIrrigationSystem(
    ctx: CanvasRenderingContext2D,
    inputs: SprinklerInput,
    results: SprinklerResult,
    canvasScale: number
) {
    const { width, length } = inputs;
    const { sprinklerSpacing, numberOfSections, sprinklersPerLine, sprinklerLinesCount } = results;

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

    // Main pipe
    ctx.strokeStyle = '#ff3333';
    ctx.lineWidth = 5 / scale;
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, length);
    ctx.stroke();

    // Sub-main pipes, laterals, and sprinklers
    ctx.strokeStyle = '#4444ff'; // Sub-main color
    ctx.lineWidth = 4 / scale;
    
    const lateralColor = '#00aa00';
    const sprinklerColor = '#0088ff';
    const sprinklerRadius = 4 / scale;

    const subMainSpacing = length / (sprinklerLinesCount > 0 ? sprinklerLinesCount : 1);
    
    for (let i = 0; i < sprinklerLinesCount; i++) {
        const y = (i + 0.5) * subMainSpacing;
        
        // Sub-main pipe
        ctx.strokeStyle = '#4444ff';
        ctx.lineWidth = 4/scale;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();

        // Lateral pipes from sub-main
        ctx.strokeStyle = lateralColor;
        ctx.lineWidth = 1/scale;
        for (let j = 0; j < sprinklersPerLine; j++) {
            const x = (j + 0.5) * sprinklerSpacing;
            
            // This visualization assumes laterals run perpendicular to sub-mains.
            // For simplicity, we draw sprinklers directly on the sub-mains.
             ctx.fillStyle = sprinklerColor;
             ctx.beginPath();
             ctx.arc(x, y, sprinklerRadius, 0, 2 * Math.PI);
             ctx.fill();

            // Sprinkler coverage area
            ctx.strokeStyle = 'rgba(0, 136, 255, 0.2)';
            ctx.beginPath();
            ctx.arc(x, y, sprinklerSpacing / 2, 0, 2 * Math.PI);
            ctx.stroke();
        }
    }
    
    // Valves
    ctx.fillStyle = '#cc0000';
    const valveRadius = 8 / scale;
    const sectionsPerRow = Math.ceil(Math.sqrt(numberOfSections));
    const sectionsPerCol = Math.ceil(numberOfSections / sectionsPerRow);
    const sectionWidth = width / sectionsPerRow;
    const sectionHeight = length / sectionsPerCol;

    for (let row = 0; row < sectionsPerCol; row++) {
        for (let col = 0; col < sectionsPerRow; col++) {
            const valveX = (col + 0.5) * sectionWidth;
            const valveY = (row + 0.5) * sectionHeight;
            ctx.beginPath();
            ctx.arc(valveX, valveY, valveRadius, 0, 2 * Math.PI);
            ctx.fill();
        }
    }

    drawLegend(ctx, scale);
}
