'use client';

import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { Play, RotateCcw, Sparkles } from 'lucide-react';
import type { DiceMaterialPreset, DiceType } from '@/lib/dice-geometry';

const DiceScene = dynamic(() => import('./DiceScene'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-105 md:h-125 rounded-2xl border border-stroke bg-bg flex items-center justify-center">
            <div className="text-center space-y-3">
                <div className="w-8 h-8 border-2 border-neon-green/30 border-t-neon-green rounded-full animate-spin mx-auto" />
                <p className="text-xs font-mono text-text-secondary uppercase tracking-[0.2em]">
                    Inicializando motor Three.js PBR...
                </p>
            </div>
        </div>
    ),
});

const DICE_TYPES: { id: DiceType; label: string; geometryName: string }[] = [
    { id: 'd4', label: 'd4', geometryName: 'Tetraedro' },
    { id: 'd6', label: 'd6', geometryName: 'Cubo' },
    { id: 'd8', label: 'd8', geometryName: 'Octaedro' },
    { id: 'd10', label: 'd10', geometryName: 'Trapezoedro' },
    { id: 'd12', label: 'd12', geometryName: 'Dodecaedro' },
    { id: 'd20', label: 'd20', geometryName: 'Icosaedro' },
    { id: 'd100', label: 'd100', geometryName: 'Percentil' },
];

const MATERIAL_PRESETS: {
    id: DiceMaterialPreset;
    label: string;
    swatch: string;
    spec: string;
}[] = [
    {
        id: 'obsidian',
        label: 'Obsidian Plum',
        swatch: 'bg-[#231030] border-neon-green/70',
        spec: 'Clearcoat · Iridescência',
    },
    {
        id: 'crimson-glass',
        label: 'Crimson Glass',
        swatch: 'bg-[#5a0b1a] border-crimson/80',
        spec: 'Transmission · IOR 1.52',
    },
    {
        id: 'titanium',
        label: 'Brushed Titanium',
        swatch: 'bg-[#383343] border-white/50',
        spec: 'Metalness · Anisotropia',
    },
];

interface RollEntry {
    id: number;
    dice: DiceType;
    result: number;
    isCrit: boolean;
    isFumble: boolean;
}

