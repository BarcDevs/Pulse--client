'use client'

import { cn } from '@/lib/utils'

import { FEATURES } from '@/config/features'

import { EnergyLevelChart } from '../charts/EnergyLevelChart'
import { MoodTrendChart } from '../charts/MoodTrendChart'
import { PainIntensityChart } from '../charts/PainIntensityChart'

import { ProgressStats } from './ProgressStats'

export const ProgressStatsCharts = () => (
    <div className={'space-y-6'}>
        <ProgressStats/>
        <div className={cn(
            'grid grid-cols-1 gap-6',
            FEATURES.wellnessEnergy ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
        )}>
            <MoodTrendChart/>
            <PainIntensityChart/>
            {FEATURES.wellnessEnergy && <EnergyLevelChart/>}
        </div>
    </div>
)
