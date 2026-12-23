// The illustration and water color for each project story. Colors match the home page section at the same depth.
import School from '../components/dive/School.astro';
import Reef from '../components/dive/Reef.astro';
import Whale from '../components/dive/Whale.astro';
import Submarine from '../components/dive/Submarine.astro';

export const art = {
    school: { Art: School, water: ['#0a6c94', '#0a5985'] },
    reef: { Art: Reef, water: ['#0a5985', '#0a4674'] },
    whale: { Art: Whale, water: ['#0a4674', '#08325a'] },
    submarine: { Art: Submarine, water: ['#08325a', '#061f3e'] }
} as const;
