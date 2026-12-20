'use client';

import { useState, useCallback } from 'react';
import { motion } from 'motion/react';

interface DiceFormula {
    count: number;
    sides: number;
    modifier: number;
}

function parseFormula(formula: string): DiceFormula | null {
    const match = formula.match(/^(\d+)d(\d+)([+-]\d+)?$/i);
    if (!match) return null;
    return {
        count: parseInt(match[1]),
        sides: parseInt(match[2]),
        modifier: match[3] ? parseInt(match[3]) : 0,
    };
}

function rollDice(formula: DiceFormula): { rolls: number[]; total: number } {
    const rolls: number[] = [];
    for (let i = 0; i < formula.count; i++) {
        rolls.push(Math.floor(Math.random() * formula.sides) + 1);
    }
    const sum = rolls.reduce((a, b) => a + b, 0);
    return { rolls, total: sum + formula.modifier };
}

const NPC_RACES = [
    'Humano',
    'Elfo',
    'Anao',
    'Halfling',
    'Tiefling',
    'Dragonborn',
    'Gnomo',
    'Meio-Elfo',
];
const NPC_CLASSES = [
    'Guerreiro',
    'Mago',
    'Ladino',
    'Clérigo',
    'Paladino',
    'Bardo',
    'Druida',
    'Artifice',
];
const NPC_TRAITS = [
    'Cicatriz no rosto',
    'Olhos de different colors',
    'Maneirismos nervosos',
    'Voz graves',
    'Riso contagante',
    'Silencioso',
    'Sonhador',
    'Otimista crônico',
    'Coleciona algo',
    'Fala com animais',
    'Medita constantemente',
    'Viajante incansavel',
];
const NPC_NAMES = [
    'Aldric',
    'Brenna',
    'Caelum',
    'Daria',
    'Eamon',
    'Faena',
    'Gareth',
    'Hestia',
    'Ioren',
    'Jax',
    'Kira',
    'Lysander',
    'Mira',
    'Nolan',
    'Orin',
    'Petra',
];

function generateNPC() {
    return {
        race: NPC_RACES[Math.floor(Math.random() * NPC_RACES.length)],
        class: NPC_CLASSES[Math.floor(Math.random() * NPC_CLASSES.length)],
        trait: NPC_TRAITS[Math.floor(Math.random() * NPC_TRAITS.length)],
        name: NPC_NAMES[Math.floor(Math.random() * NPC_NAMES.length)],
    };
}

const ENCOUNTER_TABLE = [
    { roll: '1-2', encounter: '1d4 goblins emboscando' },
    { roll: '3-4', encounter: 'Mercador viajante com mercadoria rara' },
    { roll: '5-6', encounter: '2d4 lobos famintos' },
    { roll: '7-8', encounter: ' Grupo de viajantes perdidos' },
    { roll: '9-10', encounter: '1 dragao jovem (medio)' },
    { roll: '11-12', encounter: 'Ruínas com armadilhas' },
    { roll: '13-14', encounter: 'Cultista e 2 acólitos' },
    { roll: '15-16', encounter: 'Golem de pedra dormindo' },
    { roll: '17-18', encounter: 'Fada trapaceira oferecendo missão' },
    { roll: '19-20', encounter: 'Portal interdimensional instável' },
];

