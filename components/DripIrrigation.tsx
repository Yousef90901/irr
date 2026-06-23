import React, { useState, useRef, useEffect, useCallback } from 'react';
import { DripInput, DripResult } from '../types';
import { calculateDripResults } from '../services/calculationService';
import { drawDripIrrigationSystem } from '../services/dripCanvasDrawer';
import InputControl from './common/InputControl';
import ResultCard from './common/ResultCard';
import ResultItem from './common/ResultItem';

const DripIrrigation: React.FC = () => {
    const [inputs, setInputs] = useState<DripInput>({
        area: 40,
        width: 350,
        length: 480,
        treePlantDistanceX: 3,
        treePlantDistanceY: 5,
        pointsPerTree: 2,
        pointFlow: 8,
        waterNeed: 10,
        netWaterDepth: 22,
        efficiency: 90,
        operationHours: 20,
        pressureHead: 30,
        pumpEfficiency: 75,
    });
    const [results, setResults] = useState<DripResult | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [canvasScale, setCanvasScale] = useState(1);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setInputs(prev => ({ ...prev, [id]: parseFloat(value) || 0 }));
    };
    
    const validateForm = useCallback(() => {
        const newErrors: Record<string, string> = {};
        Object.entries(inputs).forEach(([key, value]) => {
            // FIX: Check if value is a number before comparison, as Object.entries returns value as 'unknown'.
            if (typeof value === 'number' && value <= 0) {
                newErrors[key] = 'الرجاء إدخال قيمة صحيحة أكبر من صفر';
            }
        });

        if (inputs.efficiency < 0 || inputs.efficiency > 100) {
            newErrors.efficiency = 'الرجاء إدخال قيمة بين 0 و 100';
        }
        if (inputs.operationHours < 1 || inputs.operationHours > 24) {
            newErrors.operationHours = 'الرجاء إدخال قيمة بين 1 و 24';
        }
        if (inputs.pumpEfficiency < 0 || inputs.pumpEfficiency > 100) {
            newErrors.pumpEfficiency = 'الرجاء إدخال قيمة بين 0 و 100';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }, [inputs]);

    const handleCalculate = () => {
        if (validateForm()) {
            const calculated = calculateDripResults(inputs);
            setResults(calculated);
        } else {
            setResults(null);
        }
    };

    useEffect(() => {
        if (results && canvasRef.current) {
            const ctx = canvasRef.current.getContext('2d');
            if (ctx) {
                drawDripIrrigationSystem(ctx, inputs, results, canvasScale);
            }
        }
    }, [results, inputs, canvasScale]);
    
    const zoom = (factor: number) => setCanvasScale(prev => Math.max(0.2, prev + factor));
    const resetZoom = () => setCanvasScale(1);

    return (
        <div>
            <div className="card bg-white p-6 rounded-lg shadow-lg">
                <h4 className="text-2xl font-bold text-green-700 mb-4">إدخال البيانات - نظام الري بالتنقيط</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    <InputControl id="area" label="المساحة" unit="فدان" value={inputs.area} onChange={handleInputChange} error={errors.area} />
                    <InputControl id="width" label="العرض" unit="متر" value={inputs.width} onChange={handleInputChange} error={errors.width} />
                    <InputControl id="length" label="الطول" unit="متر" value={inputs.length} onChange={handleInputChange} error={errors.length} />
                    <InputControl id="treePlantDistanceX" label="المسافة بين الأشجار" unit="متر" value={inputs.treePlantDistanceX} onChange={handleInputChange} error={errors.treePlantDistanceX} />
                    <InputControl id="treePlantDistanceY" label="المسافة بين الصفوف" unit="متر" value={inputs.treePlantDistanceY} onChange={handleInputChange} error={errors.treePlantDistanceY} />
                    <InputControl id="pointsPerTree" label="عدد النقاطات لكل شجرة" value={inputs.pointsPerTree} onChange={handleInputChange} error={errors.pointsPerTree} />
                    <InputControl id="pointFlow" label="تصرف النقاطة الواحدة" unit="لتر/ساعة" value={inputs.pointFlow} onChange={handleInputChange} error={errors.pointFlow} />
                    <InputControl id="waterNeed" label="أقصى احتياج مائي يومي" unit="ملم/يوم" value={inputs.waterNeed} onChange={handleInputChange} error={errors.waterNeed} />
                    <InputControl id="netWaterDepth" label="عمق الماء الصافي" unit="ملم" value={inputs.netWaterDepth} onChange={handleInputChange} error={errors.netWaterDepth} />
                    <InputControl id="efficiency" label="كفاءة الري" unit="%" value={inputs.efficiency} onChange={handleInputChange} error={errors.efficiency} min={0} max={100} />
                    <InputControl id="operationHours" label="عدد ساعات التشغيل اليومية" unit="ساعة/يوم" value={inputs.operationHours} onChange={handleInputChange} error={errors.operationHours} min={1} max={24}/>
                    <InputControl id="pressureHead" label="الضاغط الكلي للمضخة" unit="متر" value={inputs.pressureHead} onChange={handleInputChange} error={errors.pressureHead} />
                    <InputControl id="pumpEfficiency" label="كفاءة المضخة" unit="%" value={inputs.pumpEfficiency} onChange={handleInputChange} error={errors.pumpEfficiency} min={0} max={100} />
                </div>
                <div className="text-center mt-6">
                    <button onClick={handleCalculate} className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-green-700 transition-colors duration-300 shadow-md">
                        <i className="fas fa-calculator ml-2"></i> حساب تصميم نظام الري بالتنقيط
                    </button>
                </div>
            </div>

            {results && (
                <div className="mt-8 animate-fade-in">
                    <div className="my-8 border-t border-dashed border-green-600"></div>
                    <h3 className="bg-green-600 text-white p-4 rounded-lg mb-6 text-center text-2xl font-bold shadow-md">
                        <i className="fas fa-clipboard-list ml-2"></i> نتائج الحساب - نظام الري بالتنقيط
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ResultCard title="الحسابات الأساسية">
                            <ResultItem label="الفترة بين الريات:" value={`${results.periodBetweenIrrigations} يوم`} />
                            <ResultItem label="زمن الري:" value={`${results.irrigationTime} ساعة`} />
                            <ResultItem label="عمق الماء الإجمالي:" value={`${results.totalWaterDepth.toFixed(2)} ملم`} />
                            <ResultItem label="سعة النظام المطلوبة:" value={`${results.systemCapacity.toFixed(3)} م3/ساعة`} />
                            <ResultItem label="قدرة المضخة المطلوبة:" value={`${results.pumpPower.toFixed(2)} حصان`} />
                        </ResultCard>
                        <ResultCard title="أقطار المواسير">
                            <ResultItem label="قطر المواسير الرئيسية:" value={`${results.mainPipeDiameter.mm} ملم (${results.mainPipeDiameter.inch} بوصة)`} />
                            <ResultItem label="قطر المواسير تحت الرئيسية:" value={`${results.subMainPipeDiameter.mm} ملم (${results.subMainPipeDiameter.inch} بوصة)`} />
                            <ResultItem label="قطر المواسير الفرعية:" value={`${results.lateralPipeDiameter.mm} ملم (${results.lateralPipeDiameter.inch} بوصة)`} />
                        </ResultCard>
                        <ResultCard title="توزيع الأشجار والنقاطات">
                             <ResultItem label="عدد الأشجار في الخط:" value={`${results.treesPerLine} شجرة`} />
                             <ResultItem label="عدد الصفوف:" value={`${results.numberOfLines} صف`} />
                             <ResultItem label="إجمالي عدد الأشجار:" value={`${results.totalTrees} شجرة`} />
                             <ResultItem label="إجمالي عدد النقاطات:" value={`${results.totalDripPoints} نقطة`} />
                        </ResultCard>
                        <ResultCard title="تقسيم الحوش وتصرف الحوشة">
                            <ResultItem label="عدد الحوش:" value={`${results.numberOfSections} حوشة`} />
                            <ResultItem label="تصرف الحوشة الواحدة:" value={`${results.sectionFlow.toFixed(3)} م3/ساعة`} />
                        </ResultCard>
                        <ResultCard title="أطوال المواسير والمحابس" fullWidth={true}>
                             <ResultItem label={`طول المواسير الرئيسية (${results.mainPipeDiameter.inch} بوصة):`} value={`${results.mainPipeLength.toFixed(0)} متر`} />
                             <ResultItem label={`طول المواسير تحت الرئيسية (${results.subMainPipeDiameter.inch} بوصة):`} value={`${results.subMainPipeLength.toFixed(0)} متر`} />
                             <ResultItem label={`طول المواسير الفرعية (${results.lateralPipeDiameter.inch} بوصة):`} value={`${results.lateralPipeLength.toFixed(0)} متر`} />
                             <ResultItem label="عدد المحابس:" value={`${results.valvesCount} محبس`} />
                        </ResultCard>
                    </div>

                    <div className="mt-8 card bg-white p-4 sm:p-6 rounded-lg shadow-lg">
                        <h4 className="text-2xl font-bold text-green-700 mb-4 text-center">رسم كروكي لشبكة الري بالتنقيط</h4>
                         <div className="flex justify-center items-center gap-2 mb-4">
                            <button onClick={() => zoom(0.2)} className="btn-sm bg-green-100 text-green-700 hover:bg-green-200 py-1 px-3 rounded"><i className="fas fa-search-plus ml-1"></i> تكبير</button>
                            <button onClick={() => zoom(-0.2)} className="btn-sm bg-green-100 text-green-700 hover:bg-green-200 py-1 px-3 rounded"><i className="fas fa-search-minus ml-1"></i> تصغير</button>
                            <button onClick={resetZoom} className="btn-sm bg-green-100 text-green-700 hover:bg-green-200 py-1 px-3 rounded"><i className="fas fa-sync-alt ml-1"></i> إعادة ضبط</button>
                        </div>
                        <div className="w-full overflow-auto border-2 border-green-600 bg-white rounded-lg">
                            <canvas ref={canvasRef} width="1000" height="800"></canvas>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DripIrrigation;