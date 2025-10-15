/**
 * Writing Garden Feature
 * Gamification system with virtual plants that grow with writing
 */

import { PluginData, Plant, PlantType, GardenData } from '../types/data';
import { WriteAllTimeSettings } from '../types/settings';
import { getTodayISO, daysSince } from '../utils/dateUtils';

export class WritingGarden {
	private data: PluginData;
	private settings: WriteAllTimeSettings;

	constructor(data: PluginData, settings: WriteAllTimeSettings) {
		this.data = data;
		this.settings = settings;
	}

	/**
	 * Plant a new seed when writing goal is met
	 */
	plantSeed(wordCount: number): boolean {
		if (!this.settings.gardenEnabled) return false;
		if (wordCount < this.settings.gardenMinWords) return false;

		const today = getTodayISO();
		const garden = this.data.garden;

		// Check if already planted today
		const plantedToday = garden.plants.some(p => p.plantedDate === today);
		if (plantedToday) return false;

		// Create new plant
		const newPlant: Plant = {
			id: `plant-${Date.now()}`,
			plantedDate: today,
			lastWateredDate: today,
			growth: 0,
			type: 'seedling',
			isWilting: false
		};

		garden.plants.push(newPlant);
		garden.totalPlantsGrown++;
		garden.lastUpdateDate = today;

		return true;
	}

	/**
	 * Water plants (update when writing)
	 */
	waterPlants(): void {
		if (!this.settings.gardenEnabled) return;

		const today = getTodayISO();
		const garden = this.data.garden;

		// Update all living plants
		garden.plants.forEach(plant => {
			if (!plant.isWilting) {
				plant.lastWateredDate = today;
				this.growPlant(plant);
			}
		});

		garden.lastUpdateDate = today;
	}

	/**
	 * Update garden state (check for wilting)
	 */
	updateGarden(): void {
		if (!this.settings.gardenEnabled) return;

		const garden = this.data.garden;
		const today = getTodayISO();

		garden.plants.forEach(plant => {
			const daysSinceWatered = daysSince(plant.lastWateredDate);

			// Check if plant should wilt
			if (daysSinceWatered >= this.settings.gardenDecayDays && !plant.isWilting) {
				plant.isWilting = true;
			}

			// Remove dead plants (wilting for more than 7 days)
			if (plant.isWilting && daysSinceWatered >= 7) {
				// Mark for removal
				plant.growth = -1;
			}
		});

		// Remove dead plants
		garden.plants = garden.plants.filter(p => p.growth >= 0);
		garden.lastUpdateDate = today;
	}

	/**
	 * Grow a plant based on age
	 */
	private growPlant(plant: Plant): void {
		const age = daysSince(plant.plantedDate);

		// Increase growth
		plant.growth = Math.min(100, age * 10); // 10% per day

		// Update plant type based on growth
		if (plant.growth >= 90) {
			plant.type = 'tree';
		} else if (plant.growth >= 60) {
			plant.type = 'flower';
		} else if (plant.growth >= 30) {
			plant.type = 'sprout';
		} else {
			plant.type = 'seedling';
		}
	}

	/**
	 * Get garden statistics
	 */
	getGardenStats(): GardenStats {
		const garden = this.data.garden;
		const healthyPlants = garden.plants.filter(p => !p.isWilting).length;
		const wiltingPlants = garden.plants.filter(p => p.isWilting).length;

		return {
			totalPlants: garden.plants.length,
			healthyPlants: healthyPlants,
			wiltingPlants: wiltingPlants,
			totalGrown: garden.totalPlantsGrown,
			plants: garden.plants
		};
	}

	/**
	 * Get ASCII representation of garden
	 */
	getGardenDisplay(): string {
		const plants = this.data.garden.plants;
		
		if (plants.length === 0) {
			return '🌱 Taman kosong. Mulai menulis untuk menanam benih pertamamu!';
		}

		let display = '🌳 Taman Menulisku:\n\n';

		plants.forEach((plant, index) => {
			const icon = this.getPlantIcon(plant);
			const status = plant.isWilting ? '💀' : '💚';
			const age = daysSince(plant.plantedDate);
			
			display += `${icon} ${status} Hari ke-${age} (${plant.growth}%)\n`;
		});

		const stats = this.getGardenStats();
		display += `\n📊 Total: ${stats.totalPlants} tanaman (${stats.healthyPlants} sehat, ${stats.wiltingPlants} layu)`;
		display += `\n🏆 Total yang pernah ditanam: ${stats.totalGrown}`;

		return display;
	}

	/**
	 * Get plant icon based on type and health
	 */
	private getPlantIcon(plant: Plant): string {
		if (plant.isWilting) {
			return '🥀';
		}

		switch (plant.type) {
			case 'tree':
				return '🌳';
			case 'flower':
				return '🌸';
			case 'sprout':
				return '🌿';
			case 'seedling':
			default:
				return '🌱';
		}
	}

	/**
	 * Get compact garden display (for status bar)
	 */
	getCompactDisplay(): string {
		const stats = this.getGardenStats();
		if (stats.totalPlants === 0) {
			return '🌱 Taman kosong';
		}

		const healthyCount = stats.healthyPlants;
		const wiltingCount = stats.wiltingPlants;

		let display = '🌳';
		if (healthyCount > 0) {
			display += ` ${healthyCount} 💚`;
		}
		if (wiltingCount > 0) {
			display += ` ${wiltingCount} 💀`;
		}

		return display;
	}

	/**
	 * Revive a wilting plant (bonus feature)
	 */
	revivePlant(plantId: string): boolean {
		const plant = this.data.garden.plants.find(p => p.id === plantId);
		if (!plant || !plant.isWilting) return false;

		plant.isWilting = false;
		plant.lastWateredDate = getTodayISO();

		return true;
	}
}

export interface GardenStats {
	totalPlants: number;
	healthyPlants: number;
	wiltingPlants: number;
	totalGrown: number;
	plants: Plant[];
}
