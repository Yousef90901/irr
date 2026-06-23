
import { DripInput, DripResult, SprinklerInput, SprinklerResult, PipeDiameter } from '../types';

const STANDARD_DIAMETERS: { mm: number, inch: string }[] = [
    { mm: 32, inch: "1" },
    { mm: 50, inch: "1.5" },
    { mm: 63, inch: "2" },
    { mm: 75, inch: "2.5" },
    { mm: 90, inch: "3" },
    { mm: 110, inch: "4" },
    { mm: 125, inch: "5" },
    { mm: 160, inch: "6" },
    { mm: 200, inch: "8" },
    { mm: 250, inch: "10" },
    { mm: 315, inch: "12" },
];

function getPipeDiameter(flow: number, velocity = 1.5): number {
    // D = 18.8 * √(Q/V)
    return 18.8 * Math.sqrt(flow / velocity);
}

function getClosestPipeDiameter(calculatedDiameter: number): PipeDiameter {
    let closestDiameter = STANDARD_DIAMETERS[0];
    let minDiff = Math.abs(calculatedDiameter - STANDARD_DIAMETERS[0].mm);

    for (let i = 1; i < STANDARD_DIAMETERS.length; i++) {
        const diff = Math.abs(calculatedDiameter - STANDARD_DIAMETERS[i].mm);
        if (diff < minDiff) {
            minDiff = diff;
            closestDiameter = STANDARD_DIAMETERS[i];
        }
    }
    return closestDiameter;
}

function calculatePumpPower(flowRate: number, head: number, pumpEfficiency: number): number {
    // قدرة المضخة بالحصان = (Q × h) / (270 × η)
    const pumpPower = (flowRate * head) / (270 * (pumpEfficiency / 100));
    return pumpPower;
}

export function calculateDripResults(inputs: DripInput): DripResult {
    const {
        area, width, length, treePlantDistanceX, treePlantDistanceY, pointsPerTree, pointFlow,
        waterNeed, netWaterDepth, efficiency, operationHours, pressureHead, pumpEfficiency
    } = inputs;

    const periodBetweenIrrigations = Math.floor(netWaterDepth / waterNeed);
    const irrigationTime = periodBetweenIrrigations * operationHours;
    const totalWaterDepth = netWaterDepth / (efficiency / 100);
    const areaInM2 = area * 4200.83; // 1 Feddan = 4200.83 m²
    const systemCapacity = (totalWaterDepth * areaInM2) / (irrigationTime * 1000);

    const mainPipeDiameterValue = getPipeDiameter(systemCapacity);
    const mainPipeDiameter = getClosestPipeDiameter(mainPipeDiameterValue);

    const subMainFlow = systemCapacity / 2;
    const subMainPipeDiameterValue = getPipeDiameter(subMainFlow);
    const subMainPipeDiameter = getClosestPipeDiameter(subMainPipeDiameterValue);

    const lateralFlow = subMainFlow / 4;
    const lateralPipeDiameterValue = getPipeDiameter(lateralFlow);
    const lateralPipeDiameter = getClosestPipeDiameter(lateralPipeDiameterValue);

    const servicePath = 10;
    const effectiveWidthHalf = (width - servicePath) / 2;
    
    const treesPerLine = Math.floor(effectiveWidthHalf / treePlantDistanceX);
    const numberOfLines = Math.floor(length / treePlantDistanceY);
    const totalTrees = treesPerLine * numberOfLines * 2;

    const treeFlow = pointsPerTree * pointFlow;
    const actualSystemCapacity = systemCapacity * 0.9;
    const maxTreesAtOnce = Math.floor((actualSystemCapacity * 1000) / treeFlow);
    const numberOfSections = Math.ceil(totalTrees / maxTreesAtOnce) || 1;
    const treesPerSection = Math.ceil(totalTrees / numberOfSections);
    const sectionFlow = (treeFlow * treesPerSection) / 1000;

    const mainPipeLength = width;
    const subMainPipeLength = length;
    const lateralPipeLength = effectiveWidthHalf * numberOfLines * 2;
    const valvesCount = numberOfSections;

    const pumpPower = calculatePumpPower(systemCapacity, pressureHead, pumpEfficiency);
    const totalDripPoints = totalTrees * pointsPerTree;

    return {
        periodBetweenIrrigations, irrigationTime, totalWaterDepth, systemCapacity, pumpPower,
        mainPipeDiameter, subMainPipeDiameter, lateralPipeDiameter, treesPerLine,
        numberOfLines, totalTrees, totalDripPoints, numberOfSections, sectionFlow,
        mainPipeLength, subMainPipeLength, lateralPipeLength, valvesCount
    };
}


export function calculateSprinklerResults(inputs: SprinklerInput): SprinklerResult {
    const {
        area, width, length, sprinklerRadius, sprinklerFlow, waterNeed,
        netWaterDepth, efficiency, operationHours, pressureHead, pumpEfficiency
    } = inputs;

    const periodBetweenIrrigations = Math.floor(netWaterDepth / waterNeed);
    const irrigationTime = periodBetweenIrrigations * operationHours;
    const totalWaterDepth = netWaterDepth / (efficiency / 100);
    const areaInM2 = area * 4200.83;
    const systemCapacity = (totalWaterDepth * areaInM2) / (irrigationTime * 1000);

    const mainPipeDiameterValue = getPipeDiameter(systemCapacity);
    const mainPipeDiameter = getClosestPipeDiameter(mainPipeDiameterValue);

    const subMainFlow = systemCapacity / 2;
    const subMainPipeDiameterValue = getPipeDiameter(subMainFlow);
    const subMainPipeDiameter = getClosestPipeDiameter(subMainPipeDiameterValue);

    const lateralFlow = subMainFlow / 4;
    const lateralPipeDiameterValue = getPipeDiameter(lateralFlow);
    const lateralPipeDiameter = getClosestPipeDiameter(lateralPipeDiameterValue);

    const requiredSprinklersCount = Math.floor((systemCapacity / sprinklerFlow) * 0.9);
    const sprinklerSpacing = sprinklerRadius * 2;
    const sprinklersPerLine = Math.floor(width / sprinklerSpacing);
    const sprinklerLinesCount = Math.floor(length / sprinklerSpacing);
    const totalSprinklersInSquare = sprinklersPerLine * sprinklerLinesCount;

    const sprinklerServiceArea = 100 * sprinklerSpacing * sprinklerSpacing;
    const numberOfSections = Math.ceil(areaInM2 / sprinklerServiceArea) || 1;
    const sprinklersPerSection = Math.ceil(totalSprinklersInSquare / numberOfSections);
    const sectionFlow = sprinklerFlow * sprinklersPerSection;

    const mainPipeLength = length;
    const subMainPipeLength = width;
    const lateralPipeLength = width * sprinklerLinesCount;
    const valvesCount = numberOfSections;
    const pumpPower = calculatePumpPower(systemCapacity, pressureHead, pumpEfficiency);

    return {
        periodBetweenIrrigations, irrigationTime, totalWaterDepth, systemCapacity, pumpPower,
        mainPipeDiameter, subMainPipeDiameter, lateralPipeDiameter, requiredSprinklersCount,
        sprinklersPerLine, sprinklerLinesCount, sprinklerSpacing, numberOfSections,
        sprinklersPerSection, sectionFlow, mainPipeLength, subMainPipeLength, lateralPipeLength, valvesCount
    };
}