export default function RpgTools() {
    const [formulaInput, setFormulaInput] = useState('2d6+3');
    const [rollResult, setRollResult] = useState<{ rolls: number[]; total: number } | null>(null);
    const [npc, setNpc] = useState<ReturnType<typeof generateNPC> | null>(null);

    const handleRoll = useCallback(() => {
        const formula = parseFormula(formulaInput);
        if (formula) {
            setRollResult(rollDice(formula));
        }
    }, [formulaInput]);

    const handleGenerateNPC = useCallback(() => {
        setNpc(generateNPC());
    }, []);

    return (
        <section className="relative w-full py-20 px-4 md:px-8 lg:px-16">
            <div className="max-w-350 mx-auto">
                <div className="text-center mb-12">
                    <span className="text-xs font-mono text-crimson uppercase tracking-[0.3em] mb-3 block">
                        FERRAMENTAS
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display font-black uppercase text-white tracking-[-0.03em]">
                        KIT DO MESTRE
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {/* Dice Calculator */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-6 rounded-xl border border-white/5 bg-surface"
                    >
                        <h3 className="text-sm font-display font-bold uppercase text-white mb-4">
                            Calculadora de Dados
                        </h3>
                        <div className="flex gap-2 mb-4">
                            <input
                                type="text"
                                value={formulaInput}
                                onChange={(e) => setFormulaInput(e.target.value)}
                                placeholder="2d6+3"
                                className="flex-1 px-4 py-2.5 bg-stroke/20 border border-white/5 rounded-lg text-sm font-mono text-white placeholder:text-muted focus:outline-none focus:border-cyan-holo/30"
                            />
                            <button
                                onClick={handleRoll}
                                className="px-5 py-2.5 bg-crimson text-white rounded-lg font-display font-bold text-sm tracking-wider hover:bg-crimson-hover transition-colors"
                            >
                                ROLAR
                            </button>
                        </div>

                        {rollResult && (
                            <div className="text-center py-4 animate-in fade-in zoom-in duration-200">
                                <p className="text-[10px] font-mono text-muted mb-1">Rolagens</p>
                                <p className="text-sm font-mono text-text-secondary mb-2">
                                    [{rollResult.rolls.join(', ')}]
                                </p>
                                <p className="text-4xl font-display font-black text-white">
                                    {rollResult.total}
                                </p>
                            </div>
                        )}
                    </motion.div>

                    {/* NPC Generator */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="p-6 rounded-xl border border-white/5 bg-surface"
                    >
                        <h3 className="text-sm font-display font-bold uppercase text-white mb-4">
                            Gerador de NPCs
                        </h3>
                        <button
                            onClick={handleGenerateNPC}
                            className="w-full px-5 py-2.5 bg-crimson text-white rounded-lg font-display font-bold text-sm tracking-wider hover:bg-crimson-hover transition-colors mb-4"
                        >
                            GERAR NPC
                        </button>

                        {npc && (
                            <div className="space-y-2 animate-in fade-in duration-200">
                                <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                                    <span className="text-[10px] font-mono text-muted uppercase">
                                        Nome
                                    </span>
                                    <span className="text-sm font-display font-bold text-white">
                                        {npc.name}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                                    <span className="text-[10px] font-mono text-muted uppercase">
                                        Raca
                                    </span>
                                    <span className="text-sm text-text-secondary">{npc.race}</span>
                                </div>
                                <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                                    <span className="text-[10px] font-mono text-muted uppercase">
                                        Classe
                                    </span>
                                    <span className="text-sm text-text-secondary">{npc.class}</span>
                                </div>
                                <div className="flex justify-between items-center py-1.5">
                                    <span className="text-[10px] font-mono text-muted uppercase">
                                        Traco
                                    </span>
                                    <span className="text-xs text-cyan-holo">{npc.trait}</span>
                                </div>
                            </div>
                        )}
                    </motion.div>

                    {/* Encounter Table */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="p-6 rounded-xl border border-white/5 bg-surface md:col-span-2"
                    >
                        <h3 className="text-sm font-display font-bold uppercase text-white mb-4">
                            Tabela de Encontros (d20)
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                            {ENCOUNTER_TABLE.map((entry) => (
                                <div
                                    key={entry.roll}
                                    className="p-2.5 rounded-lg bg-stroke/10 border border-white/5 text-center"
                                >
                                    <p className="text-[10px] font-mono text-cyan-holo mb-1">
                                        {entry.roll}
                                    </p>
                                    <p className="text-[10px] text-text-secondary leading-tight">
                                        {entry.encounter}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
