
export interface PipeDiameter {
    mm: number;
    inch: string;
}

export interface DripInput {
    area: number;
    width: number;
    length: number;
    treePlantDistanceX: number;
    treePlantDistanceY: number;
    pointsPerTree: number;
    pointFlow: number;
    waterNeed: number;
    netWaterDepth: number;
    efficiency: number;
    operationHours: number;
    pressureHead: number;
    pumpEfficiency: number;
}

export interface DripResult {
    periodBetweenIrrigations: number;
    irrigationTime: number;
    totalWaterDepth: number;
    systemCapacity: number;
    pumpPower: number;
    mainPipeDiameter: PipeDiameter;
    subMainPipeDiameter: PipeDiameter;
    lateralPipeDiameter: PipeDiameter;
    treesPerLine: number;
    numberOfLines: number;
    totalTrees: number;
    totalDripPoints: number;
    numberOfSections: number;
    sectionFlow: number;
    mainPipeLength: number;
    subMainPipeLength: number;
    lateralPipeLength: number;
    valvesCount: number;
}

export interface SprinklerInput {
    area: number;
    width: number;
    length: number;
    sprinklerRadius: number;
    sprinklerFlow: number;
    waterNeed: number;
    netWaterDepth: number;
    efficiency: number;
    operationHours: number;
    pressureHead: number;
    pumpEfficiency: number;
}

export interface SprinklerResult {
    periodBetweenIrrigations: number;
    irrigationTime: number;
    totalWaterDepth: number;
    systemCapacity: number;
    pumpPower: number;
    mainPipeDiameter: PipeDiameter;
    subMainPipeDiameter: PipeDiameter;
    lateralPipeDiameter: PipeDiameter;
    requiredSprinklersCount: number;
    sprinklersPerLine: number;
    sprinklerLinesCount: number;
    sprinklerSpacing: number;
    numberOfSections: number;
    sprinklersPerSection: number;
    sectionFlow: number;
    mainPipeLength: number;
    subMainPipeLength: number;
    lateralPipeLength: number;
    valvesCount: number;
}
