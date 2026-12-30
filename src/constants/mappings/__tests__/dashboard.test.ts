import { BatteryCharging } from 'lucide-react'

import { observationIconMap } from '../dashboard'

describe('observationIconMap', () => {
    it('has an icon for the energy observation the server can send', () => {
        expect(observationIconMap.energy_improvement).toBe(BatteryCharging)
    })
})