export default function DiceRoller() {
    const [throwTrigger, setThrowTrigger] = useState(0);
    const [lastResult, setLastResult] = useState<{
        value: number;
        isCrit: boolean;
        isFumble: boolean;
    } | null>(null);
    const [history, setHistory] = useState<RollEntry[]>([]);
    const [selectedDice, setSelectedDice] = useState<DiceType>('d20');
    const [materialPreset, setMaterialPreset] = useState<DiceMaterialPreset>('obsidian');
    const [rolling, setRolling] = useState(false);
    const [muted, setMuted] = useState(false);

    const handleResult = useCallback(
        (value: number, isCrit: boolean, isFumble: boolean) => {
            setLastResult({ value, isCrit, isFumble });
            setRolling(false);
            setHistory((prev) => [
                {
                    id: Date.now(),
                    dice: selectedDice,
                    result: value,
                    isCrit,
                    isFumble,
                },
                ...prev.slice(0, 15),
            ]);
        },
        [selectedDice]
    );

    const handleRoll = useCallback(() => {
        if (rolling) return;
        setRolling(true);
        setLastResult(null);
        setThrowTrigger((prev) => prev + 1);
    }, [rolling]);

    const handleSelectDice = useCallback(
        (type: DiceType) => {
            if (rolling) return;
            setSelectedDice(type);
            setLastResult(null);
        },
        [rolling]
    );

    const activeDiceInfo = DICE_TYPES.find((d) => d.id === selectedDice);

    return (
        <div className="space-y-6">
            {/* 3D Three.js PBR Canvas */}
            <DiceScene
                diceType={selectedDice}
                materialPreset={materialPreset}
                throwTrigger={throwTrigger}
                muted={muted}
                onToggleMute={() => setMuted((prev) => !prev)}
                onResult={handleResult}
                onClickRoll={handleRoll}
            />

            {/* Control Deck */}
            <div className="rounded-2xl border border-stroke bg-surface/90 p-5 md:p-6 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    {/* Polyhedron Selector */}
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-text-secondary">
                                Poliedro
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neon-green">
                                · {activeDiceInfo?.geometryName}
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {DICE_TYPES.map((d) => {
                                const active = selectedDice === d.id;
                                return (
                                    <button
                                        key={d.id}
                                        type="button"
                                        disabled={rolling}
                                        onClick={() => handleSelectDice(d.id)}
                                        className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors duration-150 cursor-pointer disabled:opacity-50 ${
                                            active
                                                ? 'bg-plum-elevated text-neon-green border border-neon-green shadow-[0_0_14px_rgba(57,255,20,0.22)]'
                                                : 'bg-bg/70 text-text-secondary border border-stroke hover:text-white hover:border-white/25'
                                        }`}
                                    >
                                        {d.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* PBR Material Selector */}
                    <div className="space-y-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-text-secondary block">
                            Material PBR (MeshPhysicalMaterial)
                        </span>
                        <div className="flex flex-wrap gap-2">
                            {MATERIAL_PRESETS.map((m) => {
                                const active = materialPreset === m.id;
                                return (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => setMaterialPreset(m.id)}
                                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono transition-colors duration-150 cursor-pointer ${
                                            active
                                                ? 'bg-plum-elevated text-white border border-neon-green/80'
                                                : 'bg-bg/70 text-text-secondary border border-stroke hover:text-white hover:border-white/25'
                                        }`}
                                        title={m.spec}
                                    >
                                        <span
                                            className={`w-2.5 h-2.5 rounded-full border ${m.swatch}`}
                                        />
                                        {m.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Roll CTA + Result Readout */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-stroke">
                    <button
                        type="button"
                        onClick={handleRoll}
                        disabled={rolling}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl bg-crimson hover:bg-[#ff1622] active:scale-[0.97] text-white font-semibold text-sm uppercase tracking-[0.2em] shadow-[0_12px_32px_rgba(229,9,20,0.35)] transition-[background-color,transform] duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        <Play className="w-4 h-4 fill-current" />
                        {rolling ? 'Rolando...' : `Rolar ${selectedDice.toUpperCase()}`}
                    </button>

                    {/* Result Display */}
                    <div className="flex items-center gap-4 min-h-16">
                        {lastResult !== null && !rolling ? (
                            <div className="flex items-center gap-4">
                                <div className="text-right">
                                    <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-text-secondary">
                                        Resultado · {selectedDice.toUpperCase()}
                                    </p>
                                    {lastResult.isCrit && (
                                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase tracking-wider text-neon-green">
                                            <Sparkles className="w-3 h-3" /> Crítico Natural
                                        </span>
                                    )}
                                    {lastResult.isFumble && (
                                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase tracking-wider text-crimson">
                                            Falha Crítica
                                        </span>
                                    )}
                                </div>
                                <div
                                    className={`min-w-19 h-16 px-4 rounded-xl border flex items-center justify-center font-display italic text-5xl tabular-nums ${
                                        lastResult.isCrit
                                            ? 'bg-neon-green/10 border-neon-green text-neon-green'
                                            : lastResult.isFumble
                                              ? 'bg-crimson/10 border-crimson text-crimson'
                                              : 'bg-bg border-stroke text-white'
                                    }`}
                                >
                                    {lastResult.value}
                                </div>
                            </div>
                        ) : (
                            <div className="text-right">
                                <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted">
                                    {rolling ? 'Calculando trajetória...' : 'Pronto para rolar'}
                                </p>
                                <p className="text-xs text-text-secondary">
                                    Clique no dado 3D ou no botão ao lado
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Roll History */}
            {history.length > 0 && (
                <div className="rounded-2xl border border-stroke bg-surface/60 p-4 md:p-5">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-neon-green">
                            Histórico de Rolagens
                        </p>
                        <button
                            type="button"
                            onClick={() => setHistory([])}
                            className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted hover:text-white transition-colors cursor-pointer"
                        >
                            <RotateCcw className="w-3 h-3" />
                            Limpar
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {history.map((entry) => (
                            <div
                                key={entry.id}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border tabular-nums ${
                                    entry.isCrit
                                        ? 'bg-neon-green/10 border-neon-green/50'
                                        : entry.isFumble
                                          ? 'bg-crimson/10 border-crimson/50'
                                          : 'bg-bg/70 border-stroke'
                                }`}
                            >
                                <span className="text-[10px] font-mono text-text-secondary uppercase">
                                    {entry.dice}
                                </span>
                                <span
                                    className={`text-sm font-bold ${
                                        entry.isCrit
                                            ? 'text-neon-green'
                                            : entry.isFumble
                                              ? 'text-crimson'
                                              : 'text-white'
                                    }`}
                                >
                                    {entry.result}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
